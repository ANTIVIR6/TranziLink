import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/server/prisma';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import {
  MODE_LABELS,
  PRICE_UNIT_LABELS,
  SERVICE_LABELS,
  buildWhatsappLink,
  formatDelay,
  formatMoney,
} from '@/lib/tranzilink';

export const dynamic = 'force-dynamic';

export default async function ForwarderProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const forwarder = await prisma.forwarderProfile.findFirst({
    where: { slug, status: 'APPROVED' },
    include: {
      routes: {
        where: { isActive: true },
        orderBy: { priceAmount: 'asc' },
      },
      reviews: {
        where: { isVisible: true },
        orderBy: { createdAt: 'desc' },
        include: {
          merchant: { select: { name: true } },
        },
      },
    },
  });

  if (!forwarder) {
    notFound();
  }

  const whatsappUrl = buildWhatsappLink(
    forwarder.whatsapp,
    `Bonjour ${forwarder.companyName}, je vous contacte depuis TranziLink pour une demande de devis.`,
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-10 flex flex-col gap-6">
        <Link
          href="/transitaires"
          className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-primary hover:text-secondary self-start"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_back
          </span>
          Retour au comparateur
        </Link>

        {/* Header Profile Card */}
        <section className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 md:p-8 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-headline text-[24px] md:text-[32px] font-bold text-on-surface leading-tight">
                {forwarder.companyName}
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full bg-snap-yellow text-on-snap-yellow px-3 py-1 font-label text-[12px] font-semibold">
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  verified
                </span>
                <span>{forwarder.plan === 'PREMIUM' ? 'Premium vérifié' : 'Vérifié'}</span>
              </span>
            </div>

            <p className="font-body text-[15px] text-on-surface-variant max-w-2xl">
              {forwarder.description ?? forwarder.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-semibold">
              <span className="text-primary">
                ★ {forwarder.ratingAvg.toFixed(1)} ({forwarder.ratingCount} avis)
              </span>
              <span className="text-success">
                Réponse moyenne &lt; {forwarder.responseTimeMinutes} min
              </span>
              <span className="text-on-surface-variant">
                {forwarder.portHub ?? forwarder.city} · {forwarder.country}
              </span>
              {forwarder.customsLicense ? (
                <span className="font-mono text-[12px] bg-surface-container-low px-2.5 py-0.5 rounded-full text-on-surface-variant">
                  Agrément : {forwarder.customsLicense}
                </span>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 shrink-0 min-w-[220px]">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-snap-yellow text-on-snap-yellow px-6 py-3 font-label text-[14px] font-semibold hover:bg-snap-soft transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                <span>Contacter sur WhatsApp</span>
              </a>
            ) : null}
            {forwarder.phone ? (
              <a
                href={`tel:${forwarder.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-[14px] font-semibold hover:bg-on-surface-variant transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  call
                </span>
                <span className="font-mono text-[13px]">{forwarder.phone}</span>
              </a>
            ) : null}
          </div>
        </section>

        {/* Routes & Pricing Table */}
        <section className="rounded-xl bg-surface-container-lowest border border-outline-variant p-5 md:p-8 shadow-card flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-headline text-[22px] font-semibold text-on-surface">
              Grille tarifaire affichée publiquement
            </h2>
            <span className="rounded-full bg-success-container text-on-success-container px-3 py-1 font-label text-[12px] font-semibold">
              {forwarder.routes.length} corridor{forwarder.routes.length > 1 ? 's' : ''} actif
              {forwarder.routes.length > 1 ? 's' : ''}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-outline-variant text-[12px] font-label text-on-surface-variant uppercase">
                  <th className="py-3 pr-4">Corridor</th>
                  <th className="py-3 pr-4">Mode</th>
                  <th className="py-3 pr-4">Tarif public</th>
                  <th className="py-3 pr-4">Délai</th>
                  <th className="py-3 pr-4">Douane</th>
                  <th className="py-3">Départs</th>
                </tr>
              </thead>
              <tbody>
                {forwarder.routes.map((r) => (
                  <tr key={r.id} className="border-b border-surface-container last:border-b-0">
                    <td className="py-4 pr-4 font-title text-[14px] font-semibold text-on-surface">
                      {r.originCity} → {r.destinationCity}
                    </td>
                    <td className="py-4 pr-4 font-body text-[14px] text-on-surface-variant">
                      {MODE_LABELS[r.mode] ?? r.mode}
                    </td>
                    <td className="py-4 pr-4 font-mono text-[15px] font-semibold text-primary tabular-nums">
                      {r.priceAmount > 0 ? formatMoney(r.priceAmount, r.currency) : 'Sur devis'}{' '}
                      <span className="font-body text-[12px] font-normal text-on-surface-variant">
                        {PRICE_UNIT_LABELS[r.priceUnit] ?? ''}
                      </span>
                    </td>
                    <td className="py-4 pr-4 font-body text-[14px] text-on-surface">
                      {formatDelay(r.transitDaysMin, r.transitDaysMax)}
                    </td>
                    <td className="py-4 pr-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${
                          r.customsIncluded
                            ? 'bg-success-container text-on-success-container'
                            : 'bg-warning-container text-on-warning-container'
                        }`}
                      >
                        {r.customsIncluded ? 'Incluse' : 'Non incluse'}
                      </span>
                    </td>
                    <td className="py-4 font-body text-[13px] text-on-surface-variant">
                      {r.departureSchedule ?? 'Sur demande'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Services & Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <section className="md:col-span-5 rounded-xl bg-surface-container-lowest border border-outline-variant p-6 shadow-card flex flex-col gap-3">
            <h2 className="font-headline text-[18px] font-semibold text-on-surface">
              Services inclus
            </h2>
            <ul className="flex flex-col gap-2.5">
              {forwarder.servicesIncluded.map((svc) => (
                <li key={svc} className="flex items-center gap-2.5 text-[14px] text-on-surface">
                  <span
                    className="material-symbols-outlined text-[18px] text-success"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{SERVICE_LABELS[svc] ?? svc}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="md:col-span-7 rounded-xl bg-surface-container-lowest border border-outline-variant p-6 shadow-card flex flex-col gap-4">
            <h2 className="font-headline text-[18px] font-semibold text-on-surface">
              Avis e-commerçants ({forwarder.reviews.length})
            </h2>
            {forwarder.reviews.length === 0 ? (
              <p className="text-[14px] text-on-surface-variant">Aucun avis publié pour l’instant.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {forwarder.reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="rounded-lg bg-surface-container-low border border-outline-variant p-4 flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-title text-[14px] font-semibold text-on-surface">
                        {rev.merchant.name ?? 'E-commerçant vérifié'}
                      </span>
                      <span className="font-mono text-[13px] font-semibold text-secondary">
                        {'★'.repeat(rev.rating)}
                      </span>
                    </div>
                    <p className="font-body text-[14px] text-on-surface-variant">{rev.comment}</p>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
