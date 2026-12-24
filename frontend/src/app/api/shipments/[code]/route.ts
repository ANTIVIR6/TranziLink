import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/server/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ code: string }> },
) {
  try {
    const { code } = await context.params;
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      return NextResponse.json({ error: 'Code de suivi requis.' }, { status: 400 });
    }

    const shipment = await prisma.shipment.findUnique({
      where: { trackingCode: normalized },
      select: {
        id: true,
        trackingCode: true,
        originCity: true,
        destinationCity: true,
        mode: true,
        cargoSummary: true,
        currentStatus: true,
        estimatedArrival: true,
        updatedAt: true,
        forwarder: {
          select: {
            slug: true,
            companyName: true,
            phone: true,
            whatsapp: true,
          },
        },
        events: {
          orderBy: { occurredAt: 'desc' },
          select: {
            id: true,
            status: true,
            location: true,
            note: true,
            occurredAt: true,
          },
        },
      },
    });

    if (!shipment) {
      return NextResponse.json(
        { error: 'Aucun colis trouvé avec ce code de suivi.' },
        { status: 404 },
      );
    }

    return NextResponse.json({ shipment });
  } catch (err) {
    console.error('[api/shipments/[code]] error:', err);
    return NextResponse.json(
      { error: 'Impossible de consulter ce suivi.' },
      { status: 500 },
    );
  }
}
