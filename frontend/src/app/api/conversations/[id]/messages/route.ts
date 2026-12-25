import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAuth } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const SendMessageSchema = z.object({
  body: z.string().trim().min(1).max(2000),
});

async function assertParticipant(conversationId: string, userId: string) {
  const conv = await prisma.conversation.findUnique({
    where: { id: conversationId },
    include: {
      forwarder: { select: { id: true, userId: true, companyName: true, slug: true } },
      merchant: { select: { id: true, name: true, email: true } },
    },
  });
  if (!conv) return null;
  if (conv.merchantId !== userId && conv.forwarder.userId !== userId) {
    return 'FORBIDDEN' as const;
  }
  return conv;
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAuth(req.headers.get('authorization'));
  if (auth instanceof NextResponse) return auth;

  const { id } = await context.params;
  const conv = await assertParticipant(id, auth.user.sub);
  if (!conv) return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  if (conv === 'FORBIDDEN') return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });

  const messages = await prisma.message.findMany({
    where: { conversationId: id },
    orderBy: { createdAt: 'asc' },
    include: {
      sender: { select: { id: true, name: true, email: true } },
    },
  });

  return NextResponse.json({ conversation: conv, messages });
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const csrfFail = verifyCsrf(req);
  if (csrfFail) return csrfFail;

  const auth = await requireAuth(req.headers.get('authorization'));
  if (auth instanceof NextResponse) return auth;

  const { id } = await context.params;
  const conv = await assertParticipant(id, auth.user.sub);
  if (!conv || conv === 'FORBIDDEN') {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }

  const json = await req.json().catch(() => null);
  const parsed = SendMessageSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_FAILED' }, { status: 400 });
  }

  const message = await prisma.$transaction(async (tx) => {
    const msg = await tx.message.create({
      data: {
        conversationId: id,
        senderId: auth.user.sub,
        body: parsed.data.body,
      },
      include: {
        sender: { select: { id: true, name: true, email: true } },
      },
    });
    await tx.conversation.update({
      where: { id },
      data: { lastMessageAt: new Date() },
    });
    return msg;
  });

  return NextResponse.json({ message }, { status: 201 });
}
