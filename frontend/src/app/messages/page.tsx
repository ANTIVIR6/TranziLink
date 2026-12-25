'use client';

import Link from 'next/link';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { api } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

interface ConvItem {
  id: string;
  lastMessageAt: string;
  forwarder: { id: string; slug: string; companyName: string; city: string; userId: string };
  merchant: { id: string; name: string | null; email: string };
  messages: Array<{ id: string; body: string; createdAt: string }>;
}

interface MsgItem {
  id: string;
  body: string;
  senderId: string;
  createdAt: string;
  sender: { id: string; name: string | null; email: string };
}

function MessagesInner() {
  const sp = useSearchParams();
  const { user, loading: authLoading } = useAuth();

  const [convs, setConvs] = useState<ConvItem[]>([]);
  const [activeId, setActiveId] = useState<string>(sp.get('conv') ?? '');
  const [messages, setMessages] = useState<MsgItem[]>([]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!user) return;
    api<{ conversations: ConvItem[] }>('/api/conversations')
      .then((res) => {
        setConvs(res.conversations);
        if (!activeId && res.conversations[0]) {
          setActiveId(res.conversations[0].id);
        }
      })
      .catch(() => {});
  }, [user, activeId]);

  useEffect(() => {
    if (!user || !activeId) return;
    api<{ messages: MsgItem[] }>(`/api/conversations/${activeId}/messages`)
      .then((res) => setMessages(res.messages))
      .catch(() => {});
  }, [user, activeId]);

  async function handleSend(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !activeId) return;
    setSending(true);
    try {
      const res = await api<{ message: MsgItem }>(`/api/conversations/${activeId}/messages`, {
        method: 'POST',
        body: JSON.stringify({ body: text }),
      });
      setMessages((prev) => [...prev, res.message]);
      setDraft('');
    } finally {
      setSending(false);
    }
  }

  if (authLoading) {
    return <main className="flex-1 max-w-6xl mx-auto px-4 py-12 text-on-surface-variant">Chargement…</main>;
  }

  if (!user) {
    return (
      <main className="flex-1 max-w-xl mx-auto px-4 py-16 text-center flex flex-col items-center gap-4">
        <span className="w-14 h-14 rounded-full bg-snap-yellow text-on-snap-yellow flex items-center justify-center">
          <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
            forum
          </span>
        </span>
        <h1 className="font-headline text-[24px] font-bold text-on-surface">
          Messagerie interne TranziLink
        </h1>
        <p className="text-[14px] text-on-surface-variant">
          Connectez-vous pour échanger avec vos transitaires, recevoir des devis fermes et joindre
          vos documents douaniers.
        </p>
        <Link
          href="/connexion"
          className="rounded-full bg-snap-yellow text-on-snap-yellow px-7 py-3 font-label text-[14px] font-semibold hover:bg-snap-soft"
        >
          Se connecter
        </Link>
      </main>
    );
  }

  const activeConv = convs.find((c) => c.id === activeId) ?? null;

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <aside className="lg:col-span-4 rounded-xl bg-surface-container-lowest border border-outline-variant p-4 shadow-card flex flex-col gap-2">
        <h1 className="font-headline text-[18px] font-semibold text-on-surface px-2 pt-1 pb-2">
          Conversations ({convs.length})
        </h1>
        {convs.length === 0 ? (
          <div className="p-4 text-[14px] text-on-surface-variant">
            Aucune conversation pour l’instant.{' '}
            <Link href="/devis/nouveau" className="text-primary font-semibold underline">
              Envoyer un devis
            </Link>
          </div>
        ) : (
          convs.map((c) => {
            const isSelected = c.id === activeId;
            const title =
              c.merchant.id === user.id ? c.forwarder.companyName : (c.merchant.name ?? c.merchant.email);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveId(c.id)}
                className={`w-full text-left rounded-lg p-3.5 transition-colors cursor-pointer ${
                  isSelected ? 'bg-primary-container' : 'hover:bg-surface-container-low'
                }`}
              >
                <span className="block font-title text-[15px] font-semibold text-on-surface truncate">
                  {title}
                </span>
                <span className="block text-[13px] text-on-surface-variant truncate mt-0.5">
                  {c.messages[0]?.body ?? 'Nouvelle conversation'}
                </span>
              </button>
            );
          })
        )}
      </aside>

      <section className="lg:col-span-8 rounded-xl bg-surface-container-lowest border border-outline-variant p-5 md:p-6 shadow-card flex flex-col justify-between gap-4 min-h-[420px]">
        {activeConv ? (
          <>
            <header className="flex items-center justify-between pb-4 border-b border-outline-variant">
              <div>
                <h2 className="font-headline text-[18px] font-semibold text-on-surface">
                  {activeConv.forwarder.companyName}
                </h2>
                <span className="text-[12px] font-semibold text-on-success-container">
                  {activeConv.forwarder.city} · Conversation sécurisée
                </span>
              </div>
              <span className="rounded-full bg-snap-yellow text-on-snap-yellow px-3 py-1 font-label text-[12px] font-semibold">
                Devis vérifié
              </span>
            </header>

            <div className="flex-1 flex flex-col gap-3 overflow-y-auto max-h-[420px] py-2">
              {messages.map((m) => {
                const mine = m.senderId === user.id;
                return (
                  <div
                    key={m.id}
                    className={`max-w-lg rounded-xl px-4 py-3 text-[14px] ${
                      mine
                        ? 'self-end bg-primary text-on-primary'
                        : 'self-start bg-surface-container-low text-on-surface'
                    }`}
                  >
                    <p>{m.body}</p>
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={(e) => void handleSend(e)}
              className="flex items-center gap-2 pt-3 border-t border-outline-variant"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Écrire un message…"
                className="flex-1 rounded-full bg-surface-container-low border border-outline-variant px-4 py-3 text-[14px] text-on-surface focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending || !draft.trim()}
                className="rounded-full bg-primary text-on-primary px-6 py-3 font-label text-[14px] font-semibold cursor-pointer disabled:opacity-60"
              >
                Envoyer
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-on-surface-variant text-[14px]">
            Sélectionnez une conversation ou{' '}
            <Link href="/devis/nouveau" className="ml-1 text-primary font-semibold underline">
              créez une demande de devis
            </Link>
            .
          </div>
        )}
      </section>
    </main>
  );
}

export default function MessagesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <Suspense fallback={<main className="flex-1" />}>
        <MessagesInner />
      </Suspense>
      <Footer />
    </div>
  );
}
