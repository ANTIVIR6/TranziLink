import Link from 'next/link';

export function LandingHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-md"
        >
          <div className="h-10 w-10 overflow-hidden rounded-lg bg-brand-orange shadow-sm flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-xl">directions_boat</span>
          </div>
          <span className="font-display text-[22px] font-bold tracking-tight">
            <span className="text-brand-navy">Tranzi</span>
            <span className="text-light-primary">Link</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          <Link
            href="/transitaires"
            className="font-label text-sm font-semibold text-light-on-surface hover:text-light-primary transition-colors"
          >
            Transitaires
          </Link>
          <Link
            href="/gp"
            className="font-label text-sm font-semibold text-light-on-surface hover:text-light-primary transition-colors"
          >
            Groupage GP
          </Link>
          <Link
            href="#comment-ca-marche"
            className="font-label text-sm font-semibold text-light-on-surface-variant hover:text-light-on-surface transition-colors"
          >
            Comment ça marche
          </Link>
          <Link
            href="/pro"
            className="font-label text-sm font-semibold text-light-on-surface-variant hover:text-light-on-surface transition-colors"
          >
            Espace Pro
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:flex items-center gap-1 rounded-full border border-light-outline-variant bg-light-surface-container-low px-3 py-1.5">
            <span className="material-symbols-outlined text-sm text-light-on-surface-variant">
              language
            </span>
            <span className="font-label text-[12px] font-semibold text-light-on-surface">
              FR • EN • AR
            </span>
          </div>
          <Link
            href="/connexion"
            className="rounded-md border border-light-outline-variant bg-light-surface px-3.5 py-2 font-label text-sm font-semibold text-light-on-surface hover:bg-light-surface-container-low transition-colors"
          >
            Connexion
          </Link>
          <Link
            href="/inscription"
            className="inline-flex items-center justify-center rounded-md bg-light-primary px-4 py-2 text-white font-semibold shadow-sm hover:bg-brand-orange-dark transition-colors"
          >
            Inscription gratuite
          </Link>
        </div>
      </div>
    </header>
  );
}
