'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';

export default function ConnexionPage() {
  const router = useRouter();
  const { refresh } = useAuth();
  const [role, setRole] = useState<'merchant' | 'forwarder'>('merchant');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await api('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim(), password }),
      });
      await refresh();
      router.push(role === 'forwarder' ? '/pro' : '/transitaires');
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.code === 'EMAIL_NOT_VERIFIED') {
          setError('Votre e-mail n’est pas encore vérifié. Finalisez votre inscription.');
        } else if (err.code === 'LOCKED_OUT') {
          setError('Compte temporairement verrouillé. Réessayez dans quelques minutes.');
        } else {
          setError('E-mail ou mot de passe incorrect.');
        }
      } else {
        setError('Impossible de se connecter pour le moment.');
      }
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
              TranziLink
            </h1>
            <p className="font-label text-[12px] font-semibold text-on-surface-variant">
              Fret &amp; Douane Afrique de l&apos;Ouest
            </p>
          </div>
        </Link>

        {/* Profile Switcher matching Stitch */}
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

        {error ? (
          <div className="rounded-lg bg-error-container text-on-error-container px-4 py-3 text-[13px] font-semibold">
            {error}
          </div>
        ) : null}

        <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[14px] font-semibold text-on-surface">
              Adresse e-mail
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nom@entreprise.mr"
              className="rounded-md bg-surface-container-low border border-outline-variant px-3.5 py-3 font-body text-[14px] text-on-surface focus:border-primary focus-visible:ring-2 focus-visible:ring-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-[14px] font-semibold text-on-surface">
              Mot de passe
            </span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••"
              className="rounded-md bg-surface-container-low border border-outline-variant px-3.5 py-3 font-body text-[14px] text-on-surface focus:border-primary focus-visible:ring-2 focus-visible:ring-primary focus:outline-none"
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-snap-yellow text-on-snap-yellow py-3.5 font-label text-[14px] font-semibold hover:bg-snap-soft transition-colors cursor-pointer disabled:opacity-60"
          >
            {submitting ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>

        <p className="font-body text-[14px] text-on-surface-variant text-center">
          Pas encore de compte ?{' '}
          <Link
            href={`/inscription?role=${role}`}
            className="font-label text-[14px] font-semibold text-primary underline"
          >
            Créer un profil
          </Link>
        </p>
      </section>
    </main>
  );
}
