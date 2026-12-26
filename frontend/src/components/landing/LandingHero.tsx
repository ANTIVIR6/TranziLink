import Link from 'next/link';

export function LandingHero() {
  return (
    <section className="relative overflow-hidden bg-light-surface pt-12 pb-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-light-primary-container px-4 py-1.5 text-light-on-primary-container">
            <span className="material-symbols-outlined text-sm text-light-primary">
              emoji_events
            </span>
            <span className="font-label text-xs font-semibold">
              N°1 des apps de Logistique en Afrique & Diaspora
            </span>
          </div>
          <h1 className="font-display text-[36px] md:text-[48px] font-extrabold text-light-on-surface text-balance leading-tight">
            Votre{' '}
            <span className="text-brand-orange underline decoration-4 underline-offset-4 decoration-brand-orange/30">
              Transitaire
            </span>{' '}
            et{' '}
            <span className="text-brand-orange underline decoration-4 underline-offset-4 decoration-brand-orange/30">
              GP
            </span>{' '}
            fiables.
          </h1>
          <p className="font-body text-lg text-light-on-surface-variant max-w-prose">
            « Arrête de perdre ton temps sur les réseaux qui ne te garantissent pas des transitaires
            et des GP fiables. Ici, on travaille. Sérieusement. »
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/transitaires"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-light-primary px-6 py-3.5 text-white font-semibold shadow-md hover:bg-brand-orange-dark transition-all"
            >
              <span className="material-symbols-outlined">local_shipping</span>
              <span>Trouver un transitaire</span>
            </Link>
          </div>
        </div>
        <div className="relative lg:col-span-6">
          <div className="rounded-2xl border border-light-outline-variant bg-light-surface-container-low p-3 shadow-2xl">
            <img
              src="/images/landing-hero.png"
              alt="Logistique TranziLink"
              className="w-full h-80 object-cover rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
