'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function CorridorSearchBar({
  origins,
  destinations,
}: {
  origins: string[];
  destinations: string[];
}) {
  const router = useRouter();
  const [origin, setOrigin] = useState(origins.includes('Dakar') ? 'Dakar' : (origins[0] ?? ''));
  const [destination, setDestination] = useState(
    destinations.includes('Nouakchott') ? 'Nouakchott' : (destinations[0] ?? ''),
  );
  const [mode, setMode] = useState('MARITIME_LCL');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (origin) params.set('origin', origin);
    if (destination) params.set('destination', destination);
    if (mode) params.set('mode', mode);
    router.push(`/transitaires?${params.toString()}`);
  }

  return (
    <div
      id="corridors"
      className="relative z-10 w-full max-w-4xl rounded-xl bg-surface-container-lowest border border-outline-variant p-4 md:p-5 shadow-float"
    >
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-4 items-end"
      >
        <label className="flex flex-col gap-1.5 text-left">
          <span className="font-label text-[12px] font-semibold text-on-surface-variant">
            Port / Ville de départ
          </span>
          <select
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            className="w-full rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 font-body text-[14px] text-on-surface focus:border-primary focus-visible:ring-2 focus-visible:ring-primary focus:outline-none"
          >
            <option value="">Toutes les villes</option>
            {origins.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-left">
          <span className="font-label text-[12px] font-semibold text-on-surface-variant">
            Destination
          </span>
          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 font-body text-[14px] text-on-surface focus:border-primary focus-visible:ring-2 focus-visible:ring-primary focus:outline-none"
          >
            <option value="">Toutes destinations</option>
            {destinations.map((city) => (
              <option key={city} value={city}>
                Port de {city}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-left">
          <span className="font-label text-[12px] font-semibold text-on-surface-variant">
            Mode de transport
          </span>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="w-full rounded-md bg-surface-container-low border border-outline-variant px-3 py-2.5 font-body text-[14px] text-on-surface focus:border-primary focus-visible:ring-2 focus-visible:ring-primary focus:outline-none"
          >
            <option value="MARITIME_LCL">Groupage LCL (m³)</option>
            <option value="MARITIME_FCL">Conteneur 20&apos;/40&apos; (FCL)</option>
            <option value="ROAD">Routier (Corridor Rosso)</option>
            <option value="AIR">Fret Aérien (kg)</option>
          </select>
        </label>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-amazon-orange text-on-amazon-orange px-5 py-3 font-label text-[14px] font-semibold hover:bg-secondary-container transition-colors duration-150 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            search
          </span>
          <span>Voir les offres</span>
        </button>
      </form>
    </div>
  );
}
