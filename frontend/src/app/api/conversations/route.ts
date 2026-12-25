import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req.headers.get('authorization'));
  if (auth instanceof NextResponse) return auth;

  const userId = auth.user.sub;
  const myForwarder = await prisma.forwarderProfile.findUnique({
    where: { userId },
    select: { id: true },
  });

  const conversations = await prisma.conversation.findMany({
    where: myForwarder
      ? { OR: [{ merchantId: userId }, { forwarderId: myForwarder.id }] }
      : { merchantId: userId },
    orderBy: { lastMessageAt: 'desc' },
    include: {
      forwarder: {
        select: {
          id: true,
          slug: true,
          companyName: true,
          city: true,
          plan: true,
          userId: true,
        },
      },
      merchant: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      messages: {
        orderBy: { createdAt: 'desc' },
        take: 1,
        select: {
          id: true,
          body: true,
          senderId: true,
          createdAt: true,
        },
      },
    },
  });

  return NextResponse.json({ conversations });
}
