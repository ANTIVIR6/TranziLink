import Link from 'next/link';
import { prisma } from '@/lib/server/prisma';
import { LandingHeader } from '@/components/LandingHeader';
import { CorridorSearchBar } from '@/components/CorridorSearchBar';
import { LandingComparator, type PreviewRoute } from '@/components/LandingComparator';

export const dynamic = 'force-dynamic';

const BRAND_LOGOS = [
  { src: '/logos/alibaba.svg', alt: 'Alibaba', className: 'h-3.5 md:h-4 w-auto object-contain' },
  {
    src: '/logos/aliexpress.svg',
    alt: 'AliExpress',
    className: 'h-3.5 md:h-4 w-auto object-contain',
  },
  { src: '/logos/shein.svg', alt: 'SHEIN', className: 'h-3 md:h-3.5 w-auto object-contain' },
  {
    src: '/logos/amazon.svg',
    alt: 'Amazon',
    className: 'h-3.5 md:h-4 w-3.5 md:w-4 object-contain',
    withText: true,
  },
  { src: '/logos/temu.svg', alt: 'TEMU', className: 'h-3.5 md:h-4 w-auto object-contain' },
  { src: '/logos/shopify.svg', alt: 'Shopify', className: 'h-4 md:h-5 w-auto object-contain' },
] as const;

