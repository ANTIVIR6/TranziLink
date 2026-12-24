/**
 * Idempotent dev seed for TranziLink V1 domain tables.
 * Safe to run repeatedly — uses upsert on unique email / slug / trackingCode.
 */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const DEMO_FORWARDERS = [
  {
    email: 'demo.atlantique@tranzilink.test',
    ownerName: 'Oumar Ould Sidibe',
    slug: 'atlantique-transit-mauritanie',
    companyName: 'Atlantique Transit Mauritanie',
    tagline: "Port de l'Amitié · Dédouanement inclus · Départ chaque mardi et vendredi",
    description:
      "Transitaire agréé depuis 14 ans à Nouakchott et Dakar. Spécialiste du groupage maritime LCL, conteneurs 20'/40' et fret e-commerce (Alibaba, Shein, Temu).",
    country: 'MR',
    city: 'Nouakchott',
    portHub: "Port de l'Amitié",
    phone: '+222 46 82 19 04',
    whatsapp: '+22246821904',
    registryNumber: 'RC-NKC-2012-4412',
    customsLicense: 'AGR-MR-0148',
    plan: 'PREMIUM',
    featured: true,
    responseTimeMinutes: 12,
    ratingAvg: 4.9,
    ratingCount: 112,
    viewsCount: 1284,
    servicesIncluded: ['DEDOUANEMENT', 'ENTREPOT', 'ASSURANCE', 'LIVRAISON_BOUTIQUE'],
    routes: [
      {
        originCountry: 'SN',
        originCity: 'Dakar',
        destinationCountry: 'MR',
        destinationCity: 'Nouakchott',
        mode: 'MARITIME_LCL',
        priceAmount: 19200,
        priceUnit: 'CBM',
        currency: 'MRU',
        minPriceAmount: 12000,
        transitDaysMin: 4,
        transitDaysMax: 5,
        customsIncluded: true,
        departureSchedule: 'Mardi & vendredi',
        badge: 'ACTIF',
      },
      {
        originCountry: 'CN',
        originCity: 'Guangzhou',
        destinationCountry: 'MR',
        destinationCity: 'Nouakchott',
        mode: 'MARITIME_FCL',
        priceAmount: 1180000,
        priceUnit: 'CONTAINER_20',
        currency: 'MRU',
        transitDaysMin: 30,
        transitDaysMax: 35,
        customsIncluded: false,
        departureSchedule: 'Chaque lundi',
        badge: 'ACTIF',
      },
      {
        originCountry: 'MA',
        originCity: 'Casablanca',
        destinationCountry: 'MR',
        destinationCity: 'Nouakchott',
        mode: 'AIR',
        priceAmount: 320,
        priceUnit: 'KG',
        currency: 'MRU',
        minPriceAmount: 6500,
        transitDaysMin: 2,
        transitDaysMax: 2,
        customsIncluded: true,
        departureSchedule: 'Vol quotidien',
        badge: 'PLACES_LIMITEES',
      },
    ],
  },
  {
    email: 'demo.sahelcargo@tranzilink.test',
    ownerName: 'Hamed Ould Ahmed',
    slug: 'sahel-cargo-international',
    companyName: 'Sahel Cargo International',
    tagline: "Assurance marchandise & entrepôt sous douane Tevragh-Zeina",
    description:
      'Opérateur logistique multizone reliant Dakar, Nouakchott, Dubaï et Guangzhou pour les marchands et PME ouest-africaines.',
    country: 'MR',
    city: 'Nouakchott',
    portHub: 'Tevragh-Zeina',
    phone: '+222 44 10 22 90',
    whatsapp: '+22244102290',
    registryNumber: 'RC-NKC-2016-8821',
    customsLicense: 'AGR-MR-0209',
    plan: 'PRO',
    featured: true,
    responseTimeMinutes: 25,
    ratingAvg: 4.8,
    ratingCount: 64,
    viewsCount: 842,
    servicesIncluded: ['DEDOUANEMENT', 'ASSURANCE', 'ENTREPOT'],
    routes: [
      {
        originCountry: 'SN',
        originCity: 'Dakar',
        destinationCountry: 'MR',
        destinationCity: 'Nouakchott',
        mode: 'MARITIME_LCL',
        priceAmount: 20800,
        priceUnit: 'CBM',
        currency: 'MRU',
        transitDaysMin: 5,
        transitDaysMax: 6,
        customsIncluded: true,
        departureSchedule: 'Mercredi & samedi',
        badge: 'ACTIF',
      },
      {
        originCountry: 'AE',
        originCity: 'Dubaï',
        destinationCountry: 'MR',
        destinationCity: 'Nouakchott',
        mode: 'AIR',
        priceAmount: 410,
        priceUnit: 'KG',
        currency: 'MRU',
        minPriceAmount: 8200,
        transitDaysMin: 3,
        transitDaysMax: 4,
        customsIncluded: true,
        departureSchedule: 'Mardi & jeudi',
        badge: 'ACTIF',
      },
    ],
  },
  {
    email: 'demo.mauritanie@tranzilink.test',
    ownerName: 'Sidi Mohamed Salem',
    slug: 'mauritanie-fret',
    companyName: 'Mauritanie Fret',
    tagline: 'Départ garanti chaque mardi & vendredi · Transit express',
    description:
      'Solutions maritimes et routières fiables entre le Sénégal et la Mauritanie avec suivi rigoureux des formalités portuaires.',
    country: 'MR',
    city: 'Nouakchott',
    portHub: "Port de l'Amitié",
    phone: '+222 36 54 09 18',
    whatsapp: '+22236540918',
    registryNumber: 'RC-NKC-2019-1039',
    customsLicense: 'AGR-MR-0311',
    plan: 'PRO',
    featured: false,
    responseTimeMinutes: 35,
    ratingAvg: 4.7,
    ratingCount: 51,
    viewsCount: 620,
    servicesIncluded: ['DEDOUANEMENT', 'LIVRAISON_BOUTIQUE'],
    routes: [
      {
        originCountry: 'SN',
        originCity: 'Dakar',
        destinationCountry: 'MR',
        destinationCity: 'Nouakchott',
        mode: 'MARITIME_LCL',
        priceAmount: 21500,
        priceUnit: 'CBM',
        currency: 'MRU',
        transitDaysMin: 3,
        transitDaysMax: 4,
        customsIncluded: true,
        departureSchedule: 'Mardi & vendredi',
        badge: 'EXPRESS',
      },
    ],
  },
  {
    email: 'demo.senegalfret@tranzilink.test',
    ownerName: 'Cheikh Diop',
    slug: 'senegal-fret-corridor-express',
    companyName: 'Sénégal Fret & Corridor Express',
    tagline: 'Passage Rosso sécurisé · Suivi camion · Paiement FCFA / MRU',
    description:
      'Spécialiste du transport routier express sur le corridor Dakar – Rosso – Nouakchott pour boutiques e-commerce.',
    country: 'SN',
    city: 'Dakar',
    portHub: 'Port Autonome de Dakar',
    phone: '+221 77 540 12 88',
    whatsapp: '+221775401288',
    registryNumber: 'NINEA-SN-DKR-2020-3341',
    customsLicense: 'AGR-SN-0842',
    plan: 'PREMIUM',
    featured: true,
    responseTimeMinutes: 15,
    ratingAvg: 4.7,
    ratingCount: 86,
    viewsCount: 950,
    servicesIncluded: ['DEDOUANEMENT', 'LIVRAISON_BOUTIQUE'],
    routes: [
      {
        originCountry: 'SN',
        originCity: 'Dakar',
        destinationCountry: 'MR',
        destinationCity: 'Nouakchott',
        mode: 'ROAD',
        priceAmount: 22500,
        priceUnit: 'CBM',
        currency: 'MRU',
        transitDaysMin: 2,
        transitDaysMax: 3,
        customsIncluded: true,
        departureSchedule: 'Départ quotidien',
        badge: 'EXPRESS',
      },
      {
        originCountry: 'SN',
        originCity: 'Dakar',
        destinationCountry: 'MR',
        destinationCity: 'Nouakchott',
        mode: 'MARITIME_LCL',
        priceAmount: 20400,
        priceUnit: 'CBM',
        currency: 'MRU',
        transitDaysMin: 4,
        transitDaysMax: 5,
        customsIncluded: true,
        departureSchedule: 'Jeudi',
        badge: 'ACTIF',
      },
    ],
  },
  {
    email: 'demo.transsahara@tranzilink.test',
    ownerName: 'Moussa Kane',
    slug: 'trans-sahara-logistique',
    companyName: 'Trans-Sahara Logistique',
    tagline: 'Livraison directe boutique Tevragh-Zeina · Groupage colis',
    description:
      'Service routier porte-à-porte entre Dakar, Rosso et Nouakchott pour revendeurs mode, électronique et cosmétiques.',
    country: 'SN',
    city: 'Dakar',
    portHub: 'Corridor Rosso',
    phone: '+221 78 210 44 91',
    whatsapp: '+221782104491',
    registryNumber: 'NINEA-SN-DKR-2021-9910',
    customsLicense: 'AGR-SN-1022',
    plan: 'PRO',
    featured: false,
    responseTimeMinutes: 30,
    ratingAvg: 4.8,
    ratingCount: 47,
    viewsCount: 430,
    servicesIncluded: ['LIVRAISON_BOUTIQUE', 'DEDOUANEMENT'],
    routes: [
      {
        originCountry: 'SN',
        originCity: 'Dakar',
        destinationCountry: 'MR',
        destinationCity: 'Nouakchott',
        mode: 'ROAD',
        priceAmount: 24000,
        priceUnit: 'CBM',
        currency: 'MRU',
        transitDaysMin: 2,
        transitDaysMax: 2,
        customsIncluded: true,
        departureSchedule: 'Lun / Mer / Ven',
        badge: 'EXPRESS',
      },
    ],
  },
  {
    email: 'demo.airfret@tranzilink.test',
    ownerName: 'Aminata Mint Cheikh',
    slug: 'air-fret-oumtounsy',
    companyName: 'Air Fret Oumtounsy',
    tagline: 'Vol cargo quotidien · Dédouanement rapide 4h à Oumtounsy',
    description:
      'Fret aérien express pour téléphones, cosmétiques et textile importés depuis Dubaï, Casablanca, Guangzhou et Dakar.',
    country: 'MR',
    city: 'Nouakchott',
    portHub: 'Aéroport Oumtounsy',
    phone: '+222 47 90 11 55',
    whatsapp: '+22247901155',
    registryNumber: 'RC-NKC-2021-5520',
    customsLicense: 'AGR-MR-0401',
    plan: 'PREMIUM',
    featured: true,
    responseTimeMinutes: 10,
    ratingAvg: 4.9,
    ratingCount: 93,
    viewsCount: 1120,
    servicesIncluded: ['DEDOUANEMENT', 'ASSURANCE', 'LIVRAISON_BOUTIQUE'],
    routes: [
      {
        originCountry: 'SN',
        originCity: 'Dakar',
        destinationCountry: 'MR',
        destinationCity: 'Nouakchott',
        mode: 'AIR',
        priceAmount: 320,
        priceUnit: 'KG',
        currency: 'MRU',
        minPriceAmount: 4800,
        transitDaysMin: 1,
        transitDaysMax: 2,
        customsIncluded: true,
        departureSchedule: 'Vol quotidien',
        badge: 'EXPRESS',
      },
      {
        originCountry: 'CN',
        originCity: 'Guangzhou',
        destinationCountry: 'MR',
        destinationCity: 'Nouakchott',
        mode: 'AIR',
        priceAmount: 540,
        priceUnit: 'KG',
        currency: 'MRU',
        minPriceAmount: 10800,
        transitDaysMin: 5,
        transitDaysMax: 7,
        customsIncluded: true,
        departureSchedule: 'Mardi & samedi',
        badge: 'ACTIF',
      },
      {
        originCountry: 'AE',
        originCity: 'Dubaï',
        destinationCountry: 'MR',
        destinationCity: 'Nouakchott',
        mode: 'AIR',
        priceAmount: 430,
        priceUnit: 'KG',
        currency: 'MRU',
        minPriceAmount: 8600,
        transitDaysMin: 3,
        transitDaysMax: 4,
        customsIncluded: true,
        departureSchedule: 'Lundi & jeudi',
        badge: 'ACTIF',
      },
    ],
  },
];

