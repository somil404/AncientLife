import { FAMILY_BACKGROUNDS, BACKGROUND_LIST } from '@/data/backgrounds';
import { AETHORIA_WORLD, KINGDOMS } from '@/data/world';
import {
  Character,
  CharacterAttributes,
  FamilyBackgroundId,
  Gender,
  Relationship,
} from '@/types/game';

const MALE_GIVEN_NAMES = [
  'Alden',
  'Bram',
  'Cassian',
  'Dorian',
  'Evander',
  'Garrick',
  'Hadrian',
  'Jorin',
  'Kaelen',
  'Lucian',
  'Merek',
  'Orion',
  'Rowan',
  'Soren',
  'Theron',
  'Valen',
];

const FEMALE_GIVEN_NAMES = [
  'Aelia',
  'Brynn',
  'Calista',
  'Dahlia',
  'Elowen',
  'Freya',
  'Helena',
  'Isolde',
  'Lyra',
  'Mira',
  'Nadia',
  'Ophelia',
  'Rosalind',
  'Selene',
  'Talia',
  'Vespera',
];

const COMMON_SURNAMES = [
  'Ashford',
  'Barrow',
  'Brook',
  'Cooper',
  'flint',
  'Greenwood',
  'Hawke',
  'Mercer',
  'Millwright',
  'Oakhill',
  'Reed',
  'Stone',
  'Tanner',
  'Weaver',
  'Vale',
];

const NOBLE_SURNAMES = [
  'Aureon',
  'Blackwood',
  'Crestfall',
  'Drakemoor',
  'Greymantle',
  'Highspire',
  'Ravencrest',
  'Solmere',
  'Thornwood',
  'Valken',
  'Velis',
];

