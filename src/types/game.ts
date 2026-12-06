export type Gender = 'male' | 'female';

export type FamilyBackgroundId =
  | 'poor'
  | 'farming'
  | 'merchant'
  | 'artisan'
  | 'military'
  | 'scholar'
  | 'noble'
  | 'royal';

export type SocialClass =
  | 'Destitute'
  | 'Peasantry'
  | 'Commoner'
  | 'Artisan Guild'
  | 'Gentry'
  | 'Nobility'
  | 'Royalty';

export type LifeStageId =
  | 'early_childhood'
  | 'primary_education'
  | 'adolescence'
  | 'young_adulthood'
  | 'adulthood'
  | 'middle_age'
  | 'old_age';

export type FirstTabMode = 'infant' | 'school' | 'career';

export type AttributeKey =
  | 'health'
  | 'intelligence'
  | 'strength'
  | 'appearance'
  | 'charisma'
  | 'reputation'
  | 'happiness'
  | 'discipline'
  | 'creativity'
  | 'luck'
  | 'socialStatus';

export interface CharacterAttributes {
  health: number;
  intelligence: number;
  strength: number;
  appearance: number;
  charisma: number;
  reputation: number;
  happiness: number;
  discipline: number;
  creativity: number;
  luck: number;
  socialStatus: number;
  wealth: number; // stored in Copper Bits (100c = 1 Silver, 100s = 1 Sovereign)
}

export type RelationRole =
  | 'father'
  | 'mother'
  | 'sibling'
  | 'friend'
  | 'rival'
  | 'spouse'
  | 'child'
  | 'mentor'
  | 'colleague';

export interface Relationship {
  id: string;
  name: string;
  role: RelationRole;
  gender: Gender;
  age: number;
  occupation: string;
  personality: string;
  affection: number;
  trust: number;
  reputation: number;
  isAlive: boolean;
  lastInteractionYear?: number;
}

export type ChronicleCategory =
  | 'birth'
  | 'milestone'
  | 'family'
  | 'education'
  | 'career'
  | 'health'
  | 'world'
  | 'activity';

export interface ChronicleEntry {
  id: string;
  year: number;
  age: number;
  title: string;
  description: string;
  category: ChronicleCategory;
}

export interface Character {
  id: string;
  givenName: string;
  familyName: string;
  gender: Gender;
  birthYear: number;
  birthSeason: string;
  birthDateLabel: string;
  currentYear: number;
  age: number;
  kingdomId: string;
  provinceId: string;
  settlementName: string;
  settlementType: 'City' | 'Village';
  backgroundId: FamilyBackgroundId;
  socialClass: SocialClass;
  familyOccupation: string;
  familyWealthLabel: string;
  personalityTraits: string[];
  attributes: CharacterAttributes;
  relationships: Relationship[];
  educationLevel: string;
  occupation: string;
  energy: number;
  maxEnergy: number;
  isAlive: boolean;
  chronicle: ChronicleEntry[];
}

export interface SavedLifeSummary {
  id: string;
  fullName: string;
  age: number;
  socialClass: SocialClass;
  occupation: string;
  kingdomName: string;
  settlementName: string;
  wealth: number;
  isAlive: boolean;
  updatedAt: number;
}

export interface EventChoice {
  id: string;
  label: string;
  outcomeText: string;
  effects?: Partial<Record<AttributeKey | 'wealth', number>>;
}

export interface PendingEvent {
  id: string;
  title: string;
  description: string;
  category: ChronicleCategory;
  choices: EventChoice[];
}

export interface GameSettings {
  hapticsEnabled: boolean;
  autoSaveEnabled: boolean;
  detailedChronicle: boolean;
}
