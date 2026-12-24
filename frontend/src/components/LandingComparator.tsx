'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  MODE_SHORT_LABELS,
  PRICE_UNIT_LABELS,
  formatDelay,
  formatMoney,
} from '@/lib/tranzilink';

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
  { key: 'MARITIME_LCL', label: 'Maritime LCL' },
  { key: 'ROAD', label: 'Routier Rosso' },
  { key: 'AIR', label: 'Fret Aérien' },
] as const;

export function LandingComparator({ routes }: { routes: PreviewRoute[] }) {
  const [activeMode, setActiveMode] = useState<string>('MARITIME_LCL');

  const visibleRoutes = routes.filter((r) => r.mode === activeMode).slice(0, 3);

  return (
    <section id="comparateur" className="w-full max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="rounded-xl bg-surface-container-lowest border border-outline-variant p-5 md:p-8 shadow-card flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-headline text-[22px] font-semibold leading-7 text-on-surface">
              Comparateur en direct · Dakar → Nouakchott
            </h2>
            <p className="font-body text-[14px] text-on-surface-variant mt-1">
              Sélectionnez un mode de transport pour comparer les tarifs vérifiés (données Neon en direct)
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Mode de transport"
            className="inline-flex rounded-full bg-surface-container-low p-1 gap-1 overflow-x-auto self-start md:self-auto"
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
                  className={`rounded-full px-4 py-2 font-label text-[12px] font-semibold whitespace-nowrap transition-colors duration-150 ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {visibleRoutes.length === 0 ? (
          <div className="rounded-lg bg-surface-container-low border border-outline-variant p-8 text-center">
            <p className="text-[14px] text-on-surface-variant">
              Aucune offre active pour « {MODE_SHORT_LABELS[activeMode] ?? activeMode} » sur ce corridor pour le moment.
            </p>
            <Link
              href="/transitaires"
              className="mt-4 inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-5 py-2.5 text-[14px] font-semibold"
            >
              Voir tous les corridors
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {visibleRoutes.map((route, idx) => {
              const isBest = idx === 0;
              const unitSuffix = route.priceUnit === 'KG' ? ' / kg' : '';
              return (
                <article
                  key={route.id}
                  className="rounded-lg bg-surface-container-low border border-outline-variant p-5 flex flex-col justify-between gap-4 h-full"
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-headline text-[16px] font-semibold text-on-surface leading-5">
                        {route.forwarder.companyName}
                      </h3>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 font-label text-[11px] font-semibold ${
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
                        `${route.originCity} → ${route.destinationCity} · ${PRICE_UNIT_LABELS[route.priceUnit] ?? ''}`}
                    </p>
                  </div>

                  <div className="flex items-end justify-between gap-2 pt-3 border-t border-outline-variant">
                    <div>
                      <span className="font-mono text-[20px] font-semibold text-primary tabular-nums block leading-tight">
                        {formatMoney(route.priceAmount, route.currency)}
                        {unitSuffix}
                      </span>
                      <span className="block font-label text-[12px] font-semibold text-on-success-container mt-0.5">
                        {formatDelay(route.transitDaysMin, route.transitDaysMax)} · ★{' '}
                        {route.forwarder.ratingAvg.toFixed(1)}
                      </span>
                    </div>
                    <Link
                      href={`/transitaires/${route.forwarder.slug}`}
                      className={`shrink-0 rounded-full px-4 py-2 font-label text-[12px] font-semibold transition-colors ${
                        isBest
                          ? 'bg-snap-yellow text-on-snap-yellow hover:bg-snap-soft'
                          : 'bg-primary text-on-primary hover:bg-on-surface-variant'
                      }`}
                    >
                      {isBest ? 'Choisir' : 'Voir'}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="flex justify-center pt-1">
          <Link
            href={`/transitaires?mode=${activeMode}`}
            className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-primary hover:text-secondary transition-colors"
          >
            Explorer tous les transitaires ({MODE_SHORT_LABELS[activeMode] ?? activeMode})
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