export default async function HomePage() {
  const [routes, allCities] = await Promise.all([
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
    prisma.forwarderRoute.findMany({
      where: { isActive: true, forwarder: { status: 'APPROVED' } },
      select: { originCity: true, destinationCity: true },
    }),
  ]);

  const origins = Array.from(new Set(allCities.map((c) => c.originCity))).sort();
  const destinations = Array.from(new Set(allCities.map((c) => c.destinationCity))).sort();
  const previewRoutes: PreviewRoute[] = routes;

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden bg-surface text-on-surface">
      <LandingHeader />

      <main className="flex-1">
        {/* Editorial Two-Column Hero — Exact Copy of Official Stitch Landing Page (Desktop + Mobile) */}
        <section className="relative w-full max-w-7xl mx-auto px-4 md:px-6 pt-6 md:pt-14 pb-6 md:pb-10 flex flex-col gap-6 md:gap-10">
          {/* Subtle Background Maritime & Air Route Arcs */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none overflow-hidden z-0"
          >
            <svg viewBox="0 0 1200 560" className="w-full h-full opacity-45" fill="none">
              <path
                d="M-40 420 Q 320 140 640 260 T 1260 150"
                stroke="#FF9900"
                strokeWidth="2"
                strokeDasharray="8 8"
              />
              <path
                d="M80 510 Q 440 360 780 430 T 1220 320"
                stroke="#7993B0"
                strokeWidth="1.75"
                strokeDasharray="6 8"
              />
              <circle cx="320" cy="235" r="5" fill="#FF9900" />
              <circle cx="780" cy="430" r="5" fill="#16324A" />
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Column: Editorial Copy & CTAs */}
            <div className="lg:col-span-6 flex flex-col items-start text-left gap-4 md:gap-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container text-on-secondary-container px-3.5 py-1.5 font-label text-[12px] font-semibold">
                <span
                  className="material-symbols-outlined text-[15px] text-secondary"
                  aria-hidden="true"
                >
                  emoji_events
                </span>
                <span>N°1 des applis de Transitaires et Logistique</span>
              </span>

              <h1 className="font-display text-[30px] leading-[38px] md:text-[48px] md:leading-[56px] font-bold tracking-[-0.02em] text-on-surface text-balance">
                Votre transitaire{' '}
                <span className="bg-snap-yellow text-on-snap-yellow px-2 py-0.5 rounded-lg inline-block">
                  fiable
                </span>
                , celui que vous avez tant{' '}
                <span className="bg-snap-yellow text-on-snap-yellow px-2 py-0.5 rounded-lg inline-block">
                  recherchez
                </span>
                , vous attend peut-être ici.
              </h1>

              <p className="font-title text-[14px] md:text-[18px] leading-6 text-on-surface-variant max-w-prose">
                Arrête de perdre ton temps sur les réseaux qui ne te garantissent pas des
                transitaires fiables Ici, on travail. Sérieusement..
              </p>

              <div className="flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-3 pt-1">
                <Link
                  href="/transitaires"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-snap-yellow text-on-snap-yellow px-7 py-3.5 font-label text-[14px] font-semibold shadow-sm hover:bg-snap-soft transition-colors duration-150"
                >
                  <span>Trouver mon transitaire</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  href="/pro"
                  className="inline-flex items-center justify-center rounded-full bg-surface-container-lowest text-primary border border-outline-variant px-7 py-3.5 font-label text-[14px] font-semibold hover:bg-surface-container-low transition-colors duration-150"
                >
                  Devenir transitaire
                </Link>
              </div>
            </div>

            {/* Right Column: Official Branded Photo + Floating Platform Logos */}
            <div className="lg:col-span-6 relative flex flex-col items-center justify-center lg:py-4 gap-4">
              <div className="relative w-full max-w-xl lg:animate-[floatSlow_6s_ease-in-out_infinite]">
                <div className="rounded-3xl overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-lg">
                  <img
                    src="/images/landing-hero.png"
                    alt="Livraison chaleureuse à domicile d'un colis TranziLink par un transitaire vérifié"
                    className="w-full aspect-[4/3] object-cover object-center block"
                  />
                </div>

                {/* Mobile overlays matching mobile screenshot */}
                <div className="lg:hidden absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-surface-container-lowest border border-outline-variant px-3 py-1.5 shadow-md">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-snap-yellow text-on-snap-yellow">
                    <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                      flight
                    </span>
                  </span>
                  <span className="font-label text-[11px] font-semibold text-on-surface">
                    Avion · International
                  </span>
                </div>

                <div className="lg:hidden absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-surface-container-lowest border border-outline-variant px-3 py-1.5 shadow-md">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-amazon-orange text-on-amazon-orange">
                    <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                      directions_boat
                    </span>
                  </span>
                  <span className="font-label text-[11px] font-semibold text-on-surface">
                    Cargo · International
                  </span>
                </div>

                {/* Desktop floating badges matching desktop screenshot EXACTLY */}
                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center absolute -top-4 -left-6 rounded-2xl bg-surface-container-lowest border border-outline-variant px-4 py-2.5 shadow-md animate-[floatReverse_7s_ease-in-out_infinite]"
                >
                  <img src="/logos/alibaba.svg" alt="Alibaba" className="h-4 w-auto object-contain" />
                </div>

                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center gap-2 absolute -top-5 left-1/2 -translate-x-1/2 rounded-full bg-surface-container-lowest border border-outline-variant px-4 py-1.5 shadow-md whitespace-nowrap"
                >
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-snap-yellow text-on-snap-yellow">
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      flight
                    </span>
                  </span>
                  <span className="font-label text-[12px] font-semibold text-on-surface">
                    Avion · International
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center absolute -top-3 -right-5 rounded-2xl bg-surface-container-lowest border border-outline-variant px-3.5 py-2 shadow-md animate-[floatSlow_6s_ease-in-out_infinite]"
                >
                  <img
                    src="/logos/aliexpress.svg"
                    alt="AliExpress"
                    className="h-4 w-auto object-contain"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center absolute top-[34%] -left-8 rounded-2xl bg-surface-container-lowest border border-outline-variant px-3.5 py-2 shadow-md animate-[floatSlow_6s_ease-in-out_infinite]"
                >
                  <img src="/logos/shein.svg" alt="SHEIN" className="h-3.5 w-auto object-contain" />
                </div>

                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center gap-1.5 absolute top-[36%] -right-6 rounded-2xl bg-surface-container-lowest border border-outline-variant px-3.5 py-2 shadow-md animate-[floatReverse_7s_ease-in-out_infinite]"
                >
                  <img src="/logos/amazon.svg" alt="Amazon" className="h-4 w-4 object-contain" />
                  <span className="font-label text-[12px] font-semibold text-on-surface">Amazon</span>
                </div>

                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center absolute -bottom-4 -left-4 rounded-2xl bg-surface-container-lowest border border-outline-variant px-4 py-2 shadow-md animate-[floatReverse_7s_ease-in-out_infinite]"
                >
                  <img src="/logos/temu.svg" alt="TEMU" className="h-4 w-auto object-contain" />
                </div>

                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center gap-2 absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-surface-container-lowest border border-outline-variant px-4 py-1.5 shadow-md whitespace-nowrap"
                >
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amazon-orange text-on-amazon-orange">
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      directions_boat
                    </span>
                  </span>
                  <span className="font-label text-[12px] font-semibold text-on-surface">
                    Cargo · International
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center absolute -bottom-4 -right-4 rounded-2xl bg-surface-container-lowest border border-outline-variant px-3.5 py-2 shadow-md animate-[floatSlow_6s_ease-in-out_infinite]"
                >
                  <img src="/logos/shopify.svg" alt="Shopify" className="h-5 w-auto object-contain" />
                </div>
              </div>

              {/* Mobile Logos Strip matching mobile screenshot */}
              <div className="flex lg:hidden flex-wrap items-center justify-center gap-2 max-w-sm">
                {BRAND_LOGOS.map((logo) => (
                  <span
                    key={logo.alt}
                    className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-lowest border border-outline-variant px-3 py-1.5 shadow-sm"
                  >
                    <img src={logo.src} alt={logo.alt} className={logo.className} />
                    {'withText' in logo && logo.withText ? (
                      <span className="font-label text-[12px] font-semibold text-on-surface">
                        {logo.alt}
                      </span>
                    ) : null}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <CorridorSearchBar origins={origins} destinations={destinations} />
        </section>

        {/* Live Neon-backed Comparison Preview */}
        <LandingComparator routes={previewRoutes} />

        {/* Trust Metrics — exact copy from official screenshot (4-col desktop, 2x2 mobile) */}
        <section id="confiance" className="w-full max-w-6xl mx-auto px-4 md:px-6 pb-10 md:pb-14 pt-2">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 items-stretch">
            <article className="rounded-xl bg-surface-container-lowest border border-outline-variant p-4 md:p-6 flex flex-col gap-1 h-full shadow-sm">
              <span className="font-mono text-[24px] md:text-[32px] font-semibold text-primary tabular-nums">
                3 min
              </span>
              <span className="font-title text-[14px] md:text-[16px] font-semibold text-on-surface">
                <span className="md:hidden">Pour réserver</span>
                <span className="hidden md:inline">Pour comparer &amp; réserver</span>
              </span>
              <p className="font-body text-[12px] md:text-[14px] text-on-surface-variant">
                <span className="md:hidden">Sans appels flous.</span>
                <span className="hidden md:inline">
                  Au lieu de plusieurs jours d&apos;appels informels.
                </span>
              </p>
            </article>

            <article className="rounded-xl bg-surface-container-lowest border border-outline-variant p-4 md:p-6 flex flex-col gap-1 h-full shadow-sm">
              <span className="font-mono text-[24px] md:text-[32px] font-semibold text-secondary tabular-nums">
                42+
              </span>
              <span className="font-title text-[14px] md:text-[16px] font-semibold text-on-surface">
                <span className="md:hidden">Transitaires</span>
                <span className="hidden md:inline">Transitaires vérifiés</span>
              </span>
              <p className="font-body text-[12px] md:text-[14px] text-on-surface-variant">
                <span className="md:hidden">Agrément vérifié.</span>
                <span className="hidden md:inline">
                  Agrément douanier contrôlé à Nouakchott et Dakar.
                </span>
              </p>
            </article>

            <article className="rounded-xl bg-surface-container-lowest border border-outline-variant p-4 md:p-6 flex flex-col gap-1 h-full shadow-sm">
              <span className="font-mono text-[24px] md:text-[32px] font-semibold text-primary tabular-nums">
                100 %
              </span>
              <span className="font-title text-[14px] md:text-[16px] font-semibold text-on-surface">
                <span className="md:hidden">Tarifs TTC</span>
                <span className="hidden md:inline">Tarifs affichés TTC</span>
              </span>
              <p className="font-body text-[12px] md:text-[14px] text-on-surface-variant">
                <span className="md:hidden">Fret &amp; douane clairs.</span>
                <span className="hidden md:inline">
                  Fret, port et dédouanement détaillés avant contact.
                </span>
              </p>
            </article>

            <article className="rounded-xl bg-surface-container-lowest border border-outline-variant p-4 md:p-6 flex flex-col gap-1 h-full shadow-sm">
              <span className="font-mono text-[24px] md:text-[32px] font-semibold text-on-success-container tabular-nums">
                4.9 ★
              </span>
              <span className="font-title text-[14px] md:text-[16px] font-semibold text-on-surface">
                <span className="md:hidden">Satisfaction</span>
                <span className="hidden md:inline">Satisfaction marchands</span>
              </span>
              <p className="font-body text-[12px] md:text-[14px] text-on-surface-variant">
                <span className="md:hidden">680+ livraisons.</span>
                <span className="hidden md:inline">
                  Basé sur 680+ expéditions livrées ce trimestre.
                </span>
              </p>
            </article>
          </div>
        </section>
      </main>

      {/* Deep Maritime Slate Footer — exact match (desktop & compact mobile) */}
      <footer className="mt-auto bg-primary text-on-primary py-6 md:py-8 px-4 md:px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 md:gap-4 text-center md:text-left">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-snap-yellow text-on-snap-yellow">
              <span className="material-symbols-outlined text-[15px] md:text-[16px]" aria-hidden="true">
                directions_boat
              </span>
            </span>
            <span className="font-headline text-[16px] font-semibold text-on-primary">
              <span className="md:hidden">TranziLink</span>
              <span className="hidden md:inline">TranziLink · Mauritanie &amp; Sénégal</span>
            </span>
          </div>
          <span className="font-body text-[12px] md:text-[14px] text-primary-container">
            Nouakchott · Dakar · Casablanca · Guangzhou
          </span>
        </div>
      </footer>
    </div>
  );
}
