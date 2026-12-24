export const TRANSPORT_MODES = ['MARITIME_LCL', 'MARITIME_FCL', 'ROAD', 'AIR'] as const;
export type TransportMode = (typeof TRANSPORT_MODES)[number];

export const MODE_LABELS: Record<string, string> = {
  MARITIME_LCL: 'Maritime LCL',
  MARITIME_FCL: "Conteneur 20'/40'",
  ROAD: 'Routier (Rosso)',
  AIR: 'Fret Aérien',
};

export const MODE_SHORT_LABELS: Record<string, string> = {
  MARITIME_LCL: 'Maritime LCL',
  MARITIME_FCL: 'Maritime FCL',
  ROAD: 'Routier Rosso',
  AIR: 'Fret Aérien',
};

export const PRICE_UNIT_LABELS: Record<string, string> = {
  CBM: 'par m³',
  KG: 'par kg',
  CONTAINER_20: "par conteneur 20'",
  CONTAINER_40: "par conteneur 40'",
};

export const SERVICE_LABELS: Record<string, string> = {
  DEDOUANEMENT: 'Dédouanement complet',
  LIVRAISON_BOUTIQUE: 'Livraison entrepôt/boutique',
  ASSURANCE: 'Assurance marchandise',
  ENTREPOT: 'Entrepôt sous douane',
};

export const SHIPMENT_STATUS_STEPS = [
  { key: 'REGISTERED', label: 'Enregistré', icon: 'inventory_2' },
  { key: 'IN_TRANSIT', label: 'En transit', icon: 'local_shipping' },
  { key: 'CUSTOMS', label: 'Douane', icon: 'verified_user' },
  { key: 'ARRIVED', label: 'Arrivé au port', icon: 'anchor' },
  { key: 'DELIVERED', label: 'Livré', icon: 'check_circle' },
] as const;

export const SHIPMENT_STATUS_LABELS: Record<string, string> = {
  REGISTERED: 'Enregistré',
  IN_TRANSIT: 'En transit',
  CUSTOMS: 'En dédouanement',
  ARRIVED: 'Arrivé au port',
  DELIVERED: 'Livré',
};

export const MVP_PLANS = [
  {
    code: 'BASIC',
    name: 'Basique',
    priceMru: 500,
    subtitle: 'Pour référencer votre agence et recevoir vos premières demandes.',
    features: [
      'Profil public (zones & modes de transport)',
      'Contact direct via WhatsApp Business',
      'Jusqu’à 5 demandes de devis / mois',
      'Visibilité standard sur le comparateur',
    ],
  },
  {
    code: 'PRO',
    name: 'Pro',
    priceMru: 9500,
    subtitle: 'Pour afficher vos tarifs et convertir les e-commerçants en continu.',
    features: [
      'Profil complet + grille tarifaire détaillée',
      'Demandes de devis & messagerie illimitées',
      'Statistiques de vues et taux de réponse',
      'Badge vérifié « Pro » sur vos offres',
    ],
  },
  {
    code: 'PREMIUM',
    name: 'Premium',
    priceMru: 10500,
    subtitle: 'Visibilité maximale en tête du comparateur et sur l’accueil.',
    features: [
      'Tout le plan Pro inclus',
      'Mise en avant en tête de listing & accueil',
      'Badge « Premium » & accès prioritaire',
      'Rapport mensuel de performance',
    ],
  },
] as const;

export function formatMoney(amount: number, currency: string = 'MRU'): string {
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${formatted} ${currency}`;
}

export function formatDelay(minDays: number, maxDays: number): string {
  if (minDays === maxDays) {
    return `${minDays} jour${minDays > 1 ? 's' : ''}`;
  }
  return `${minDays}–${maxDays} jours`;
}

export function buildWhatsappLink(phone: string | null, message: string): string | null {
  if (!phone) return null;
  const digits = phone.replace(/[^\d]/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
