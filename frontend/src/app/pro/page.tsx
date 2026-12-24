import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MVP_PLANS, formatMoney } from '@/lib/tranzilink';

export default function ProPlansPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12 flex flex-col gap-10">
        <section className="text-center flex flex-col items-center gap-3 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container text-on-secondary-container px-4 py-1.5 font-label text-[12px] font-semibold">
            <span className="material-symbols-outlined text-[15px] text-secondary" aria-hidden="true">
              verified
            </span>
            <span>Offres Transitaires PME · Nouakchott &amp; Dakar</span>
          </span>
          <h1 className="font-display text-[28px] md:text-[40px] font-bold leading-tight text-on-surface">
            Passez à TranziLink Pro et captez plus de cargaisons
          </h1>
          <p className="font-body text-[15px] text-on-surface-variant">
            Choisissez votre formule mensuelle MVP et rendez vos tarifs visibles devant des centaines
            d&apos;e-commerçants ouest-africains.
          </p>
        </section>

        {/* 3 MVP Plans: 500 / 9 500 / 10 500 MRU */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {MVP_PLANS.map((plan) => {
            const isPremium = plan.code === 'PREMIUM';
            const isPro = plan.code === 'PRO';
            return (
              <article
                key={plan.code}
                className={`rounded-xl p-6 md:p-7 flex flex-col justify-between gap-6 border ${
                  isPremium
                    ? 'bg-primary text-on-primary border-primary shadow-pill'
                    : 'bg-surface-container-lowest text-on-surface border-outline-variant shadow-card'
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-headline text-[22px] font-bold">{plan.name}</h2>
                    {isPremium ? (
                      <span className="rounded-full bg-snap-yellow text-on-snap-yellow px-3 py-1 font-label text-[12px] font-semibold">
                        Recommandé
                      </span>
                    ) : isPro ? (
                      <span className="rounded-full bg-secondary-container text-on-secondary-container px-3 py-1 font-label text-[12px] font-semibold">
                        Populaire
                      </span>
                    ) : (
                      <span className="rounded-full bg-surface-container-low text-on-surface-variant px-3 py-1 font-label text-[12px] font-semibold">
                        Débuter
                      </span>
                    )}
                  </div>

                  <div>
                    <span
                      className={`font-mono text-[32px] font-bold tabular-nums ${
                        isPremium ? 'text-snap-yellow' : 'text-primary'
                      }`}
                    >
                      {formatMoney(plan.priceMru, 'MRU')}
                    </span>
                    <span
                      className={`text-[13px] ml-1.5 ${
                        isPremium ? 'text-primary-container' : 'text-on-surface-variant'
                      }`}
                    >
                      / mois
                    </span>
                  </div>

                  <p
                    className={`text-[14px] ${
                      isPremium ? 'text-primary-container' : 'text-on-surface-variant'
                    }`}
                  >
                    {plan.subtitle}
                  </p>

                  <ul className="flex flex-col gap-2.5 pt-2">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-[14px]">
                        <span
                          className={`material-symbols-outlined text-[18px] mt-0.5 shrink-0 ${
                            isPremium ? 'text-snap-yellow' : 'text-success'
                          }`}
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/transitaires"
                  className={`inline-flex items-center justify-center rounded-full px-6 py-3 font-label text-[14px] font-semibold transition-colors ${
                    isPremium
                      ? 'bg-snap-yellow text-on-snap-yellow hover:bg-snap-soft'
                      : 'bg-primary text-on-primary hover:bg-on-surface-variant'
                  }`}
                >
                  Choisir {plan.name}
                </Link>
              </article>
            );
          })}
        </section>

        {/* Payment Methods configured for MVP */}
        <section className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 md:p-8 shadow-card grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-lg bg-surface-container-low border border-outline-variant p-5 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary" aria-hidden="true">
                credit_card
              </span>
              <h3 className="font-headline text-[18px] font-semibold text-on-surface">
                Mauritanie (MRU)
              </h3>
            </div>
            <p className="text-[14px] text-on-surface-variant">
              Paiement par <strong>carte bancaire</strong> uniquement pour le lancement MVP (Visa,
              Mastercard, GIMTEL).
            </p>
          </div>

          <div className="rounded-lg bg-surface-container-low border border-outline-variant p-5 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-amazon-orange" aria-hidden="true">
                payments
              </span>
              <h3 className="font-headline text-[18px] font-semibold text-on-surface">
                Afrique Franc CFA (XOF)
              </h3>
            </div>
            <p className="text-[14px] text-on-surface-variant">
              Encaissement via <strong>Moneriz.com</strong> (Mobile Money &amp; carte bancaire en
              FCFA, API + webhooks signés — intégration prête à brancher dès réception de vos clés
              API).
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