async function main() {
  // Demo merchant user for sample reviews & shipments
  const merchant = await prisma.user.upsert({
    where: { email: 'demo.mariam@tranzilink.test' },
    update: {},
    create: {
      email: 'demo.mariam@tranzilink.test',
      name: 'Mariam Mint Salem',
      emailVerifiedAt: new Date(),
      role: 'USER',
      status: 'ACTIVE',
    },
  });

  const seededForwarders: Record<string, string> = {};

  for (const item of DEMO_FORWARDERS) {
    const user = await prisma.user.upsert({
      where: { email: item.email },
      update: { name: item.ownerName },
      create: {
        email: item.email,
        name: item.ownerName,
        emailVerifiedAt: new Date(),
        role: 'USER',
        status: 'ACTIVE',
      },
    });

    const profile = await prisma.forwarderProfile.upsert({
      where: { slug: item.slug },
      update: {
        companyName: item.companyName,
        tagline: item.tagline,
        description: item.description,
        country: item.country,
        city: item.city,
        portHub: item.portHub,
        phone: item.phone,
        whatsapp: item.whatsapp,
        registryNumber: item.registryNumber,
        customsLicense: item.customsLicense,
        plan: item.plan,
        status: 'APPROVED',
        featured: item.featured,
        responseTimeMinutes: item.responseTimeMinutes,
        ratingAvg: item.ratingAvg,
        ratingCount: item.ratingCount,
        viewsCount: item.viewsCount,
        servicesIncluded: item.servicesIncluded,
      },
      create: {
        userId: user.id,
        slug: item.slug,
        companyName: item.companyName,
        tagline: item.tagline,
        description: item.description,
        country: item.country,
        city: item.city,
        portHub: item.portHub,
        phone: item.phone,
        whatsapp: item.whatsapp,
        email: item.email,
        registryNumber: item.registryNumber,
        customsLicense: item.customsLicense,
        plan: item.plan,
        status: 'APPROVED',
        verifiedAt: new Date(),
        featured: item.featured,
        responseTimeMinutes: item.responseTimeMinutes,
        ratingAvg: item.ratingAvg,
        ratingCount: item.ratingCount,
        viewsCount: item.viewsCount,
        servicesIncluded: item.servicesIncluded,
      },
    });

    seededForwarders[item.slug] = profile.id;

    // Replace routes idempotently for clean demo state
    const existingRoutes = await prisma.forwarderRoute.count({
      where: { forwarderId: profile.id },
    });
    if (existingRoutes === 0) {
      await prisma.forwarderRoute.createMany({
        data: item.routes.map((r) => ({
          forwarderId: profile.id,
          ...r,
        })),
      });
    }

    // Seed one active subscription matching MVP pricing
    const subCount = await prisma.subscription.count({
      where: { forwarderId: profile.id },
    });
    if (subCount === 0) {
      const amount = item.plan === 'PREMIUM' ? 10500 : item.plan === 'PRO' ? 9500 : 500;
      const now = new Date();
      const end = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
      await prisma.subscription.create({
        data: {
          forwarderId: profile.id,
          plan: item.plan,
          amount,
          currency: 'MRU',
          paymentProvider: item.country === 'SN' ? 'MONERIZ_XOF' : 'CARD_MRU',
          status: 'ACTIVE',
          currentPeriodStart: now,
          currentPeriodEnd: end,
        },
      });
    }

    // Seed one review per forwarder
    const revCount = await prisma.review.count({
      where: { forwarderId: profile.id },
    });
    if (revCount === 0) {
      await prisma.review.create({
        data: {
          forwarderId: profile.id,
          merchantId: merchant.id,
          rating: 5,
          comment:
            'Prix transparent respecté jusqu’à la livraison et équipe très réactive sur le dédouanement.',
        },
      });
    }
  }

  // Seed 2 sample shipments for the V1 simple tracking screen
  const atlantiqueId = seededForwarders['atlantique-transit-mauritanie'];
  const senegalId = seededForwarders['senegal-fret-corridor-express'];

  if (atlantiqueId) {
    const existing = await prisma.shipment.findUnique({ where: { trackingCode: 'TZL-2026-0042' } });
    if (!existing) {
      await prisma.shipment.create({
        data: {
          trackingCode: 'TZL-2026-0042',
          merchantId: merchant.id,
          forwarderId: atlantiqueId,
          originCity: 'Dakar',
          destinationCity: 'Nouakchott',
          mode: 'MARITIME_LCL',
          cargoSummary: 'Groupage LCL 2,4 m³ · Prêt-à-porter & cosmétiques',
          currentStatus: 'CUSTOMS',
          estimatedArrival: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
          events: {
            create: [
              {
                status: 'REGISTERED',
                location: 'Port Autonome de Dakar',
                note: 'Colis pesé, étiqueté et embarqué en groupage LCL.',
                occurredAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
              },
              {
                status: 'IN_TRANSIT',
                location: 'Corridor maritime Dakar → Nouakchott',
                note: 'Navire parti comme prévu, arrivée estimée sous 48h.',
                occurredAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
              },
              {
                status: 'CUSTOMS',
                location: "Port de l'Amitié, Nouakchott",
                note: 'Déclaration douanière déposée, vérification en cours.',
                occurredAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
              },
            ],
          },
        },
      });
    }
  }

  if (senegalId) {
    const existing = await prisma.shipment.findUnique({ where: { trackingCode: 'TZL-2026-0089' } });
    if (!existing) {
      await prisma.shipment.create({
        data: {
          trackingCode: 'TZL-2026-0089',
          merchantId: merchant.id,
          forwarderId: senegalId,
          originCity: 'Dakar',
          destinationCity: 'Nouakchott',
          mode: 'ROAD',
          cargoSummary: '4 cartons accessoires téléphone · Express Rosso',
          currentStatus: 'IN_TRANSIT',
          estimatedArrival: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
          events: {
            create: [
              {
                status: 'REGISTERED',
                location: 'Entrepôt Dakar',
                note: 'Prise en charge confirmée et manifeste validé.',
                occurredAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
              },
              {
                status: 'IN_TRANSIT',
                location: 'Frontière Rosso',
                note: 'Camion en approche du bac de Rosso.',
                occurredAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
              },
            ],
          },
        },
      });
    }
  }

  console.log(`Seed TranziLink OK — ${DEMO_FORWARDERS.length} transitaires, routes, avis & 2 suivis.`);
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
