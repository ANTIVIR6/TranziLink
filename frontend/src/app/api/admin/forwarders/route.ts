import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyCsrf } from '@/lib/server/auth';
import { requireAdmin } from '@/lib/server/middleware';
import { logAdminAction } from '@/lib/server/admin/audit';
import { prisma } from '@/lib/server/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const ModerateSchema = z.object({
  forwarderId: z.string().min(1),
  status: z.enum(['APPROVED', 'REJECTED', 'SUSPENDED']),
  rejectionReason: z.string().trim().max(300).optional(),
});

export async function GET(req: NextRequest) {
  const admin = await requireAdmin('ADMIN', req.headers.get('authorization'));
  if (admin instanceof NextResponse) return admin;

  const [usersCount, verifiedCount, pendingCount, activeSubsCount, forwarders, recentUsers] =
    await Promise.all([
      prisma.user.count(),
      prisma.forwarderProfile.count({ where: { status: 'APPROVED' } }),
      prisma.forwarderProfile.count({ where: { status: 'PENDING' } }),
      prisma.subscription.count({ where: { status: 'ACTIVE' } }),
      prisma.forwarderProfile.findMany({
        orderBy: [{ status: 'asc' }, { createdAt: 'desc' }],
        take: 50,
        include: {
          user: { select: { email: true, name: true } },
          _count: { select: { routes: true, quoteRequests: true } },
        },
      }),
      prisma.user.findMany({
        orderBy: { createdAt: 'desc' },
        take: 25,
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          status: true,
          createdAt: true,
        },
      }),
    ]);

  return NextResponse.json({
    kpis: { usersCount, verifiedCount, pendingCount, activeSubsCount },
    forwarders,
    recentUsers,
  });
}

export async function PATCH(req: NextRequest) {
  const csrfFail = verifyCsrf(req);
  if (csrfFail) return csrfFail;

  const admin = await requireAdmin('ADMIN', req.headers.get('authorization'));
  if (admin instanceof NextResponse) return admin;

  const body = await req.json().catch(() => null);
  const parsed = ModerateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_FAILED' }, { status: 400 });
  }

  const d = parsed.data;
  const existing = await prisma.forwarderProfile.findUnique({
    where: { id: d.forwarderId },
    select: { id: true, status: true, companyName: true },
  });
  if (!existing) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }

  const updated = await prisma.forwarderProfile.update({
    where: { id: d.forwarderId },
    data: {
      status: d.status,
      verifiedAt: d.status === 'APPROVED' ? new Date() : null,
      rejectionReason: d.status === 'REJECTED' ? (d.rejectionReason ?? 'Dossier incomplet') : null,
    },
  });

  await logAdminAction(prisma, {
    actorId: admin.admin.id,
    action: `forwarder.${d.status.toLowerCase()}`,
    targetType: 'ForwarderProfile',
    targetId: existing.id,
    metadata: {
      companyName: existing.companyName,
      previousStatus: existing.status,
      nextStatus: d.status,
      reason: d.rejectionReason ?? null,
    },
  });

  return NextResponse.json({ forwarder: updated });
}
