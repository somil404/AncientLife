import { AttributeKey, FamilyBackgroundId, SocialClass } from '@/types/game';

export interface FamilyBackgroundConfig {
  id: FamilyBackgroundId;
  title: string;
  socialClass: SocialClass;
  weight: number; // Probability weight out of 100
  wealthRange: [number, number]; // Starting coppers
  wealthLabel: string;
  preferredKingdoms: string[];
  preferCity: boolean;
  occupations: string[];
  attributeBonuses: Partial<Record<AttributeKey, number>>;
  description: string;
}

export const FAMILY_BACKGROUNDS: Record<FamilyBackgroundId, FamilyBackgroundConfig> = {
  poor: {
    id: 'poor',
    title: 'Destitute Household',
    socialClass: 'Destitute',
    weight: 18,
    wealthRange: [15, 65],
    wealthLabel: 'Penniless',
    preferredKingdoms: ['solvaris', 'ironhelm', 'thalassia', 'verdantia'],
    preferCity: false,
    occupations: ['Day Laborer', 'Water Carrier', 'Wood Gatherer', 'Street Sweeper'],
    attributeBonuses: { luck: 6, strength: 4, socialStatus: -18 },
    description:
      'Born into hardship with an empty larder and patched linens, yet hardened early by the grit of survival.',
  },
  farming: {
    id: 'farming',
    title: 'Farming Family',
    socialClass: 'Peasantry',
    weight: 28,
    wealthRange: [90, 260],
    wealthLabel: 'Modest Harvests',
    preferredKingdoms: ['solvaris', 'verdantia'],
    preferCity: false,
    occupations: ['Grain Farmer', 'Orchard Keeper', 'Shepherd', 'Terrace Planter'],
    attributeBonuses: { health: 8, strength: 8, discipline: 6, socialStatus: -8 },
    description:
      'Rooted in ancestral soil where seasons govern daily bread, honest sweat, and village solidarity.',
  },
  artisan: {
    id: 'artisan',
    title: 'Artisan Guild Family',
    socialClass: 'Artisan Guild',
    weight: 16,
    wealthRange: [320, 850],
    wealthLabel: 'Comfortable Workshop',
    preferredKingdoms: ['ironhelm', 'verdantia', 'thalassia'],
    preferCity: true,
    occupations: ['Master Blacksmith', 'Silk Weaver', 'Stone Mason', 'Silver Jeweler'],
    attributeBonuses: { creativity: 14, discipline: 8, intelligence: 4, socialStatus: 4 },
    description:
      'Raised beside ringing anvils or rhythmic looms, inheriting guild secrets and steady craft income.',
  },
  merchant: {
    id: 'merchant',
    title: 'Merchant House',
    socialClass: 'Commoner',
    weight: 14,
    wealthRange: [700, 2400],
    wealthLabel: 'Prosperous Trade',
    preferredKingdoms: ['thalassia', 'solvaris'],
    preferCity: true,
    occupations: ['Spice Merchant', 'Caravan Broker', 'Silk Trader', 'Harbor Factor'],
    attributeBonuses: { charisma: 14, intelligence: 8, luck: 6, socialStatus: 10 },
    description:
      'Ledgers, caravan bells, and sharp bargaining shaped your cradle in bustling market quarters.',
  },
  military: {
    id: 'military',
    title: 'Military Lineage',
    socialClass: 'Gentry',
    weight: 10,
    wealthRange: [450, 1400],
    wealthLabel: 'Garrison Stipend',
    preferredKingdoms: ['ironhelm', 'solvaris'],
    preferCity: true,
    occupations: ['Garrison Captain', 'Border Commander', 'Cavalry Officer', 'Arms Instructor'],
    attributeBonuses: { strength: 14, discipline: 12, reputation: 8, socialStatus: 12 },
    description:
      'A household of banners, iron drills, and ancestral duty guarding the frontier passes of Aethoria.',
  },
  scholar: {
    id: 'scholar',
    title: 'Scholarly Family',
    socialClass: 'Gentry',
    weight: 8,
    wealthRange: [500, 1600],
    wealthLabel: 'Library Estate',
    preferredKingdoms: ['verdantia', 'solvaris'],
    preferCity: true,
    occupations: ['Academy Archivist', 'Royal Historian', 'Senior Tutor', 'Court Chronicler'],
    attributeBonuses: { intelligence: 16, discipline: 10, reputation: 10, socialStatus: 16 },
    description:
      'Ink-stained scrolls, candlelit debates, and a family name respected across Aethoria’s academies.',
  },
  noble: {
    id: 'noble',
    title: 'Noble House',
    socialClass: 'Nobility',
    weight: 5,
    wealthRange: [5500, 16000],
    wealthLabel: 'Manor & Lands',
    preferredKingdoms: ['solvaris', 'ironhelm', 'verdantia'],
    preferCity: true,
    occupations: ['Provincial Magistrate', 'Baronial Steward', 'High Councillor', 'Manor Lord'],
    attributeBonuses: {
      socialStatus: 32,
      reputation: 16,
      charisma: 10,
      intelligence: 8,
      appearance: 6,
    },
    description:
      'Born behind stone manor gates with ancestral crests, tutors, political expectations, and rivals.',
  },
  royal: {
    id: 'royal',
    title: 'Royal Bloodline',
    socialClass: 'Royalty',
    weight: 1,
    wealthRange: [25000, 65000],
    wealthLabel: 'Palace Treasury',
    preferredKingdoms: ['solvaris'],
    preferCity: true,
    occupations: ['Crown Dignitary', 'Imperial Regent Kin', 'High Palace Envoy', 'Sovereign Consort'],
    attributeBonuses: {
      socialStatus: 48,
      reputation: 24,
      charisma: 14,
      intelligence: 10,
      appearance: 10,
      happiness: -4,
    },
    description:
      'Wrapped in crimson silk inside the Solar Palace—blessed with immense privilege and shadowed by succession intrigue.',
  },
};

export const BACKGROUND_LIST = Object.values(FAMILY_BACKGROUNDS);
