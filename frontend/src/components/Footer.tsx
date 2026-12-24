import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-auto bg-primary text-on-primary py-8 px-4 md:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-snap-yellow text-on-snap-yellow">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              directions_boat
            </span>
          </span>
          <span className="font-headline text-[16px] font-semibold text-on-primary">
            TranziLink · Mauritanie &amp; Sénégal
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-primary-container">
          <Link href="/transitaires" className="hover:text-snap-yellow transition-colors">
            Comparateur
          </Link>
          <Link href="/suivi" className="hover:text-snap-yellow transition-colors">
            Suivi colis
          </Link>
          <Link href="/pro" className="hover:text-snap-yellow transition-colors">
            Espace transitaire
          </Link>
          <span className="text-outline-variant">
            Nouakchott · Dakar · Casablanca · Guangzhou
          </span>
        </div>
      </div>
    </footer>
  );
}
