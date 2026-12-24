'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const NAV_LINKS = [
  { href: '/#corridors', label: 'Corridors', match: null },
  { href: '/transitaires', label: 'Comparateur', match: '/transitaires' },
  { href: '/suivi', label: 'Suivi colis', match: '/suivi' },
  { href: '/#confiance', label: 'Fiabilité', match: null },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full max-w-7xl mx-auto px-4 md:px-6 pt-4 md:pt-6 relative z-30">
      <nav
        aria-label="Navigation principale"
        className="rounded-full bg-primary text-on-primary px-4 md:px-6 py-2.5 md:py-3 flex items-center justify-between gap-3 shadow-pill"
      >
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-snap-yellow text-on-snap-yellow">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              directions_boat
            </span>
          </span>
          <span className="font-headline text-[18px] font-semibold leading-6 text-on-primary tracking-tight">
            TranziLink
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const active = link.match ? pathname.startsWith(link.match) : false;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-label text-[14px] font-semibold transition-colors duration-150 ${
                  active ? 'text-snap-yellow' : 'text-on-primary hover:text-snap-yellow'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/transitaires"
            className="hidden sm:inline-flex items-center justify-center rounded-full border border-outline px-4 py-2 font-label text-[14px] font-semibold text-on-primary hover:bg-on-surface-variant transition-colors duration-150"
          >
            Voir les offres
          </Link>
          <Link
            href="/pro"
            className="inline-flex items-center justify-center rounded-full bg-snap-yellow text-on-snap-yellow px-4 md:px-5 py-2 font-label text-[13px] md:text-[14px] font-semibold hover:bg-snap-soft transition-colors duration-150"
          >
            Publier un tarif
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline text-on-primary"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div className="md:hidden mt-2 rounded-xl bg-primary text-on-primary p-4 shadow-pill flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-4 py-3 font-label text-[14px] font-semibold text-on-primary hover:bg-on-surface-variant transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  );
}
