'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import {
  MODE_LABELS,
  MVP_PLANS,
  SHIPMENT_STATUS_LABELS,
  formatDelay,
  formatMoney,
} from '@/lib/tranzilink';

interface ProRoute {
  id: string;
  originCity: string;
  destinationCity: string;
  mode: string;
  priceAmount: number;
  priceUnit: string;
  currency: string;
  transitDaysMin: number;
  transitDaysMax: number;
  isActive: boolean;
}

interface ProQuote {
  id: string;
  originCity: string;
  destinationCity: string;
  cargoType: string;
  status: string;
  merchant: { name: string | null; email: string };
}

interface ProShipment {
  id: string;
  trackingCode: string;
  originCity: string;
  destinationCity: string;
  currentStatus: string;
}

interface ProProfile {
  id: string;
  slug: string;
  companyName: string;
  city: string;
  country: string;
  plan: string;
  status: string;
  viewsCount: number;
  ratingAvg: number;
  ratingCount: number;
  responseTimeMinutes: number;
  routes: ProRoute[];
  quoteRequests: ProQuote[];
  shipments: ProShipment[];
}

export default function ProPage() {
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = useState<ProProfile | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(false);

  // Onboarding profile form
  const [companyName, setCompanyName] = useState('');
  const [city, setCity] = useState('Nouakchott');
  const [country, setCountry] = useState('MR');
  const [whatsapp, setWhatsapp] = useState('');
  const [plan, setPlan] = useState<'BASIC' | 'PRO' | 'PREMIUM'>('PRO');

  // New route form
  const [originCity, setOriginCity] = useState('Dakar');
  const [destCity, setDestCity] = useState('Nouakchott');
  const [mode, setMode] = useState<'MARITIME_LCL' | 'MARITIME_FCL' | 'ROAD' | 'AIR'>('MARITIME_LCL');
  const [priceAmount, setPriceAmount] = useState('19200');
  const [feedback, setFeedback] = useState<string | null>(null);

  function loadOverview() {
    setLoadingProfile(true);
    api<{ profile: ProProfile | null }>('/api/pro/overview')
      .then((res) => setProfile(res.profile))
      .catch(() => {})
      .finally(() => setLoadingProfile(false));
  }

  useEffect(() => {
    if (user) loadOverview();
  }, [user]);

  async function handleCreateProfile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback(null);
    await api('/api/pro/overview', {
      method: 'POST',
      body: JSON.stringify({ companyName, city, country, whatsapp, plan }),
    });
    setFeedback('Profil transitaire enregistré (en attente de validation KYC par l’admin).');
    loadOverview();
  }

  async function handleAddRoute(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback(null);
    await api('/api/pro/routes', {
      method: 'POST',
      body: JSON.stringify({
        originCity,
        destinationCity: destCity,
        mode,
        priceAmount: Number.parseInt(priceAmount, 10) || 0,
        priceUnit: mode === 'AIR' ? 'KG' : 'CBM',
        currency: 'MRU',
      }),
    });
    setFeedback('Nouveau corridor publié.');
    loadOverview();
  }

  async function handleAdvanceShipment(s: ProShipment) {
    await api('/api/pro/shipments', {
      method: 'POST',
      body: JSON.stringify({
        shipmentId: s.id,
        status: s.currentStatus === 'IN_TRANSIT' ? 'CUSTOMS' : 'DELIVERED',
        location: s.destinationCity,
        note: 'Mise à jour manuelle depuis l’espace TranziLink Pro.',
      }),
    });
    setFeedback(`Suivi ${s.trackingCode} mis à jour.`);
    loadOverview();
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12 flex flex-col gap-10">
        {feedback ? (
          <div className="rounded-xl bg-success-container text-on-success-container px-5 py-3 text-[14px] font-semibold">
            {feedback}
          </div>
        ) : null}

        {/* Authenticated Pro Dashboard */}
        {!authLoading && user ? (
          loadingProfile ? (
            <div className="h-40 rounded-xl bg-surface-container-lowest border border-outline-variant animate-pulse" />
          ) : profile ? (
            <section className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-headline text-[26px] md:text-[32px] font-bold text-on-surface">
                    {profile.companyName}
                  </h1>
                  <p className="text-[14px] text-on-surface-variant">
                    {profile.city}, {profile.country} · Plan {profile.plan}
                  </p>
                </div>
                <span
                  className={`rounded-full px-4 py-1.5 font-label text-[12px] font-semibold ${
                    profile.status === 'APPROVED'
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-warning-container text-on-warning-container'
                  }`}
                >
                  {profile.status === 'APPROVED'
                    ? 'Tarifs visibles sur la marketplace'
                    : 'En attente de validation KYC'}
                </span>
              </div>

              {/* KPI Row matching Stitch */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <article className="rounded-xl bg-surface-container-lowest border border-outline-variant p-5 shadow-card">
                  <span className="text-[12px] font-semibold text-on-surface-variant">
                    Demandes reçues
                  </span>
                  <p className="font-mono text-[28px] font-bold text-primary tabular-nums mt-1">
                    {profile.quoteRequests.length}
                  </p>
                </article>
                <article className="rounded-xl bg-surface-container-lowest border border-outline-variant p-5 shadow-card">
                  <span className="text-[12px] font-semibold text-on-surface-variant">
                    Vues du profil
                  </span>
                  <p className="font-mono text-[28px] font-bold text-primary tabular-nums mt-1">
                    {profile.viewsCount}
                  </p>
                </article>
                <article className="rounded-xl bg-surface-container-lowest border border-outline-variant p-5 shadow-card">
                  <span className="text-[12px] font-semibold text-on-surface-variant">
                    Temps de réponse
                  </span>
                  <p className="font-mono text-[28px] font-bold text-primary tabular-nums mt-1">
                    {profile.responseTimeMinutes} min
                  </p>
                </article>
                <article className="rounded-xl bg-surface-container-lowest border border-outline-variant p-5 shadow-card">
                  <span className="text-[12px] font-semibold text-on-surface-variant">
                    Note moyenne
                  </span>
                  <p className="font-mono text-[28px] font-bold text-primary tabular-nums mt-1">
                    {profile.ratingAvg.toFixed(1)} ★
                  </p>
                </article>
              </div>

              {/* Add Route Form + Published Tariffs */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <form
                  onSubmit={(e) => void handleAddRoute(e)}
                  className="lg:col-span-4 rounded-xl bg-surface-container-lowest border border-outline-variant p-6 shadow-card flex flex-col gap-3"
                >
                  <h2 className="font-headline text-[18px] font-semibold text-on-surface">
                    + Publier un tarif
                  </h2>
                  <input
                    type="text"
                    required
                    value={originCity}
                    onChange={(e) => setOriginCity(e.target.value)}
                    placeholder="Départ (ex: Dakar)"
                    className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 text-[14px]"
                  />
                  <input
                    type="text"
                    required
                    value={destCity}
                    onChange={(e) => setDestCity(e.target.value)}
                    placeholder="Destination (ex: Nouakchott)"
                    className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 text-[14px]"
                  />
                  <select
                    value={mode}
                    onChange={(e) =>
                      setMode(e.target.value as 'MARITIME_LCL' | 'MARITIME_FCL' | 'ROAD' | 'AIR')
                    }
                    className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 text-[14px]"
                  >
                    <option value="MARITIME_LCL">Maritime LCL</option>
                    <option value="MARITIME_FCL">Conteneur 20&apos;/40&apos;</option>
                    <option value="ROAD">Routier Rosso</option>
                    <option value="AIR">Fret Aérien</option>
                  </select>
                  <input
                    type="number"
                    required
                    value={priceAmount}
                    onChange={(e) => setPriceAmount(e.target.value)}
                    placeholder="Tarif (MRU)"
                    className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 font-mono text-[14px]"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-snap-yellow text-on-snap-yellow py-3 font-label text-[14px] font-semibold hover:bg-snap-soft cursor-pointer"
                  >
                    Publier le corridor
                  </button>
                </form>

                <div className="lg:col-span-8 rounded-xl bg-surface-container-lowest border border-outline-variant p-6 shadow-card flex flex-col gap-4">
                  <h2 className="font-headline text-[18px] font-semibold text-on-surface">
                    Mes tarifs affichés publiquement ({profile.routes.length})
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-outline-variant text-[12px] text-on-surface-variant">
                          <th className="py-2 pr-3">Corridor</th>
                          <th className="py-2 px-3">Mode</th>
                          <th className="py-2 px-3">Tarif</th>
                          <th className="py-2 pl-3">Délai</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant text-[14px]">
                        {profile.routes.map((r) => (
                          <tr key={r.id}>
                            <td className="py-3 pr-3 font-semibold">
                              {r.originCity} → {r.destinationCity}
                            </td>
                            <td className="py-3 px-3 text-on-surface-variant">
                              {MODE_LABELS[r.mode] ?? r.mode}
                            </td>
                            <td className="py-3 px-3 font-mono font-semibold text-primary tabular-nums">
                              {formatMoney(r.priceAmount, r.currency)}
                            </td>
                            <td className="py-3 pl-3 text-on-surface-variant">
                              {formatDelay(r.transitDaysMin, r.transitDaysMax)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {profile.shipments.length > 0 ? (
                    <div className="pt-4 border-t border-outline-variant">
                      <h3 className="font-headline text-[16px] font-semibold text-on-surface mb-2">
                        Suivis V1 à mettre à jour
                      </h3>
                      <div className="flex flex-col gap-2">
                        {profile.shipments.map((s) => (
                          <div
                            key={s.id}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-surface-container-low p-3 text-[13px]"
                          >
                            <span className="font-mono font-semibold">{s.trackingCode}</span>
                            <span>
                              {s.originCity} → {s.destinationCity} (
                              {SHIPMENT_STATUS_LABELS[s.currentStatus] ?? s.currentStatus})
                            </span>
                            <button
                              type="button"
                              onClick={() => void handleAdvanceShipment(s)}
                              className="rounded-full bg-primary text-on-primary px-3 py-1 text-[12px] font-semibold cursor-pointer"
                            >
                              Avancer étape
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </section>
          ) : (
            <section className="max-w-xl mx-auto w-full rounded-xl bg-surface-container-lowest border border-outline-variant p-6 md:p-8 shadow-card">
              <h1 className="font-headline text-[24px] font-bold text-on-surface">
                Créer votre profil Transitaire PME
              </h1>
              <p className="text-[14px] text-on-surface-variant mt-1 mb-5">
                Renseignez votre agence pour apparaître sur le comparateur après validation KYC.
              </p>
              <form onSubmit={(e) => void handleCreateProfile(e)} className="flex flex-col gap-3">
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Nom de l'entreprise"
                  className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-3 text-[14px]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ville"
                    className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-3 text-[14px]"
                  />
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-3 text-[14px]"
                  >
                    <option value="MR">Mauritanie (MR)</option>
                    <option value="SN">Sénégal (SN)</option>
                    <option value="CI">Côte d&apos;Ivoire (CI)</option>
                    <option value="ML">Mali (ML)</option>
                  </select>
                </div>
                <input
                  type="text"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="WhatsApp Business (+222...)"
                  className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-3 text-[14px]"
                />
                <select
                  value={plan}
                  onChange={(e) => setPlan(e.target.value as 'BASIC' | 'PRO' | 'PREMIUM')}
                  className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-3 text-[14px]"
                >
                  <option value="BASIC">Basique — 500 MRU / mois</option>
                  <option value="PRO">Pro — 9 500 MRU / mois</option>
                  <option value="PREMIUM">Premium — 10 500 MRU / mois</option>
                </select>
                <button
                  type="submit"
                  className="mt-2 rounded-full bg-snap-yellow text-on-snap-yellow py-3.5 font-label text-[14px] font-semibold cursor-pointer"
                >
                  Soumettre pour validation KYC
                </button>
              </form>
            </section>
          )
        ) : null}

        {/* MVP Plans Overview (always visible) */}
        <section className="text-center flex flex-col items-center gap-3 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container text-on-secondary-container px-4 py-1.5 font-label text-[12px] font-semibold">
            <span className="material-symbols-outlined text-[15px] text-secondary" aria-hidden="true">
              verified
            </span>
            <span>Offres Transitaires PME · Nouakchott &amp; Dakar</span>
          </span>
          <h2 className="font-display text-[28px] md:text-[36px] font-bold leading-tight text-on-surface">
            Plans mensuels TranziLink MVP
          </h2>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {MVP_PLANS.map((p) => {
            const isPremium = p.code === 'PREMIUM';
            const isPro = p.code === 'PRO';
            return (
              <article
                key={p.code}
                className={`rounded-xl p-6 md:p-7 flex flex-col justify-between gap-6 border ${
                  isPremium
                    ? 'bg-primary text-on-primary border-primary shadow-pill'
                    : 'bg-surface-container-lowest text-on-surface border-outline-variant shadow-card'
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-headline text-[22px] font-bold">{p.name}</h3>
                    <span
                      className={`rounded-full px-3 py-1 font-label text-[12px] font-semibold ${
                        isPremium
                          ? 'bg-snap-yellow text-on-snap-yellow'
                          : isPro
                            ? 'bg-secondary-container text-on-secondary-container'
                            : 'bg-surface-container-low text-on-surface-variant'
                      }`}
                    >
                      {isPremium ? 'Recommandé' : isPro ? 'Populaire' : 'Débuter'}
                    </span>
                  </div>

                  <div>
                    <span
                      className={`font-mono text-[30px] font-bold tabular-nums ${
                        isPremium ? 'text-snap-yellow' : 'text-primary'
                      }`}
                    >
                      {formatMoney(p.priceMru, 'MRU')}
                    </span>
                    <span
                      className={`text-[13px] ml-1.5 ${
                        isPremium ? 'text-primary-container' : 'text-on-surface-variant'
                      }`}
                    >
                      / mois
                    </span>
                  </div>

                  <p className={`text-[14px] ${isPremium ? 'text-primary-container' : 'text-on-surface-variant'}`}>
                    {p.subtitle}
                  </p>

                  <ul className="flex flex-col gap-2.5 pt-2">
                    {p.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-[14px]">
                        <span
                          className={`material-symbols-outlined text-[18px] mt-0.5 shrink-0 ${
                            isPremium ? 'text-snap-yellow' : 'text-success'
                          }`}
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={user ? '/pro' : `/inscription?role=forwarder`}
                  className={`inline-flex items-center justify-center rounded-full px-6 py-3 font-label text-[14px] font-semibold transition-colors ${
                    isPremium
                      ? 'bg-snap-yellow text-on-snap-yellow hover:bg-snap-soft'
                      : 'bg-primary text-on-primary hover:bg-on-surface-variant'
                  }`}
                >
                  Choisir {p.name}
                </Link>
              </article>
            );
          })}
        </section>

        {/* Payment Methods MVP */}
        <section className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 shadow-card grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-lg bg-surface-container-low border border-outline-variant p-5 flex flex-col gap-2">
            <h3 className="font-headline text-[18px] font-semibold text-on-surface">
              Mauritanie (MRU) — Carte bancaire
            </h3>
            <p className="text-[14px] text-on-surface-variant">
              Paiement par <strong>carte bancaire</strong> uniquement pour le lancement MVP (Visa,
              Mastercard, GIMTEL).
            </p>
          </div>
          <div className="rounded-lg bg-surface-container-low border border-outline-variant p-5 flex flex-col gap-2">
            <h3 className="font-headline text-[18px] font-semibold text-on-surface">
              Afrique Franc CFA (XOF) — Moneriz.com
            </h3>
            <p className="text-[14px] text-on-surface-variant">
              Encaissement via <strong>Moneriz.com</strong> (Mobile Money &amp; carte bancaire en
              FCFA, API + webhooks signés — prêt dès réception de vos clés API).
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
