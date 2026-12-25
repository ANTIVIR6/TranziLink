'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';

function SignupForm() {
  const router = useRouter();
  const sp = useSearchParams();
  const { refresh } = useAuth();

  const initialRole = sp.get('role') === 'forwarder' ? 'forwarder' : 'merchant';
  const [role, setRole] = useState<'merchant' | 'forwarder'>(initialRole);
  const [step, setStep] = useState<'signup' | 'verify'>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await api('/api/auth/signup', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim(), password }),
      });
      setStep('verify');
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.code === 'PASSWORD_TOO_SHORT') {
          setError('Le mot de passe doit contenir au moins 10 caractères.');
        } else if (err.code === 'PASSWORD_BANNED') {
          setError('Ce mot de passe est trop courant. Choisissez-en un plus solide.');
        } else {
          setError(err.message || 'Impossible de créer le compte.');
        }
      } else {
        setError('Erreur réseau lors de l’inscription.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleVerify(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await api('/api/auth/verify-email', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim(), code: code.trim().toUpperCase() }),
      });
      await refresh();
      router.push(`/onboarding?role=${role}`);
    } catch {
      setError('Code invalide ou expiré. Vérifiez votre boîte e-mail.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-surface flex items-center justify-center p-4 md:p-6">
      <section className="w-full max-w-md rounded-xl bg-surface-container-lowest border border-outline-variant p-6 md:p-8 shadow-float flex flex-col gap-6">
        <Link href="/" className="flex items-center gap-2.5 self-start">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-snap-yellow text-on-snap-yellow">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              directions_boat
            </span>
          </span>
          <div>
            <h1 className="font-headline text-[22px] font-bold leading-tight text-on-surface">
              {step === 'signup' ? 'Créer un compte' : 'Vérifier votre e-mail'}
            </h1>
            <p className="font-label text-[12px] font-semibold text-on-surface-variant">
              {step === 'signup'
                ? 'Gratuit pour les e-commerçants · Sans carte bancaire'
                : `Code envoyé à ${email}`}
            </p>
          </div>
        </Link>

        {step === 'signup' ? (
          <div className="grid grid-cols-2 rounded-full bg-surface-container-low p-1 gap-1">
            <button
              type="button"
              onClick={() => setRole('merchant')}
              className={`rounded-full py-2 font-label text-[12px] font-semibold transition-colors cursor-pointer ${
                role === 'merchant'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              E-commerçant
            </button>
            <button
              type="button"
              onClick={() => setRole('forwarder')}
              className={`rounded-full py-2 font-label text-[12px] font-semibold transition-colors cursor-pointer ${
                role === 'forwarder'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Transitaire PME
            </button>
          </div>
        ) : null}

        {error ? (
          <div className="rounded-lg bg-error-container text-on-error-container px-4 py-3 text-[13px] font-semibold">
            {error}
          </div>
        ) : null}

        {step === 'signup' ? (
          <form onSubmit={(e) => void handleSignup(e)} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[14px] font-semibold text-on-surface">
                Adresse e-mail
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="mariam@boutique.mr"
                className="rounded-md bg-surface-container-low border border-outline-variant px-3.5 py-3 font-body text-[14px] text-on-surface focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[14px] font-semibold text-on-surface">
                Mot de passe (10 caractères min.)
              </span>
              <input
                type="password"
                required
                minLength={10}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Choisissez un mot de passe solide"
                className="rounded-md bg-surface-container-low border border-outline-variant px-3.5 py-3 font-body text-[14px] text-on-surface focus:border-primary focus:outline-none"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-snap-yellow text-on-snap-yellow py-3.5 font-label text-[14px] font-semibold hover:bg-snap-soft transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Création…' : 'Continuer'}
            </button>
          </form>
        ) : (
          <form onSubmit={(e) => void handleVerify(e)} className="flex flex-col gap-4">
            <p className="text-[13px] text-on-surface-variant bg-surface-container-low rounded-lg p-3">
              Saisissez le code de vérification à 8 caractères reçu par e-mail (en dev, vérifiez la
              table <code>VerificationCode</code> ou <code>EmailJob</code> dans Neon).
            </p>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[14px] font-semibold text-on-surface">
                Code de vérification
              </span>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="ABCD1234"
                className="rounded-md bg-surface-container-low border border-outline-variant px-3.5 py-3 font-mono text-[16px] tracking-widest text-center text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-snap-yellow text-on-snap-yellow py-3.5 font-label text-[14px] font-semibold hover:bg-snap-soft cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Vérification…' : 'Valider et accéder'}
            </button>
          </form>
        )}

        <p className="font-body text-[14px] text-on-surface-variant text-center">
          Déjà inscrit ?{' '}
          <Link href="/connexion" className="font-label text-[14px] font-semibold text-primary underline">
            Se connecter
          </Link>
        </p>
      </section>
    </main>
  );
}

export default function InscriptionPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-surface" />}>
      <SignupForm />
    </Suspense>
  );
}
