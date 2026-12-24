import Link from 'next/link';
import { prisma } from '@/lib/server/prisma';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CorridorSearchBar } from '@/components/CorridorSearchBar';
import { LandingComparator, type PreviewRoute } from '@/components/LandingComparator';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [routes, forwarderCount, shipmentCount, allCities] = await Promise.all([
    prisma.forwarderRoute.findMany({
      where: {
        isActive: true,
        forwarder: { status: 'APPROVED' },
        originCity: 'Dakar',
        destinationCity: 'Nouakchott',
      },
      orderBy: { priceAmount: 'asc' },
      select: {
        id: true,
        originCity: true,
        destinationCity: true,
        mode: true,
        priceAmount: true,
        priceUnit: true,
        currency: true,
        transitDaysMin: true,
        transitDaysMax: true,
        customsIncluded: true,
        departureSchedule: true,
        badge: true,
        forwarder: {
          select: {
            slug: true,
            companyName: true,
            tagline: true,
            ratingAvg: true,
            ratingCount: true,
            plan: true,
          },
        },
      },
    }),
    prisma.forwarderProfile.count({ where: { status: 'APPROVED' } }),
    prisma.shipment.count(),
    prisma.forwarderRoute.findMany({
      where: { isActive: true, forwarder: { status: 'APPROVED' } },
      select: { originCity: true, destinationCity: true },
    }),
  ]);

  const origins = Array.from(new Set(allCities.map((c) => c.originCity))).sort();
  const destinations = Array.from(new Set(allCities.map((c) => c.destinationCity))).sort();
  const previewRoutes: PreviewRoute[] = routes;

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden bg-surface">
      <Navbar />

      <main className="flex-1">
        {/* Hero — exact Stitch design translation */}
        <section className="relative w-full max-w-7xl mx-auto px-4 md:px-6 pt-10 md:pt-14 pb-8 md:pb-12 flex flex-col items-center gap-8 md:gap-10">
          {/* Decorative Maritime Routes + Floating Isometric Graphics (desktop only) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none overflow-hidden z-0"
          >
            <svg viewBox="0 0 1200 560" className="w-full h-full opacity-50" fill="none">
              <path
                d="M-40 380 Q 320 120 640 240 T 1260 160"
                stroke="#FF9900"
                strokeWidth="2.5"
                strokeDasharray="8 8"
              />
              <path
                d="M80 490 Q 440 340 780 410 T 1220 310"
                stroke="#7993B0"
                strokeWidth="2"
                strokeDasharray="6 8"
              />
              <circle cx="320" cy="215" r="6" fill="#FF9900" />
              <circle cx="780" cy="410" r="6" fill="#16324A" />
            </svg>

            {/* Isometric Shipping Container (Left) */}
            <div className="hidden lg:block absolute top-14 left-6 w-32 h-32 animate-[floatSlow_6s_ease-in-out_infinite]">
              <svg viewBox="0 0 140 140" className="w-full h-full drop-shadow-md" fill="none">
                <polygon points="70,18 122,44 70,70 18,44" fill="#FFB86F" />
                <polygon points="18,44 70,70 70,118 18,92" fill="#FF9900" />
                <polygon points="70,70 122,44 122,92 70,118" fill="#B45000" />
                <line x1="34" y1="53" x2="34" y2="99" stroke="#FFEEE0" strokeWidth="3" strokeLinecap="round" />
                <line x1="50" y1="61" x2="50" y2="107" stroke="#FFEEE0" strokeWidth="3" strokeLinecap="round" />
                <line x1="88" y1="62" x2="88" y2="108" stroke="#693C00" strokeWidth="3" strokeLinecap="round" />
                <line x1="104" y1="54" x2="104" y2="100" stroke="#693C00" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>

            {/* Maritime Anchor (Top Right) */}
            <div className="hidden lg:block absolute top-10 right-10 w-24 h-24 animate-[floatReverse_7s_ease-in-out_infinite]">
              <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md" fill="none">
                <circle cx="60" cy="24" r="10" stroke="#16324A" strokeWidth="7" fill="#FFFC00" />
                <line x1="60" y1="34" x2="60" y2="94" stroke="#16324A" strokeWidth="8" strokeLinecap="round" />
                <line x1="38" y1="52" x2="82" y2="52" stroke="#16324A" strokeWidth="7" strokeLinecap="round" />
                <path
                  d="M24 72 C24 94, 46 102, 60 94 C74 102, 96 94, 96 72"
                  stroke="#16324A"
                  strokeWidth="8"
                  strokeLinecap="round"
                  fill="none"
                />
                <polygon points="18,74 28,62 34,76" fill="#FF9900" />
                <polygon points="102,74 92,62 86,76" fill="#FF9900" />
              </svg>
            </div>

            {/* Cargo Crate (Bottom Right) */}
            <div className="hidden lg:block absolute bottom-10 right-16 w-24 h-24 animate-[floatSlow_6s_ease-in-out_infinite]">
              <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md" fill="none">
                <polygon points="60,16 102,38 60,60 18,38" fill="#FFF59D" />
                <polygon points="18,38 60,60 60,102 18,80" fill="#FFFC00" />
                <polygon points="60,60 102,38 102,80 60,102" fill="#E2C62D" />
                <path d="M38 28 L80 50" stroke="#16324A" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>

            {/* Floating Sourcing Badges */}
            <div className="hidden lg:flex items-center gap-2.5 absolute top-52 left-8 rounded-2xl bg-surface-container-lowest border border-outline-variant px-3.5 py-2 shadow-float">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-amazon-orange text-on-primary font-headline text-[14px] font-bold">
                A
              </span>
              <span className="font-headline text-[14px] font-semibold text-on-surface">Alibaba</span>
            </div>

            <div className="hidden lg:flex items-center gap-2.5 absolute bottom-28 left-14 rounded-2xl bg-surface-container-lowest border border-outline-variant px-3.5 py-2 shadow-float">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-primary text-snap-yellow font-headline text-[14px] font-bold">
                S
              </span>
              <span className="font-headline text-[14px] font-semibold text-on-surface">Shein</span>
            </div>

            <div className="hidden lg:flex items-center gap-2.5 absolute top-44 right-10 rounded-2xl bg-surface-container-lowest border border-outline-variant px-3.5 py-2 shadow-float">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-secondary text-on-secondary font-headline text-[14px] font-bold">
                T
              </span>
              <span className="font-headline text-[14px] font-semibold text-on-surface">Temu</span>
            </div>

            <div className="hidden lg:flex items-center gap-2.5 absolute bottom-44 right-12 rounded-2xl bg-surface-container-lowest border border-outline-variant px-3.5 py-2 shadow-float">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-success text-on-success font-headline text-[14px] font-bold">
                S
              </span>
              <span className="font-headline text-[14px] font-semibold text-on-surface">Shopify</span>
            </div>
          </div>

          {/* Foreground Copy */}
          <div className="relative z-10 max-w-3xl text-center flex flex-col items-center gap-5 md:gap-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container text-on-secondary-container px-4 py-1.5 font-label text-[12px] font-semibold">
              <span
                className="material-symbols-outlined text-[15px] text-secondary"
                aria-hidden="true"
              >
                verified
              </span>
              <span>Mauritanie · Sénégal · Fret Maritime, Routier &amp; Aérien</span>
            </span>

            <h1 className="font-display text-[32px] leading-[38px] md:text-[48px] md:leading-[54px] font-bold tracking-[-0.02em] text-on-surface text-balance">
              Le fret ouest-africain à prix affichés, sans appels flous.
            </h1>

            <p className="font-title text-[16px] md:text-[18px] leading-6 text-on-surface-variant max-w-prose">
              Comparer les transitaires, vérifier et réserver en 3 minutes
            </p>

            <div className="flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center justify-center gap-3">
              <Link
                href="/transitaires"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-snap-yellow text-on-snap-yellow px-7 py-3.5 font-label text-[14px] font-semibold shadow-card hover:bg-snap-soft transition-colors duration-150"
              >
                <span>Comparer les transitaires</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <Link
                href="/pro"
                className="inline-flex items-center justify-center rounded-full bg-surface-container-lowest text-primary border border-outline-variant px-7 py-3.5 font-label text-[14px] font-semibold hover:bg-surface-container-low transition-colors duration-150"
              >
                Espace transitaire PME
              </Link>
            </div>
          </div>

          <CorridorSearchBar origins={origins} destinations={destinations} />
        </section>

        {/* Live Neon-backed Comparison Preview */}
        <LandingComparator routes={previewRoutes} />

        {/* Trust Metrics */}
        <section id="confiance" className="w-full max-w-6xl mx-auto px-4 md:px-6 pb-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            <article className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-1.5 h-full shadow-card">
              <span className="font-mono text-[28px] md:text-[32px] font-semibold text-primary tabular-nums">
                3 min
              </span>
              <span className="font-title text-[16px] font-semibold text-on-surface">
                Pour comparer &amp; réserver
              </span>
              <p className="font-body text-[14px] text-on-surface-variant">
                Au lieu de plusieurs jours d&apos;appels informels.
              </p>
            </article>

            <article className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-1.5 h-full shadow-card">
              <span className="font-mono text-[28px] md:text-[32px] font-semibold text-secondary tabular-nums">
                {forwarderCount}+
              </span>
              <span className="font-title text-[16px] font-semibold text-on-surface">
                Transitaires vérifiés
              </span>
              <p className="font-body text-[14px] text-on-surface-variant">
                Profils contrôlés à Nouakchott et Dakar (base Neon active).
              </p>
            </article>

            <article className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-1.5 h-full shadow-card">
              <span className="font-mono text-[28px] md:text-[32px] font-semibold text-primary tabular-nums">
                100 %
              </span>
              <span className="font-title text-[16px] font-semibold text-on-surface">
                Tarifs affichés TTC
              </span>
              <p className="font-body text-[14px] text-on-surface-variant">
                Fret, port et dédouanement détaillés avant contact.
              </p>
            </article>

            <article className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-1.5 h-full shadow-card">
              <span className="font-mono text-[28px] md:text-[32px] font-semibold text-on-success-container tabular-nums">
                {shipmentCount} suivis
              </span>
              <span className="font-title text-[16px] font-semibold text-on-surface">
                Suivi simple V1 actif
              </span>
              <p className="font-body text-[14px] text-on-surface-variant">
                Testez avec <Link href="/suivi?code=TZL-2026-0042" className="underline text-primary font-mono">TZL-2026-0042</Link>.
              </p>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
