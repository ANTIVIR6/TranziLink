'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

interface AdminForwarder {
  id: string;
  companyName: string;
  city: string;
  country: string;
  plan: string;
  status: string;
  registryNumber: string | null;
  user: { email: string; name: string | null };
  _count: { routes: number; quoteRequests: number };
}

interface AdminData {
  kpis: {
    usersCount: number;
    verifiedCount: number;
    pendingCount: number;
    activeSubsCount: number;
  };
  forwarders: AdminForwarder[];
}

export default function AdminPage() {
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState<AdminData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'APPROVED'>('ALL');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  function loadAdmin() {
    setError(null);
    api<AdminData>('/api/admin/forwarders')
      .then((res) => {
        setData(res);
        if (!selectedId && res.forwarders[0]) {
          setSelectedId(res.forwarders[0].id);
        }
      })
      .catch((err) => {
        if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
          setError('Accès réservé à l’équipe administrateur TranziLink.');
        } else {
          setError('Impossible de charger le tableau de bord admin.');
        }
      });
  }

  useEffect(() => {
    if (user) loadAdmin();
  }, [user]);

  async function moderate(id: string, status: 'APPROVED' | 'REJECTED' | 'SUSPENDED') {
    await api('/api/admin/forwarders', {
      method: 'PATCH',
      body: JSON.stringify({ forwarderId: id, status }),
    });
    loadAdmin();
  }

  if (authLoading) {
    return <div className="min-h-screen bg-surface" />;
  }

  if (!user || error) {
    return (
      <div className="min-h-screen flex flex-col bg-surface">
        <Navbar />
        <main className="flex-1 max-w-xl mx-auto px-4 py-16 text-center flex flex-col items-center gap-4">
          <span className="w-14 h-14 rounded-full bg-primary text-snap-yellow flex items-center justify-center">
            <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
              admin_panel_settings
            </span>
          </span>
          <h1 className="font-headline text-[24px] font-bold text-on-surface">
            Administration TranziLink
          </h1>
          <p className="text-[14px] text-on-surface-variant">
            {error ??
              'Connectez-vous avec un compte ADMIN / SUPERADMIN (via pnpm db:make-superadmin <email>).'}
          </p>
          <Link
            href="/connexion"
            className="rounded-full bg-snap-yellow text-on-snap-yellow px-7 py-3 font-label text-[14px] font-semibold"
          >
            Se connecter
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const visible = (data?.forwarders ?? []).filter((f) =>
    filter === 'ALL' ? true : f.status === filter,
  );
  const selected = (data?.forwarders ?? []).find((f) => f.id === selectedId) ?? visible[0] ?? null;

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10 flex flex-col gap-8">
        <div>
          <h1 className="font-headline text-[26px] md:text-[32px] font-bold text-on-surface">
            Gestion des utilisateurs &amp; validations KYC
          </h1>
          <p className="text-[14px] text-on-surface-variant mt-1">
            Supervisez les e-commerçants, validez les agréments transitaires et suivez les
            abonnements Pro.
          </p>
        </div>

        {/* Admin KPIs matching Stitch */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <article className="rounded-xl bg-surface-container-lowest border border-outline-variant p-5 shadow-card">
            <span className="text-[12px] font-semibold text-on-surface-variant">
              Total utilisateurs
            </span>
            <p className="font-mono text-[28px] font-bold text-primary tabular-nums mt-1">
              {data?.kpis.usersCount ?? 0}
            </p>
          </article>
          <article className="rounded-xl bg-surface-container-lowest border border-outline-variant p-5 shadow-card">
            <span className="text-[12px] font-semibold text-on-surface-variant">
              Transitaires vérifiés
            </span>
            <p className="font-mono text-[28px] font-bold text-primary tabular-nums mt-1">
              {data?.kpis.verifiedCount ?? 0}
            </p>
          </article>
          <article className="rounded-xl bg-surface-container-lowest border border-outline-variant p-5 shadow-card">
            <span className="text-[12px] font-semibold text-on-surface-variant">
              Dossiers KYC en attente
            </span>
            <p className="font-mono text-[28px] font-bold text-secondary tabular-nums mt-1">
              {data?.kpis.pendingCount ?? 0}
            </p>
          </article>
          <article className="rounded-xl bg-surface-container-lowest border border-outline-variant p-5 shadow-card">
            <span className="text-[12px] font-semibold text-on-surface-variant">
              Abonnements actifs
            </span>
            <p className="font-mono text-[28px] font-bold text-primary tabular-nums mt-1">
              {data?.kpis.activeSubsCount ?? 0}
            </p>
          </article>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <section className="lg:col-span-2 rounded-xl bg-surface-container-lowest border border-outline-variant p-5 shadow-card flex flex-col gap-4">
            <div className="inline-flex flex-wrap rounded-full bg-surface-container-low p-1 gap-1 self-start">
              {(['ALL', 'PENDING', 'APPROVED'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-full px-4 py-1.5 font-label text-[12px] font-semibold cursor-pointer ${
                    filter === tab
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {tab === 'ALL'
                    ? 'Tous'
                    : tab === 'PENDING'
                      ? 'À vérifier KYC'
                      : 'Vérifiés'}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant text-[12px] text-on-surface-variant">
                    <th className="py-2 pr-3">Agence</th>
                    <th className="py-2 px-3">Ville</th>
                    <th className="py-2 px-3">Plan</th>
                    <th className="py-2 px-3">Statut</th>
                    <th className="py-2 pl-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant text-[14px]">
                  {visible.map((f) => (
                    <tr key={f.id}>
                      <td className="py-3 pr-3 font-semibold text-on-surface">{f.companyName}</td>
                      <td className="py-3 px-3 text-on-surface-variant">{f.city}</td>
                      <td className="py-3 px-3 font-mono text-[12px]">{f.plan}</td>
                      <td className="py-3 px-3">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${
                            f.status === 'APPROVED'
                              ? 'bg-success-container text-on-success-container'
                              : f.status === 'PENDING'
                                ? 'bg-warning-container text-on-warning-container'
                                : 'bg-error-container text-on-error-container'
                          }`}
                        >
                          {f.status}
                        </span>
                      </td>
                      <td className="py-3 pl-3 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedId(f.id)}
                          className="rounded-full bg-surface-container-low text-primary px-3 py-1 text-[12px] font-semibold cursor-pointer"
                        >
                          Gérer
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* KYC Side Panel matching Stitch */}
          <aside className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 shadow-card flex flex-col gap-4">
            <h2 className="font-headline text-[18px] font-semibold text-on-surface">
              Vérification KYC
            </h2>
            {selected ? (
              <>
                <div className="rounded-lg bg-surface-container-low p-4 flex flex-col gap-1">
                  <span className="font-headline text-[16px] font-semibold text-on-surface">
                    {selected.companyName}
                  </span>
                  <span className="text-[13px] text-on-surface-variant">
                    {selected.city}, {selected.country} · {selected.user.email}
                  </span>
                  <span className="font-mono text-[12px] text-primary mt-1">
                    RC/NINEA : {selected.registryNumber ?? 'Non renseigné'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => void moderate(selected.id, 'REJECTED')}
                    className="rounded-full bg-error-container text-on-error-container py-2.5 font-label text-[13px] font-semibold cursor-pointer"
                  >
                    Refuser
                  </button>
                  <button
                    type="button"
                    onClick={() => void moderate(selected.id, 'APPROVED')}
                    className="rounded-full bg-snap-yellow text-on-snap-yellow py-2.5 font-label text-[13px] font-semibold hover:bg-snap-soft cursor-pointer"
                  >
                    Approuver KYC
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => void moderate(selected.id, 'SUSPENDED')}
                  className="rounded-full border border-outline-variant py-2 font-label text-[12px] font-semibold text-on-surface-variant cursor-pointer"
                >
                  Suspendre le compte
                </button>
              </>
            ) : (
              <p className="text-[14px] text-on-surface-variant">Sélectionnez un dossier.</p>
            )}
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
