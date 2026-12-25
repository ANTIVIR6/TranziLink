import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAuth } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const CreateRouteSchema = z.object({
  originCity: z.string().trim().min(2).max(80),
  originCountry: z.string().trim().min(2).max(4).default('SN'),
  destinationCity: z.string().trim().min(2).max(80),
  destinationCountry: z.string().trim().min(2).max(4).default('MR'),
  mode: z.enum(['MARITIME_LCL', 'MARITIME_FCL', 'ROAD', 'AIR']),
  priceAmount: z.number().int().min(0).max(50000000),
  priceUnit: z.enum(['CBM', 'KG', 'CONTAINER_20', 'CONTAINER_40']).default('CBM'),
  currency: z.enum(['MRU', 'XOF']).default('MRU'),
  transitDaysMin: z.number().int().min(1).max(120).default(3),
  transitDaysMax: z.number().int().min(1).max(120).default(5),
  customsIncluded: z.boolean().default(false),
  departureSchedule: z.string().trim().max(100).optional(),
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
    return NextResponse.json({ error: 'PROFILE_REQUIRED' }, { status: 404 });
  }

  const body = await req.json().catch(() => null);
  const parsed = CreateRouteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_FAILED' }, { status: 400 });
  }

  const d = parsed.data;
  const route = await prisma.forwarderRoute.create({
    data: {
      forwarderId: forwarder.id,
      originCity: d.originCity,
      originCountry: d.originCountry,
      destinationCity: d.destinationCity,
      destinationCountry: d.destinationCountry,
      mode: d.mode,
      priceAmount: d.priceAmount,
      priceUnit: d.priceUnit,
      currency: d.currency,
      transitDaysMin: d.transitDaysMin,
      transitDaysMax: Math.max(d.transitDaysMin, d.transitDaysMax),
      customsIncluded: d.customsIncluded,
      departureSchedule: d.departureSchedule ?? null,
      badge: 'ACTIF',
    },
  });

  return NextResponse.json({ route }, { status: 201 });
}
