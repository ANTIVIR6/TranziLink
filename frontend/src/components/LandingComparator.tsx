'use client';

import Link from 'next/link';
import { useState } from 'react';
import { formatDelay, formatMoney } from '@/lib/tranzilink';

export interface PreviewRoute {
  id: string;
  originCity: string;
  destinationCity: string;
  mode: string;
  priceAmount: number;
  priceUnit: string;
  currency: string;
  transitDaysMin: number;
  transitDaysMax: number;
  customsIncluded: boolean;
  departureSchedule: string | null;
  badge: string | null;
  forwarder: {
    slug: string;
    companyName: string;
    tagline: string | null;
    ratingAvg: number;
    ratingCount: number;
    plan: string;
  };
}

const TABS = [
  { key: 'MARITIME_LCL', desktopLabel: 'Maritime LCL', mobileLabel: 'Maritime' },
  { key: 'ROAD', desktopLabel: 'Routier Rosso', mobileLabel: 'Routier' },
  { key: 'AIR', desktopLabel: 'Fret Aérien', mobileLabel: 'Aérien' },
] as const;

export function LandingComparator({ routes }: { routes: PreviewRoute[] }) {
  const [activeMode, setActiveMode] = useState<string>('MARITIME_LCL');

  const visibleRoutes = routes.filter((r) => r.mode === activeMode).slice(0, 3);

  return (
    <section id="comparateur" className="w-full max-w-6xl mx-auto px-4 md:px-6 py-4 md:py-10">
      <div className="rounded-xl bg-surface-container-lowest border border-outline-variant p-4 md:p-8 shadow-sm flex flex-col gap-5 md:gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-headline text-[24px] md:text-[22px] font-bold md:font-semibold leading-7 text-on-surface">
              <span className="md:hidden">Comparateur en direct</span>
              <span className="hidden md:inline">Comparateur en direct · Dakar → Nouakchott</span>
            </h2>
            <p className="font-body text-[14px] text-on-surface-variant mt-0.5">
              <span className="md:hidden">Dakar → Nouakchott · Tarifs TTC affichés</span>
              <span className="hidden md:inline">
                Sélectionnez un mode de transport pour comparer les tarifs vérifiés
              </span>
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Mode de transport"
            className="grid grid-cols-3 md:inline-flex rounded-full bg-surface-container-low p-1 gap-1"
          >
            {TABS.map((tab) => {
              const isSelected = activeMode === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveMode(tab.key)}
                  className={`rounded-full px-3 md:px-4 py-2 font-label text-[12px] font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  <span className="md:hidden">{tab.mobileLabel}</span>
                  <span className="hidden md:inline">{tab.desktopLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 items-stretch">
          {visibleRoutes.map((route, idx) => {
            const isBest = idx === 0;
            const unitSuffix = route.priceUnit === 'KG' ? ' / kg' : '';
            return (
              <article
                key={route.id}
                className={`rounded-lg bg-surface-container-low border border-outline-variant p-4 md:p-6 flex flex-col justify-between gap-4 h-full ${
                  idx === 2 ? 'hidden md:flex' : ''
                }`}
              >
                <div className="flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-headline text-[16px] font-semibold text-on-surface leading-5">
                      {route.forwarder.companyName}
                    </h3>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 font-label text-[12px] font-semibold ${
                        route.badge === 'EXPRESS'
                          ? 'bg-secondary-container text-on-secondary-container'
                          : 'bg-snap-yellow text-on-snap-yellow'
                      }`}
                    >
                      {route.badge === 'EXPRESS' ? 'Express' : 'Vérifié'}
                    </span>
                  </div>
                  <p className="font-body text-[14px] text-on-surface-variant line-clamp-2">
                    {route.forwarder.tagline ??
                      `${route.originCity} → ${route.destinationCity}`}
                  </p>
                </div>

                <div className="flex items-end justify-between gap-2 pt-3 border-t border-outline-variant">
                  <div>
                    <span className="font-mono text-[20px] md:text-[22px] font-semibold text-primary tabular-nums block leading-tight">
                      {formatMoney(route.priceAmount, route.currency)}
                      {unitSuffix}
                    </span>
                    <span
                      className={`block font-label text-[12px] font-semibold mt-0.5 ${
                        isBest ? 'text-on-success-container' : 'text-on-surface-variant'
                      }`}
                    >
                      {formatDelay(route.transitDaysMin, route.transitDaysMax)} · ★{' '}
                      {route.forwarder.ratingAvg.toFixed(1)}
                    </span>
                  </div>
                  <Link
                    href={isBest ? `/transitaires/${route.forwarder.slug}` : `/devis/nouveau?forwarder=${route.forwarder.slug}`}
                    className={`shrink-0 rounded-full px-4 py-2 font-label text-[12px] font-semibold transition-colors ${
                      isBest
                        ? 'bg-snap-yellow text-on-snap-yellow hover:bg-snap-soft'
                        : 'bg-primary text-on-primary hover:bg-on-surface-variant'
                    }`}
                  >
                    {isBest ? 'Choisir' : 'Devis'}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
