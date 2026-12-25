'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';

const CORRIDORS = [
  'Dakar → Nouakchott',
  'Guangzhou → Nouakchott',
  'Dubaï → Nouakchott',
  'Casablanca → Nouakchott',
  'Istanbul → Dakar',
] as const;

function OnboardingFlow() {
  const router = useRouter();
  const sp = useSearchParams();
  const [step, setStep] = useState(1);
  const [profileType, setProfileType] = useState<'merchant' | 'forwarder'>(
    sp.get('role') === 'forwarder' ? 'forwarder' : 'merchant',
  );
  const [selectedCorridors, setSelectedCorridors] = useState<string[]>(['Dakar → Nouakchott']);

  function toggleCorridor(c: string) {
    setSelectedCorridors((prev) =>
      prev.includes(c) ? prev.filter((item) => item !== c) : [...prev, c],
    );
  }

  return (
    <main className="min-h-screen bg-surface flex items-center justify-center p-4 md:p-6">
      <section className="w-full max-w-md rounded-xl bg-surface-container-lowest border border-outline-variant p-6 md:p-8 shadow-float flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-headline text-[18px] font-bold text-primary">
            TranziLink
          </Link>
          <span className="rounded-full bg-snap-soft text-on-snap-soft px-3 py-1 font-label text-[12px] font-semibold">
            Étape {step} / 3
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className={`h-1.5 rounded-full ${n <= step ? 'bg-amazon-orange' : 'bg-surface-container'}`}
            />
          ))}
        </div>

        {step === 1 ? (
          <div className="flex flex-col gap-4">
            <span className="w-14 h-14 rounded-2xl bg-snap-yellow text-on-snap-yellow flex items-center justify-center">
              <span className="material-symbols-outlined text-[30px]" aria-hidden="true">
                directions_boat
              </span>
            </span>
            <h1 className="font-headline text-[24px] font-bold text-on-surface leading-tight">
              Bienvenue sur le fret transparent
            </h1>
            <p className="text-[14px] text-on-surface-variant">
              Comparez les transitaires vérifiés en Mauritanie et Afrique de l&apos;Ouest, sans
              appels flous ni frais cachés.
            </p>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="mt-2 w-full rounded-full bg-snap-yellow text-on-snap-yellow py-3.5 font-label text-[14px] font-semibold hover:bg-snap-soft cursor-pointer"
            >
              Commencer
            </button>
          </div>
        ) : step === 2 ? (
          <div className="flex flex-col gap-4">
            <h1 className="font-headline text-[24px] font-bold text-on-surface leading-tight">
              Quel est votre profil ?
            </h1>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setProfileType('merchant')}
                className={`rounded-xl p-4 border text-left transition-colors cursor-pointer ${
                  profileType === 'merchant'
                    ? 'bg-primary-container border-primary'
                    : 'bg-surface-container-low border-outline-variant'
                }`}
              >
                <span className="block font-headline text-[16px] font-semibold text-on-surface">
                  E-commerçant / Importateur
                </span>
                <span className="block text-[13px] text-on-surface-variant mt-0.5">
                  100 % gratuit — comparer les prix, demander des devis, suivre mes colis.
                </span>
              </button>
              <button
                type="button"
                onClick={() => setProfileType('forwarder')}
                className={`rounded-xl p-4 border text-left transition-colors cursor-pointer ${
                  profileType === 'forwarder'
                    ? 'bg-primary-container border-primary'
                    : 'bg-surface-container-low border-outline-variant'
                }`}
              >
                <span className="block font-headline text-[16px] font-semibold text-on-surface">
                  Transitaire PME
                </span>
                <span className="block text-[13px] text-on-surface-variant mt-0.5">
                  Publier vos corridors &amp; tarifs devant les e-commerçants.
                </span>
              </button>
            </div>
            <div className="flex gap-3 mt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-full border border-outline-variant px-5 py-3 font-label text-[14px] font-semibold text-primary cursor-pointer"
              >
                Retour
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 rounded-full bg-snap-yellow text-on-snap-yellow py-3 font-label text-[14px] font-semibold hover:bg-snap-soft cursor-pointer"
              >
                Continuer
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <h1 className="font-headline text-[24px] font-bold text-on-surface leading-tight">
              Vos corridors principaux
            </h1>
            <div className="flex flex-wrap gap-2">
              {CORRIDORS.map((c) => {
                const active = selectedCorridors.includes(c);
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleCorridor(c)}
                    className={`rounded-full px-4 py-2 font-label text-[13px] font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-low text-on-surface border-outline-variant'
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
            <div className="flex gap-3 mt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="rounded-full border border-outline-variant px-5 py-3 font-label text-[14px] font-semibold text-primary cursor-pointer"
              >
                Retour
              </button>
              <button
                type="button"
                onClick={() =>
                  router.push(profileType === 'forwarder' ? '/pro' : '/transitaires')
                }
                className="flex-1 rounded-full bg-snap-yellow text-on-snap-yellow py-3 font-label text-[14px] font-semibold hover:bg-snap-soft cursor-pointer"
              >
                Terminer
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-surface" />}>
      <OnboardingFlow />
    </Suspense>
  );
}
