import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAuth } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const UpdateShipmentSchema = z.object({
  shipmentId: z.string().min(1),
  status: z.enum(['REGISTERED', 'IN_TRANSIT', 'CUSTOMS', 'ARRIVED', 'DELIVERED']),
  location: z.string().trim().min(2).max(120),
  note: z.string().trim().min(2).max(400),
});

export async function POST(req: NextRequest) {
  const csrfFail = verifyCsrf(req);
  if (csrfFail) return csrfFail;

  const auth = await requireAuth(req.headers.get('authorization'));
  if (auth instanceof NextResponse) return auth;

  const forwarder = await prisma.forwarderProfile.findUnique({
    where: { userId: auth.user.sub },
    select: { id: true },
  });
  if (!forwarder) {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = UpdateShipmentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_FAILED' }, { status: 400 });
  }

  const shipment = await prisma.shipment.findFirst({
    where: { id: parsed.data.shipmentId, forwarderId: forwarder.id },
    select: { id: true },
  });
  if (!shipment) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }

  const updated = await prisma.$transaction(async (tx) => {
    await tx.shipmentEvent.create({
      data: {
        shipmentId: shipment.id,
        status: parsed.data.status,
        location: parsed.data.location,
        note: parsed.data.note,
      },
    });
    return tx.shipment.update({
      where: { id: shipment.id },
      data: { currentStatus: parsed.data.status },
      include: { events: { orderBy: { occurredAt: 'desc' }, take: 5 } },
    });
  });

  return NextResponse.json({ shipment: updated });
}
