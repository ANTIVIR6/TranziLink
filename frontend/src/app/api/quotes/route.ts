import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAuth } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const CreateQuoteSchema = z.object({
  forwarderId: z.string().min(1),
  routeId: z.string().optional(),
  originCity: z.string().min(2).max(80),
  destinationCity: z.string().min(2).max(80),
  mode: z.enum(['MARITIME_LCL', 'MARITIME_FCL', 'ROAD', 'AIR']),
  cargoType: z.string().min(2).max(160),
  weightKg: z.number().int().positive().max(100000).optional(),
  volumeCbm: z.number().positive().max(1000).optional(),
  desiredDelay: z.string().max(80).optional(),
  notes: z.string().max(1000).optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req.headers.get('authorization'));
  if (auth instanceof NextResponse) return auth;

  const userId = auth.user.sub;
  const forwarder = await prisma.forwarderProfile.findUnique({
    where: { userId },
    select: { id: true },
  });

  const quotes = await prisma.quoteRequest.findMany({
    where: forwarder
      ? { OR: [{ merchantId: userId }, { forwarderId: forwarder.id }] }
      : { merchantId: userId },
    orderBy: { createdAt: 'desc' },
    include: {
      forwarder: { select: { id: true, slug: true, companyName: true, city: true } },
      merchant: { select: { id: true, name: true, email: true } },
    },
  });

  return NextResponse.json({ quotes });
}

export async function POST(req: NextRequest) {
  const csrfFail = verifyCsrf(req);
  if (csrfFail) return csrfFail;

  const auth = await requireAuth(req.headers.get('authorization'));
  if (auth instanceof NextResponse) return auth;

  const body = await req.json().catch(() => null);
  const parsed = CreateQuoteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'VALIDATION_FAILED', message: 'Vérifiez les champs de votre demande.' },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const forwarder = await prisma.forwarderProfile.findFirst({
    where: { id: data.forwarderId, status: 'APPROVED' },
    select: { id: true, companyName: true },
  });

  if (!forwarder) {
    return NextResponse.json({ error: 'FORWARDER_NOT_FOUND' }, { status: 404 });
  }

  const result = await prisma.$transaction(async (tx) => {
    const quote = await tx.quoteRequest.create({
      data: {
        merchantId: auth.user.sub,
        forwarderId: forwarder.id,
        routeId: data.routeId ?? null,
        originCity: data.originCity,
        destinationCity: data.destinationCity,
        mode: data.mode,
        cargoType: data.cargoType,
        weightKg: data.weightKg ?? null,
        volumeCbm: data.volumeCbm ?? null,
        desiredDelay: data.desiredDelay ?? null,
        notes: data.notes ?? null,
        status: 'SENT',
      },
    });

    const conv = await tx.conversation.upsert({
      where: {
        merchantId_forwarderId: {
          merchantId: auth.user.sub,
          forwarderId: forwarder.id,
        },
      },
      update: { quoteRequestId: quote.id, lastMessageAt: new Date() },
      create: {
        merchantId: auth.user.sub,
        forwarderId: forwarder.id,
        quoteRequestId: quote.id,
      },
    });

    const summaryLines = [
      `Nouvelle demande de devis : ${data.originCity} → ${data.destinationCity}`,
      `Marchandise : ${data.cargoType}`,
      data.volumeCbm ? `Volume : ${data.volumeCbm} m³` : null,
      data.weightKg ? `Poids : ${data.weightKg} kg` : null,
      data.notes ? `Note : ${data.notes}` : null,
    ].filter(Boolean);

    await tx.message.create({
      data: {
        conversationId: conv.id,
        senderId: auth.user.sub,
        body: summaryLines.join(' · '),
      },
    });

    return { quote, conversationId: conv.id };
  });

  return NextResponse.json(result, { status: 201 });
}
