import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/server/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await context.params;
    if (!slug) {
      return NextResponse.json({ error: 'Identifiant manquant.' }, { status: 400 });
    }

    const forwarder = await prisma.forwarderProfile.findFirst({
      where: { slug, status: 'APPROVED' },
      select: {
        id: true,
        slug: true,
        companyName: true,
        tagline: true,
        description: true,
        country: true,
        city: true,
        address: true,
        portHub: true,
        phone: true,
        whatsapp: true,
        email: true,
        logoUrl: true,
        registryNumber: true,
        customsLicense: true,
        plan: true,
        verifiedAt: true,
        responseTimeMinutes: true,
        ratingAvg: true,
        ratingCount: true,
        viewsCount: true,
        featured: true,
        servicesIncluded: true,
        routes: {
          where: { isActive: true },
          orderBy: { priceAmount: 'asc' },
          select: {
            id: true,
            originCountry: true,
            originCity: true,
            destinationCountry: true,
            destinationCity: true,
            mode: true,
            priceAmount: true,
            priceUnit: true,
            currency: true,
            minPriceAmount: true,
            transitDaysMin: true,
            transitDaysMax: true,
            customsIncluded: true,
            departureSchedule: true,
            badge: true,
          },
        },
        reviews: {
          where: { isVisible: true },
          orderBy: { createdAt: 'desc' },
          take: 20,
          select: {
            id: true,
            rating: true,
            comment: true,
            createdAt: true,
            merchant: {
              select: { name: true },
            },
          },
        },
      },
    });

    if (!forwarder) {
      return NextResponse.json({ error: 'Transitaire introuvable.' }, { status: 404 });
    }

    // Best-effort profile view increment
    await prisma.forwarderProfile
      .update({
        where: { id: forwarder.id },
        data: { viewsCount: { increment: 1 } },
      })
      .catch(() => {});

    return NextResponse.json({ forwarder });
  } catch (err) {
    console.error('[api/forwarders/[slug]] error:', err);
    return NextResponse.json(
      { error: 'Impossible de charger ce profil.' },
      { status: 500 },
    );
  }
}
