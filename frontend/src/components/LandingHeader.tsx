'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export function LandingHeader() {
  const { user } = useAuth();

  return (
    <header className="w-full max-w-7xl mx-auto px-4 md:px-6 pt-4 md:pt-6 relative z-20">
      <nav
        aria-label="Navigation principale"
        className="rounded-full bg-primary text-on-primary px-4 md:px-6 py-2.5 md:py-3 flex items-center justify-between gap-3 shadow-md"
      >
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full bg-snap-yellow text-on-snap-yellow">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              directions_boat
            </span>
          </span>
          <span className="font-headline text-[16px] md:text-[18px] font-semibold text-on-primary tracking-tight">
            TranziLink
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a
            href="#comparateur"
            className="font-label text-[14px] font-semibold text-on-primary hover:text-snap-yellow transition-colors duration-150"
          >
            Comparateur
          </a>
          <a
            href="#corridors"
            className="font-label text-[14px] font-semibold text-on-primary hover:text-snap-yellow transition-colors duration-150"
          >
            Corridors
          </a>
          <a
            href="#confiance"
            className="font-label text-[14px] font-semibold text-on-primary hover:text-snap-yellow transition-colors duration-150"
          >
            Fiabilité
          </a>
          <Link
            href="/transitaires"
            className="font-label text-[14px] font-semibold text-on-primary hover:text-snap-yellow transition-colors duration-150"
          >
            Transitaires
          </Link>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={user ? '/messages' : '/connexion'}
            className="inline-flex items-center justify-center rounded-full border border-outline px-3 md:px-4 py-1.5 md:py-2 font-label text-[12px] md:text-[14px] font-semibold text-on-primary hover:bg-on-surface-variant transition-colors duration-150"
          >
            {user ? 'Mon espace' : 'Connexion'}
          </Link>
          <Link
            href="/pro"
            className="inline-flex items-center justify-center rounded-full bg-snap-yellow text-on-snap-yellow px-3.5 md:px-6 py-1.5 md:py-2 font-label text-[12px] md:text-[14px] font-semibold hover:bg-snap-soft transition-colors duration-150"
          >
            <span className="md:hidden">Publier</span>
            <span className="hidden md:inline">Publier un tarif</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