const TRAIT_POOL = [
  'Observant',
  'Stubborn',
  'Gentle-hearted',
  'Quick-witted',
  'Resilient',
  'Ambitious',
  'Curious',
  'Stoic',
  'Charming',
  'Restless',
  'Patient',
  'Proud',
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function clampAttr(value: number): number {
  return Math.max(5, Math.min(100, Math.round(value)));
}

export function randomGivenName(gender: Gender): string {
  return gender === 'male' ? pick(MALE_GIVEN_NAMES) : pick(FEMALE_GIVEN_NAMES);
}

export function rollFamilyBackground(): FamilyBackgroundId {
  const totalWeight = BACKGROUND_LIST.reduce((acc, item) => acc + item.weight, 0);
  let roll = Math.random() * totalWeight;
  for (const bg of BACKGROUND_LIST) {
    roll -= bg.weight;
    if (roll <= 0) return bg.id;
  }
  return 'farming';
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export interface GenerateCharacterOptions {
  givenName?: string;
  gender?: Gender;
  forcedBackgroundId?: FamilyBackgroundId;
}

export function generateNewCharacter(options: GenerateCharacterOptions = {}): Character {
  const gender: Gender = options.gender ?? (Math.random() < 0.5 ? 'male' : 'female');
  const givenName =
    options.givenName && options.givenName.trim().length > 0
      ? options.givenName.trim()
      : randomGivenName(gender);

  const backgroundId = options.forcedBackgroundId ?? rollFamilyBackground();
  const bg = FAMILY_BACKGROUNDS[backgroundId];

  const surname =
    backgroundId === 'noble' || backgroundId === 'royal' || backgroundId === 'scholar'
      ? pick(NOBLE_SURNAMES)
      : capitalize(pick(COMMON_SURNAMES));

  const kingdomId = pick(bg.preferredKingdoms);
  const kingdom = KINGDOMS.find((k) => k.id === kingdomId) ?? KINGDOMS[0];
  const province = pick(kingdom.provinces);

  const matchingSettlements = province.settlements.filter((s) =>
    bg.preferCity ? s.type === 'City' : s.type === 'Village'
  );
  const settlement =
    matchingSettlements.length > 0 ? pick(matchingSettlements) : pick(province.settlements);

  const startingWealth = randInt(bg.wealthRange[0], bg.wealthRange[1]);
  const familyOccupation = pick(bg.occupations);

  const baseAttributes: CharacterAttributes = {
    health: clampAttr(randInt(64, 92) + (bg.attributeBonuses.health ?? 0)),
    intelligence: clampAttr(randInt(32, 65) + (bg.attributeBonuses.intelligence ?? 0)),
    strength: clampAttr(randInt(28, 62) + (bg.attributeBonuses.strength ?? 0)),
    appearance: clampAttr(randInt(35, 76) + (bg.attributeBonuses.appearance ?? 0)),
    charisma: clampAttr(randInt(32, 66) + (bg.attributeBonuses.charisma ?? 0)),
    reputation: clampAttr(randInt(18, 40) + (bg.attributeBonuses.reputation ?? 0)),
    happiness: clampAttr(randInt(62, 88) + (bg.attributeBonuses.happiness ?? 0)),
    discipline: clampAttr(randInt(25, 58) + (bg.attributeBonuses.discipline ?? 0)),
    creativity: clampAttr(randInt(28, 64) + (bg.attributeBonuses.creativity ?? 0)),
    luck: clampAttr(randInt(25, 78) + (bg.attributeBonuses.luck ?? 0)),
    socialStatus: clampAttr(randInt(24, 38) + (bg.attributeBonuses.socialStatus ?? 0)),
    wealth: startingWealth,
  };

  const trait1 = pick(TRAIT_POOL);
  let trait2 = pick(TRAIT_POOL);
  while (trait2 === trait1) {
    trait2 = pick(TRAIT_POOL);
  }

  const birthYear = AETHORIA_WORLD.startingYear + randInt(0, 24);
  const birthSeason = pick(AETHORIA_WORLD.seasons);
  const birthDay = randInt(1, 28);
  const birthDateLabel = `Day ${birthDay} of ${birthSeason}, Year ${birthYear}`;

  const fatherAge = randInt(22, 40);
  const motherAge = randInt(20, 36);
  const fatherName = `${randomGivenName('male')} ${surname}`;
  const motherName = `${randomGivenName('female')} ${surname}`;

  const relationships: Relationship[] = [
    {
      id: `rel_father_${Date.now()}`,
      name: fatherName,
      role: 'father',
      gender: 'male',
      age: fatherAge,
      occupation: familyOccupation,
      personality: pick(TRAIT_POOL),
      affection: randInt(62, 88),
      trust: randInt(65, 90),
      reputation: clampAttr(baseAttributes.reputation + randInt(0, 15)),
      isAlive: true,
    },
    {
      id: `rel_mother_${Date.now()}`,
      name: motherName,
      role: 'mother',
      gender: 'female',
      age: motherAge,
      occupation:
        backgroundId === 'noble' || backgroundId === 'royal'
          ? 'Estate Lady'
          : backgroundId === 'merchant'
            ? 'Ledger Keeper'
            : 'Homemaker & Herbalist',
      personality: pick(TRAIT_POOL),
      affection: randInt(72, 95),
      trust: randInt(70, 95),
      reputation: clampAttr(baseAttributes.reputation + randInt(0, 10)),
      isAlive: true,
    },
  ];

  // Chance for an older sibling
  if (Math.random() < 0.55) {
    const sibGender: Gender = Math.random() < 0.5 ? 'male' : 'female';
    relationships.push({
      id: `rel_sib_${Date.now()}`,
      name: `${randomGivenName(sibGender)} ${surname}`,
      role: 'sibling',
      gender: sibGender,
      age: randInt(2, 9),
      occupation: 'Child',
      personality: pick(TRAIT_POOL),
      affection: randInt(48, 82),
      trust: randInt(45, 80),
      reputation: 25,
      isAlive: true,
    });
  }

  const charId = `life_${Date.now()}_${randInt(100, 999)}`;

  return {
    id: charId,
    givenName,
    familyName: surname,
    gender,
    birthYear,
    birthSeason,
    birthDateLabel,
    currentYear: birthYear,
    age: 0,
    kingdomId: kingdom.id,
    provinceId: province.id,
    settlementName: settlement.name,
    settlementType: settlement.type,
    backgroundId,
    socialClass: bg.socialClass,
    familyOccupation,
    familyWealthLabel: bg.wealthLabel,
    personalityTraits: [trait1, trait2],
    attributes: baseAttributes,
    relationships,
    educationLevel: 'None (Infancy)',
    occupation: 'Infant',
    energy: 3,
    maxEnergy: 3,
    isAlive: true,
    chronicle: [
      {
        id: `evt_birth_${charId}`,
        year: birthYear,
        age: 0,
        title: `Born into ${bg.title}`,
        description: `On ${birthDateLabel}, ${givenName} ${surname} drew first breath in ${settlement.name} (${province.name}, ${kingdom.name}). ${bg.description}`,
        category: 'birth',
      },
    ],
  };
}
