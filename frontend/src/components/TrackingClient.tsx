'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  MODE_LABELS,
  SHIPMENT_STATUS_LABELS,
  SHIPMENT_STATUS_STEPS,
} from '@/lib/tranzilink';

interface ShipmentData {
  id: string;
  trackingCode: string;
  originCity: string;
  destinationCity: string;
  mode: string;
  cargoSummary: string;
  currentStatus: string;
  estimatedArrival: string | null;
  forwarder: {
    slug: string;
    companyName: string;
    phone: string | null;
    whatsapp: string | null;
  };
  events: Array<{
    id: string;
    status: string;
    location: string;
    note: string;
    occurredAt: string;
  }>;
}

export function TrackingClient() {
  const sp = useSearchParams();
  const initialCode = sp.get('code') ?? 'TZL-2026-0042';
  const [inputCode, setInputCode] = useState(initialCode);
  const [shipment, setShipment] = useState<ShipmentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function lookup(codeToFetch: string) {
    const clean = codeToFetch.trim().toUpperCase();
    if (!clean) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/shipments/${encodeURIComponent(clean)}`);
      const json = (await res.json()) as { shipment?: ShipmentData; error?: string };
      if (!res.ok || !json.shipment) {
        setShipment(null);
        setError(json.error ?? 'Code introuvable.');
      } else {
        setShipment(json.shipment);
      }
    } catch {
      setShipment(null);
      setError('Erreur réseau lors de la recherche.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void lookup(initialCode);
  }, [initialCode]);

  const currentStepIdx = shipment
    ? Math.max(
        0,
        SHIPMENT_STATUS_STEPS.findIndex((s) => s.key === shipment.currentStatus),
      )
    : 0;

  return (
    <main className="flex-1 w-full max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-10 flex flex-col gap-6">
      <div className="text-center md:text-left">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container text-on-secondary-container px-3 py-1 font-label text-[12px] font-semibold">
          Version simple V1
        </span>
        <h1 className="font-headline text-[26px] md:text-[32px] font-bold text-on-surface mt-2">
          Suivi de votre expédition
        </h1>
        <p className="font-body text-[14px] text-on-surface-variant mt-1">
          Saisissez votre code de suivi TranziLink (exemples de démo :{' '}
          <button
            type="button"
            onClick={() => {
              setInputCode('TZL-2026-0042');
              void lookup('TZL-2026-0042');
            }}
            className="font-mono font-semibold text-primary underline cursor-pointer"
          >
            TZL-2026-0042
          </button>{' '}
          ou{' '}
          <button
            type="button"
            onClick={() => {
              setInputCode('TZL-2026-0089');
              void lookup('TZL-2026-0089');
            }}
            className="font-mono font-semibold text-primary underline cursor-pointer"
          >
            TZL-2026-0089
          </button>
          ).
        </p>
      </div>

      {/* Search Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void lookup(inputCode);
        }}
        className="rounded-xl bg-surface-container-lowest border border-outline-variant p-4 shadow-card flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          value={inputCode}
          onChange={(e) => setInputCode(e.target.value)}
          placeholder="Ex : TZL-2026-0042"
          aria-label="Code de suivi"
          className="flex-1 rounded-full bg-surface-container-low border border-outline-variant px-5 py-3 font-mono text-[14px] text-on-surface focus:border-primary focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-snap-yellow text-on-snap-yellow px-7 py-3 font-label text-[14px] font-semibold hover:bg-snap-soft transition-colors cursor-pointer disabled:opacity-60"
        >
          {loading ? 'Recherche…' : 'Suivre le colis'}
        </button>
      </form>

      {error ? (
        <div className="rounded-xl bg-error-container text-on-error-container p-5 text-[14px]">
          {error}
        </div>
      ) : null}

      {shipment ? (
        <section className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 md:p-8 shadow-card flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-outline-variant">
            <div>
              <span className="font-mono text-[13px] font-semibold text-on-surface-variant">
                {shipment.trackingCode}
              </span>
              <h2 className="font-headline text-[22px] font-bold text-on-surface mt-0.5">
                {shipment.originCity} → {shipment.destinationCity}
              </h2>
              <p className="font-body text-[14px] text-on-surface-variant mt-1">
                {shipment.cargoSummary} · {MODE_LABELS[shipment.mode] ?? shipment.mode}
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5">
              <span className="rounded-full bg-amazon-orange text-on-amazon-orange px-3.5 py-1 font-label text-[12px] font-semibold">
                {SHIPMENT_STATUS_LABELS[shipment.currentStatus] ?? shipment.currentStatus}
              </span>
              <Link
                href={`/transitaires/${shipment.forwarder.slug}`}
                className="text-[13px] font-semibold text-primary hover:underline"
              >
                {shipment.forwarder.companyName}
              </Link>
            </div>
          </div>

          {/* Stepper Progress Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {SHIPMENT_STATUS_STEPS.map((step, idx) => {
              const reached = idx <= currentStepIdx;
              const isCurrent = idx === currentStepIdx;
              return (
                <div
                  key={step.key}
                  className={`rounded-lg p-3 border text-center flex flex-col items-center gap-1.5 ${
                    isCurrent
                      ? 'bg-snap-soft border-amazon-orange text-primary'
                      : reached
                        ? 'bg-success-container border-success/30 text-on-success-container'
                        : 'bg-surface-container-low border-outline-variant text-on-surface-variant'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {step.icon}
                  </span>
                  <span className="font-label text-[12px] font-semibold">{step.label}</span>
                </div>
              );
            })}
          </div>

          {/* Timeline Events */}
          <div className="flex flex-col gap-3 pt-2">
            <h3 className="font-headline text-[16px] font-semibold text-on-surface">
              Historique des étapes (mises à jour par le transitaire)
            </h3>
            <ol className="flex flex-col gap-3">
              {shipment.events.map((ev, idx) => (
                <li
                  key={ev.id}
                  className="rounded-lg bg-surface-container-low border border-outline-variant p-4 flex items-start gap-3"
                >
                  <span
                    className={`mt-1 w-3 h-3 rounded-full shrink-0 ${
                      idx === 0 ? 'bg-amazon-orange' : 'bg-primary'
                    }`}
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-title text-[14px] font-semibold text-on-surface">
                        {SHIPMENT_STATUS_LABELS[ev.status] ?? ev.status} · {ev.location}
                      </span>
                      <span className="font-mono text-[12px] text-on-surface-variant">
                        {new Date(ev.occurredAt).toLocaleDateString('fr-FR', {
                          day: '2-digit',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                    <p className="font-body text-[14px] text-on-surface-variant mt-1">{ev.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}
    </main>
  );
}
