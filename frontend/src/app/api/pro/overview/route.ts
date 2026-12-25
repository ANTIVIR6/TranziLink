import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAuth } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const UpsertProfileSchema = z.object({
  companyName: z.string().trim().min(2).max(120),
  city: z.string().trim().min(2).max(80),
  country: z.string().trim().min(2).max(4).default('MR'),
  portHub: z.string().trim().max(120).optional(),
  tagline: z.string().trim().max(180).optional(),
  phone: z.string().trim().max(40).optional(),
  whatsapp: z.string().trim().max(40).optional(),
  registryNumber: z.string().trim().max(80).optional(),
  customsLicense: z.string().trim().max(80).optional(),
  plan: z.enum(['BASIC', 'PRO', 'PREMIUM']).default('BASIC'),
});

function toSlug(name: string): string {
  const base = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 50);
  return `${base || 'transitaire'}-${Date.now().toString(36).slice(-4)}`;
}

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req.headers.get('authorization'));
  if (auth instanceof NextResponse) return auth;

  const profile = await prisma.forwarderProfile.findUnique({
    where: { userId: auth.user.sub },
    include: {
      routes: { orderBy: { createdAt: 'desc' } },
      quoteRequests: {
        orderBy: { createdAt: 'desc' },
        take: 20,
        include: { merchant: { select: { name: true, email: true } } },
      },
      shipments: {
        orderBy: { createdAt: 'desc' },
        take: 20,
        include: { events: { orderBy: { occurredAt: 'desc' }, take: 3 } },
      },
      subscriptions: { orderBy: { createdAt: 'desc' }, take: 1 },
    },
  });

  return NextResponse.json({ profile });
}

export async function POST(req: NextRequest) {
  const csrfFail = verifyCsrf(req);
  if (csrfFail) return csrfFail;

  const auth = await requireAuth(req.headers.get('authorization'));
  if (auth instanceof NextResponse) return auth;

  const body = await req.json().catch(() => null);
  const parsed = UpsertProfileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_FAILED' }, { status: 400 });
  }

  const d = parsed.data;
  const existing = await prisma.forwarderProfile.findUnique({
    where: { userId: auth.user.sub },
    select: { id: true },
  });

  const profile = existing
    ? await prisma.forwarderProfile.update({
        where: { id: existing.id },
        data: {
          companyName: d.companyName,
          city: d.city,
          country: d.country,
          portHub: d.portHub ?? null,
          tagline: d.tagline ?? null,
          phone: d.phone ?? null,
          whatsapp: d.whatsapp ?? null,
          registryNumber: d.registryNumber ?? null,
          customsLicense: d.customsLicense ?? null,
          plan: d.plan,
        },
      })
    : await prisma.forwarderProfile.create({
        data: {
          userId: auth.user.sub,
          slug: toSlug(d.companyName),
          companyName: d.companyName,
          city: d.city,
          country: d.country,
          portHub: d.portHub ?? null,
          tagline: d.tagline ?? null,
          phone: d.phone ?? null,
          whatsapp: d.whatsapp ?? null,
          email: auth.user.email,
          registryNumber: d.registryNumber ?? null,
          customsLicense: d.customsLicense ?? null,
          plan: d.plan,
          status: 'PENDING',
        },
      });

  return NextResponse.json({ profile }, { status: existing ? 200 : 201 });
}
