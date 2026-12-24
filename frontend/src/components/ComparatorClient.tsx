'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  MODE_SHORT_LABELS,
  PRICE_UNIT_LABELS,
  SERVICE_LABELS,
  formatDelay,
  formatMoney,
} from '@/lib/tranzilink';

interface RouteSummary {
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
  badge: string | null;
}

interface ForwarderItem {
  id: string;
  slug: string;
  companyName: string;
  tagline: string | null;
  country: string;
  city: string;
  portHub: string | null;
  plan: string;
  featured: boolean;
  responseTimeMinutes: number;
  ratingAvg: number;
  ratingCount: number;
  servicesIncluded: string[];
  routes: RouteSummary[];
  lowestRoute: RouteSummary | null;
}

interface ApiResponse {
  forwarders: ForwarderItem[];
  total: number;
  facets: { origins: string[]; destinations: string[] };
}

const MODE_OPTIONS = [
  { key: 'MARITIME_LCL', label: 'Maritime (LCL)' },
  { key: 'MARITIME_FCL', label: "Conteneur 20'/40'" },
  { key: 'ROAD', label: 'Routier (Corridor Rosso)' },
  { key: 'AIR', label: 'Fret Aérien Express' },
] as const;

const SERVICE_OPTIONS = [
  { key: 'DEDOUANEMENT', label: SERVICE_LABELS.DEDOUANEMENT ?? 'Dédouanement complet' },
  {
    key: 'LIVRAISON_BOUTIQUE',
    label: SERVICE_LABELS.LIVRAISON_BOUTIQUE ?? 'Livraison entrepôt/boutique',
  },
  { key: 'ASSURANCE', label: SERVICE_LABELS.ASSURANCE ?? 'Assurance marchandise' },
] as const;

