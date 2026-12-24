import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/server/prisma';
import type { Prisma } from '@prisma/client';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const sp = req.nextUrl.searchParams;
    const origin = sp.get('origin')?.trim() || '';
    const destination = sp.get('destination')?.trim() || '';
    const modesRaw = sp.getAll('mode').filter(Boolean);
    const servicesRaw = sp.getAll('service').filter(Boolean);
    const q = sp.get('q')?.trim() || '';
    const sort = sp.get('sort')?.trim() || 'featured';
    const featuredOnly = sp.get('featured') === '1';

    const routeFilter: Prisma.ForwarderRouteWhereInput = { isActive: true };
    if (origin) {
      routeFilter.originCity = { contains: origin, mode: 'insensitive' };
    }
    if (destination) {
      routeFilter.destinationCity = { contains: destination, mode: 'insensitive' };
    }
    if (modesRaw.length > 0) {
      routeFilter.mode = { in: modesRaw };
    }

    const where: Prisma.ForwarderProfileWhereInput = {
      status: 'APPROVED',
    };

    if (featuredOnly) {
      where.featured = true;
    }

    if (servicesRaw.length > 0) {
      where.servicesIncluded = { hasEvery: servicesRaw };
    }

    if (q) {
      where.OR = [
        { companyName: { contains: q, mode: 'insensitive' } },
        { city: { contains: q, mode: 'insensitive' } },
        { portHub: { contains: q, mode: 'insensitive' } },
        { tagline: { contains: q, mode: 'insensitive' } },
      ];
    }

    if (origin || destination || modesRaw.length > 0) {
      where.routes = { some: routeFilter };
    }

    const forwarders = await prisma.forwarderProfile.findMany({
      where,
      select: {
        id: true,
        slug: true,
        companyName: true,
        tagline: true,
        country: true,
        city: true,
        portHub: true,
        whatsapp: true,
        plan: true,
        featured: true,
        responseTimeMinutes: true,
        ratingAvg: true,
        ratingCount: true,
        servicesIncluded: true,
        routes: {
          where: routeFilter,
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
      },
      orderBy: [{ featured: 'desc' }, { ratingAvg: 'desc' }],
    });

    const enriched = forwarders.map((f) => {
      const lowestRoute = f.routes[0] ?? null;
      return {
        ...f,
        lowestRoute,
      };
    });

    enriched.sort((a, b) => {
      if (sort === 'price') {
        const pa = a.lowestRoute?.priceAmount ?? Number.MAX_SAFE_INTEGER;
        const pb = b.lowestRoute?.priceAmount ?? Number.MAX_SAFE_INTEGER;
        return pa - pb;
      }
      if (sort === 'rating') {
        return b.ratingAvg - a.ratingAvg;
      }
      if (sort === 'response') {
        return a.responseTimeMinutes - b.responseTimeMinutes;
      }
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.ratingAvg - a.ratingAvg;
    });

    // Aggregate filter options from all active routes
    const allRoutes = await prisma.forwarderRoute.findMany({
      where: { isActive: true, forwarder: { status: 'APPROVED' } },
      select: { originCity: true, destinationCity: true },
    });

    const origins = Array.from(new Set(allRoutes.map((r) => r.originCity))).sort();
    const destinations = Array.from(new Set(allRoutes.map((r) => r.destinationCity))).sort();

    return NextResponse.json({
      forwarders: enriched,
      total: enriched.length,
      facets: { origins, destinations },
    });
  } catch (err) {
    console.error('[api/forwarders] error:', err);
    return NextResponse.json(
      { error: 'Impossible de charger les transitaires pour le moment.' },
      { status: 500 },
    );
  }
}
