'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { formatMoney } from '@/lib/tranzilink';

interface ForwarderOption {
  id: string;
  slug: string;
  companyName: string;
  responseTimeMinutes: number;
  lowestRoute: {
    id: string;
    originCity: string;
    destinationCity: string;
    mode: string;
    priceAmount: number;
    priceUnit: string;
    currency: string;
  } | null;
}

function QuoteFormInner() {
  const router = useRouter();
  const sp = useSearchParams();
  const { user, loading: authLoading } = useAuth();

  const [forwarders, setForwarders] = useState<ForwarderOption[]>([]);
  const [forwarderId, setForwarderId] = useState(sp.get('forwarder') ?? '');
  const [originCity, setOriginCity] = useState('Dakar');
  const [destinationCity, setDestinationCity] = useState('Nouakchott');
  const [mode, setMode] = useState<'MARITIME_LCL' | 'MARITIME_FCL' | 'ROAD' | 'AIR'>('MARITIME_LCL');
  const [cargoType, setCargoType] = useState('Pièces détachées & accessoires e-commerce');
  const [volumeCbm, setVolumeCbm] = useState('2.4');
  const [weightKg, setWeightKg] = useState('420');
  const [includeDelivery, setIncludeDelivery] = useState(true);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/forwarders')
      .then((r) => r.json())
      .then((json: { forwarders?: ForwarderOption[] }) => {
        const list = json.forwarders ?? [];
        setForwarders(list);
        if (!forwarderId && list[0]) {
          setForwarderId(list[0].id);
        }
      })
      .catch(() => {});
  }, [forwarderId]);

  const selected = forwarders.find((f) => f.id === forwarderId) ?? forwarders[0] ?? null;
  const baseUnitPrice = selected?.lowestRoute?.priceAmount ?? 19200;
  const volNum = Math.max(0.1, Number.parseFloat(volumeCbm) || 1);
  const freightEstimate =
    mode === 'AIR' ? Math.round((Number.parseInt(weightKg, 10) || 10) * 320) : Math.round(volNum * baseUnitPrice);
  const deliveryFee = includeDelivery ? 2500 : 0;
  const totalEstimate = freightEstimate + deliveryFee;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!user) {
      router.push('/connexion');
      return;
    }
    if (!selected) return;

    setSubmitting(true);
    setError(null);
    try {
      const res = await api<{ conversationId: string }>('/api/quotes', {
        method: 'POST',
        body: JSON.stringify({
          forwarderId: selected.id,
          originCity,
          destinationCity,
          mode,
          cargoType,
          volumeCbm: Number.parseFloat(volumeCbm) || undefined,
          weightKg: Number.parseInt(weightKg, 10) || undefined,
          notes: notes.trim() || undefined,
        }),
      });
      router.push(`/messages?conv=${res.conversationId}`);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        router.push('/connexion');
      } else {
        setError('Impossible d’envoyer la demande de devis.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
      <section className="lg:col-span-7 rounded-xl bg-surface-container-lowest border border-outline-variant p-6 md:p-8 shadow-card flex flex-col gap-6">
        <div>
          <span className="inline-flex items-center rounded-full bg-snap-soft text-on-snap-soft px-3 py-1 font-label text-[12px] font-semibold">
            Demande de devis transparente
          </span>
          <h1 className="font-headline text-[26px] md:text-[32px] font-bold text-on-surface mt-2">
            Détails de votre cargaison
          </h1>
          <p className="font-body text-[14px] text-on-surface-variant mt-1">
            Envoyez une demande structurée sans reformuler dix fois sur WhatsApp.
          </p>
        </div>

        {error ? (
          <div className="rounded-lg bg-error-container text-on-error-container px-4 py-3 text-[13px] font-semibold">
            {error}
          </div>
        ) : null}

        <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[14px] font-semibold text-on-surface">
              Transitaire sélectionné
            </span>
            <select
              value={forwarderId}
              onChange={(e) => setForwarderId(e.target.value)}
              className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-3 font-body text-[14px] text-on-surface focus:border-primary focus:outline-none"
            >
              {forwarders.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.companyName}
                </option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[14px] font-semibold text-on-surface">Départ</span>
              <input
                type="text"
                required
                value={originCity}
                onChange={(e) => setOriginCity(e.target.value)}
                className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-3 text-[14px] text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[14px] font-semibold text-on-surface">
                Destination
              </span>
              <input
                type="text"
                required
                value={destinationCity}
                onChange={(e) => setDestinationCity(e.target.value)}
                className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-3 text-[14px] text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[14px] font-semibold text-on-surface">
              Mode d&apos;expédition
            </span>
            <select
              value={mode}
              onChange={(e) =>
                setMode(e.target.value as 'MARITIME_LCL' | 'MARITIME_FCL' | 'ROAD' | 'AIR')
              }
              className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-3 text-[14px] text-on-surface focus:border-primary focus:outline-none"
            >
              <option value="MARITIME_LCL">Groupage Maritime (LCL)</option>
              <option value="MARITIME_FCL">Conteneur 20&apos; Complet (FCL)</option>
              <option value="ROAD">Routier Corridor Rosso</option>
              <option value="AIR">Fret Aérien Express</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[14px] font-semibold text-on-surface">
              Nature de la marchandise
            </span>
            <input
              type="text"
              required
              value={cargoType}
              onChange={(e) => setCargoType(e.target.value)}
              className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-3 text-[14px] text-on-surface focus:border-primary focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[14px] font-semibold text-on-surface">
                Volume estimé (m³)
              </span>
              <input
                type="number"
                step="0.1"
                min="0.1"
                value={volumeCbm}
                onChange={(e) => setVolumeCbm(e.target.value)}
                className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-3 font-mono text-[14px] text-on-surface tabular-nums focus:border-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[14px] font-semibold text-on-surface">
                Poids total (kg)
              </span>
              <input
                type="number"
                min="1"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-3 font-mono text-[14px] text-on-surface tabular-nums focus:border-primary focus:outline-none"
              />
            </label>
          </div>

          <label className="flex items-center justify-between rounded-lg bg-surface-container-low p-4 cursor-pointer">
            <span className="flex items-center gap-2.5 text-[14px] text-on-surface">
              <input
                type="checkbox"
                checked={includeDelivery}
                onChange={(e) => setIncludeDelivery(e.target.checked)}
                className="w-4 h-4 accent-primary"
              />
              Livraison boutique Tevragh-Zeina
            </span>
            <span className="font-mono text-[13px] font-semibold text-primary tabular-nums">
              + 2 500 MRU
            </span>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[14px] font-semibold text-on-surface">
              Commentaire (optionnel)
            </span>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Précisions sur l'emballage, la date d'enlèvement…"
              className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 text-[14px] text-on-surface focus:border-primary focus:outline-none"
            />
          </label>

          <button
            type="submit"
            disabled={submitting || authLoading}
            className="mt-2 w-full rounded-full bg-snap-yellow text-on-snap-yellow py-3.5 font-label text-[14px] font-semibold hover:bg-snap-soft transition-colors cursor-pointer disabled:opacity-60"
          >
            {user
              ? submitting
                ? 'Envoi en cours…'
                : 'Envoyer la demande de devis'
              : 'Se connecter pour envoyer la demande'}
          </button>
        </form>
      </section>

      {/* Transparent Price Breakdown matching Stitch */}
      <aside className="lg:col-span-5 rounded-xl bg-surface-container-lowest border border-outline-variant p-6 md:p-8 shadow-card flex flex-col gap-6">
        <div className="pb-4 border-b border-outline-variant">
          <h2 className="font-headline text-[18px] font-semibold text-on-surface">
            {selected?.companyName ?? 'Estimation transparente'}
          </h2>
          <span className="font-label text-[12px] font-semibold text-success">
            Réponse moyenne : {selected?.responseTimeMinutes ?? 15} min
          </span>
        </div>

        <div className="flex flex-col gap-3 text-[14px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-on-surface-variant">Estimation fret ({originCity} → {destinationCity})</span>
            <span className="font-mono font-semibold text-on-surface tabular-nums">
              {formatMoney(freightEstimate, 'MRU')}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-on-surface-variant">Dédouanement &amp; B/L</span>
            <span className="font-mono font-semibold text-on-success-container">Inclus</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-on-surface-variant">Livraison boutique</span>
            <span className="font-mono font-semibold text-on-surface tabular-nums">
              {deliveryFee > 0 ? formatMoney(deliveryFee, 'MRU') : '0 MRU'}
            </span>
          </div>
        </div>

        <div className="pt-4 border-t border-outline-variant flex items-baseline justify-between gap-2">
          <span className="font-title text-[16px] font-semibold text-on-surface">
            Total estimé TTC
          </span>
          <span className="font-mono text-[26px] font-bold text-primary tabular-nums">
            {formatMoney(totalEstimate, 'MRU')}
          </span>
        </div>

        <p className="font-label text-[12px] text-on-surface-variant text-center">
          Aucun paiement requis avant confirmation écrite du transitaire.
        </p>

        <Link
          href="/transitaires"
          className="text-center font-label text-[13px] font-semibold text-primary underline"
        >
          Comparer un autre transitaire
        </Link>
      </aside>
    </main>
  );
}

export default function NouveauDevisPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <Suspense fallback={<main className="flex-1" />}>
        <QuoteFormInner />
      </Suspense>
      <Footer />
    </div>
  );
}