export function ComparatorClient() {
  const router = useRouter();
  const sp = useSearchParams();

  const [origin, setOrigin] = useState(sp.get('origin') ?? '');
  const [destination, setDestination] = useState(sp.get('destination') ?? '');
  const [selectedModes, setSelectedModes] = useState<string[]>(sp.getAll('mode'));
  const [selectedServices, setSelectedServices] = useState<string[]>(sp.getAll('service'));
  const [sort, setSort] = useState(sp.get('sort') ?? 'price');
  const [query, setQuery] = useState(sp.get('q') ?? '');

  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const queryString = useMemo(() => {
    const p = new URLSearchParams();
    if (origin) p.set('origin', origin);
    if (destination) p.set('destination', destination);
    selectedModes.forEach((m) => p.append('mode', m));
    selectedServices.forEach((s) => p.append('service', s));
    if (sort) p.set('sort', sort);
    if (query.trim()) p.set('q', query.trim());
    return p.toString();
  }, [origin, destination, selectedModes, selectedServices, sort, query]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch(`/api/forwarders?${queryString}`)
      .then(async (res) => {
        if (!res.ok) throw new Error('Erreur de chargement');
        return (await res.json()) as ApiResponse;
      })
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch(() => {
        if (!cancelled) setError('Impossible de charger les transitaires.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [queryString]);

  function toggleValue(list: string[], value: string, setter: (next: string[]) => void) {
    setter(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  }

  function resetFilters() {
    setOrigin('');
    setDestination('');
    setSelectedModes([]);
    setSelectedServices([]);
    setQuery('');
    setSort('price');
    router.replace('/transitaires');
  }

  const routeTitle =
    origin || destination
      ? `${origin || 'Toutes origines'} → ${destination || 'Toutes destinations'}`
      : 'Tous les corridors vérifiés';

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10 flex flex-col gap-6">
      {/* Header matching Stitch Comparateur */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-[24px] md:text-[32px] font-bold leading-tight text-on-surface">
            {routeTitle}
          </h1>
          <p className="font-body text-[14px] text-on-surface-variant mt-1">
            {loading
              ? 'Recherche des transitaires vérifiés…'
              : `${data?.total ?? 0} transitaire${(data?.total ?? 0) > 1 ? 's' : ''} vérifié${(data?.total ?? 0) > 1 ? 's' : ''} disponible${(data?.total ?? 0) > 1 ? 's' : ''}`}
          </p>
        </div>

        <label className="inline-flex items-center gap-2 rounded-full bg-surface-container-lowest border border-outline-variant px-4 py-2 font-label text-[12px] font-semibold text-on-surface self-start md:self-auto">
          <span className="text-on-surface-variant">Trier :</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-transparent font-semibold text-primary focus:outline-none cursor-pointer"
          >
            <option value="price">Prix le plus bas</option>
            <option value="rating">Mieux notés</option>
            <option value="response">Réponse rapide</option>
            <option value="featured">Mis en avant</option>
          </select>
        </label>
      </div>

      {/* Main Grid: Filters + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar Filters */}
        <aside className="lg:col-span-3 rounded-xl bg-surface-container-lowest border border-outline-variant p-5 md:p-6 flex flex-col gap-5 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-[18px] font-semibold text-on-surface">Filtres</h2>
            <button
              type="button"
              onClick={resetFilters}
              className="font-label text-[12px] font-semibold text-secondary hover:underline cursor-pointer"
            >
              Réinitialiser
            </button>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-semibold text-on-surface-variant">
              Recherche rapide
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Nom, port, ville…"
              className="w-full rounded-md bg-surface-container-low border border-outline-variant px-3 py-2 text-[14px] text-on-surface focus:border-primary focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-on-surface-variant">
                Départ
              </span>
              <select
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full rounded-md bg-surface-container-low border border-outline-variant px-3 py-2 text-[14px] text-on-surface focus:border-primary focus:outline-none"
              >
                <option value="">Tous</option>
                {(data?.facets.origins ?? []).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-on-surface-variant">
                Destination
              </span>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full rounded-md bg-surface-container-low border border-outline-variant px-3 py-2 text-[14px] text-on-surface focus:border-primary focus:outline-none"
              >
                <option value="">Toutes</option>
                {(data?.facets.destinations ?? []).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-col gap-2.5 pt-4 border-t border-outline-variant">
            <span className="font-label text-[14px] font-semibold text-on-surface">
              Mode de transport
            </span>
            {MODE_OPTIONS.map((opt) => (
              <label key={opt.key} className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedModes.includes(opt.key)}
                  onChange={() => toggleValue(selectedModes, opt.key, setSelectedModes)}
                  className="w-4 h-4 rounded accent-primary"
                />
                <span className="font-body text-[14px] text-on-surface">{opt.label}</span>
              </label>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 pt-4 border-t border-outline-variant">
            <span className="font-label text-[14px] font-semibold text-on-surface">
              Services inclus
            </span>
            {SERVICE_OPTIONS.map((opt) => (
              <label key={opt.key} className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedServices.includes(opt.key)}
                  onChange={() => toggleValue(selectedServices, opt.key, setSelectedServices)}
                  className="w-4 h-4 rounded accent-primary"
                />
                <span className="font-body text-[14px] text-on-surface">{opt.label}</span>
              </label>
            ))}
          </div>
        </aside>

        {/* Forwarder Cards List */}
        <section className="lg:col-span-9 flex flex-col gap-4">
          {error ? (
            <div className="rounded-xl bg-error-container text-on-error-container p-6 font-body text-[14px]">
              {error}
            </div>
          ) : loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 h-32 animate-pulse"
              />
            ))
          ) : (data?.forwarders.length ?? 0) === 0 ? (
            <div className="rounded-xl bg-surface-container-lowest border border-outline-variant p-10 text-center flex flex-col items-center gap-3">
              <span className="material-symbols-outlined text-[40px] text-on-surface-variant">
                search_off
              </span>
              <h3 className="font-headline text-[18px] font-semibold text-on-surface">
                Aucun transitaire ne correspond à ces filtres
              </h3>
              <p className="text-[14px] text-on-surface-variant max-w-md">
                Essayez d’élargir le mode de transport ou de réinitialiser les services sélectionnés.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-2 rounded-full bg-snap-yellow text-on-snap-yellow px-6 py-2.5 font-label text-[14px] font-semibold cursor-pointer"
              >
                Voir tous les transitaires
              </button>
            </div>
          ) : (
            data?.forwarders.map((f, index) => {
              const route = f.lowestRoute;
              const isHighlighted = index === 0 || f.featured;
              return (
                <article
                  key={f.id}
                  className="rounded-xl bg-surface-container-lowest border border-outline-variant p-5 md:p-6 shadow-card grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                >
                  <div className="md:col-span-7 flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/transitaires/${f.slug}`}
                        className="font-headline text-[18px] font-semibold text-on-surface hover:text-secondary transition-colors"
                      >
                        {f.companyName}
                      </Link>
                      <span className="inline-flex items-center gap-1 rounded-full bg-snap-yellow text-on-snap-yellow px-2.5 py-0.5 font-label text-[12px] font-semibold">
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                          verified
                        </span>
                        <span>{f.plan === 'PREMIUM' ? 'Premium' : 'Vérifié'}</span>
                      </span>
                      {route?.badge === 'EXPRESS' ? (
                        <span className="rounded-full bg-secondary-container text-on-secondary-container px-2.5 py-0.5 font-label text-[12px] font-semibold">
                          Express
                        </span>
                      ) : null}
                    </div>

                    <p className="font-body text-[14px] text-on-surface-variant">
                      {f.tagline ?? `${f.portHub ?? f.city} · ${f.country}`}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] font-semibold">
                      <span className="text-primary">
                        ★ {f.ratingAvg.toFixed(1)} ({f.ratingCount} avis)
                      </span>
                      <span className="text-success">
                        Réponse &lt; {f.responseTimeMinutes} min
                      </span>
                      {route ? (
                        <span className="text-on-surface-variant">
                          {MODE_SHORT_LABELS[route.mode] ?? route.mode} · {route.originCity} →{' '}
                          {route.destinationCity}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="md:col-span-5 flex flex-col sm:flex-row md:flex-col sm:items-center md:items-end justify-between gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-outline-variant">
                    {route ? (
                      <div className="md:text-right">
                        <span className="font-mono text-[22px] font-semibold text-primary tabular-nums block">
                          {route.priceAmount > 0
                            ? formatMoney(route.priceAmount, route.currency)
                            : 'Sur devis'}
                        </span>
                        <span className="block font-label text-[12px] font-semibold text-on-surface-variant">
                          {PRICE_UNIT_LABELS[route.priceUnit] ?? ''} · Délai{' '}
                          {formatDelay(route.transitDaysMin, route.transitDaysMax)}
                        </span>
                      </div>
                    ) : null}

                    <Link
                      href={`/transitaires/${f.slug}`}
                      className={`inline-flex items-center justify-center rounded-full px-6 py-2.5 font-label text-[14px] font-semibold transition-colors whitespace-nowrap ${
                        isHighlighted
                          ? 'bg-snap-yellow text-on-snap-yellow hover:bg-snap-soft'
                          : 'bg-primary text-on-primary hover:bg-on-surface-variant'
                      }`}
                    >
                      {isHighlighted ? 'Choisir ce transitaire' : 'Voir le profil'}
                    </Link>
                  </div>
                </article>
              );
            })
          )}
        </section>
      </div>
    </main>
  );
}
