import { Character, ChronicleCategory, PendingEvent } from '@/types/game';

interface EventTemplate {
  id: string;
  minAge: number;
  maxAge: number;
  category: ChronicleCategory;
  title: string;
  description: (c: Character) => string;
  choices: PendingEvent['choices'];
}

const EVENT_TEMPLATES: EventTemplate[] = [
  {
    id: 'child_market_stall',
    minAge: 2,
    maxAge: 5,
    category: 'family',
    title: 'Market Day Wonder',
    description: (c) =>
      `Your mother carries you past a bright spice stall in ${c.settlementName}. A wooden spinning top catches your eye.`,
    choices: [
      {
        id: 'smile',
        label: 'Smile politely at the merchant',
        outcomeText: 'Charmed by your manners, the merchant gifted you the painted top.',
        effects: { charisma: 3, happiness: 5 },
      },
      {
        id: 'grab',
        label: 'Reach out and grab it',
        outcomeText: 'Your mother gently scolded you and taught you patience.',
        effects: { discipline: 2, happiness: -2 },
      },
    ],
  },
  {
    id: 'child_stray_pup',
    minAge: 3,
    maxAge: 7,
    category: 'activity',
    title: 'Stray Hound at the Gate',
    description: () =>
      'A muddy, shivering puppy followed you home from the village well.',
    choices: [
      {
        id: 'feed',
        label: 'Share part of your supper',
        outcomeText: 'The loyal pup warmed your feet all winter and lifted your spirits.',
        effects: { happiness: 6, health: 2 },
      },
      {
        id: 'shoo',
        label: 'Leave it outside the courtyard',
        outcomeText: 'You obeyed household rules and kept the larder stocked.',
        effects: { discipline: 3 },
      },
    ],
  },
  {
    id: 'school_ink_blots',
    minAge: 6,
    maxAge: 11,
    category: 'education',
    title: 'The Strict Scribe',
    description: () =>
      'Your instructor caught another pupil spilling ink across the class scroll and blames the nearest desk—yours.',
    choices: [
      {
        id: 'truth',
        label: 'Speak up calmly and explain',
        outcomeText: 'The master respected your composure and praised your neat script.',
        effects: { charisma: 2, intelligence: 2, reputation: 2 },
      },
      {
        id: 'accept',
        label: 'Accept the chore quietly',
        outcomeText: 'You scrubbed the stone floor without complaint, earning quiet respect.',
        effects: { discipline: 4, happiness: -2 },
      },
      {
        id: 'retort',
        label: 'Argue loudly in front of everyone',
        outcomeText: 'You stood your ground, though the master assigned extra copying lines.',
        effects: { reputation: -2, strength: 1, intelligence: 1 },
      },
    ],
  },
  {
    id: 'school_river_race',
    minAge: 7,
    maxAge: 13,
    category: 'activity',
    title: 'Riverbank Challenge',
    description: () =>
      'Older youths challenge you to swim across the narrow millstream before sunset.',
    choices: [
      {
        id: 'swim',
        label: 'Accept the race',
        outcomeText: 'You fought the cold current and touched the far bank breathless but proud.',
        effects: { strength: 4, health: 2, reputation: 3 },
      },
      {
        id: 'refuse',
        label: 'Decline and watch from shore',
        outcomeText: 'You avoided the icy water and stayed safe from cramps.',
        effects: { intelligence: 2, health: 1 },
      },
    ],
  },
  {
    id: 'teen_apprentice_offer',
    minAge: 12,
    maxAge: 17,
    category: 'career',
    title: 'Workshop Trial',
    description: (c) =>
      `A local craftsman in ${c.settlementName} offers copper if you haul timber and sort tools for a season.`,
    choices: [
      {
        id: 'work',
        label: 'Take the seasonal labor (+30c)',
        outcomeText: 'Your shoulders ached, yet you brought home 30 coppers and practical skill.',
        effects: { wealth: 30, strength: 3, discipline: 3 },
      },
      {
        id: 'study',
        label: 'Decline and focus on books',
        outcomeText: 'You kept your evenings free for Aethorian histories and sums.',
        effects: { intelligence: 4, creativity: 2 },
      },
    ],
  },
  {
    id: 'teen_festival_lanterns',
    minAge: 13,
    maxAge: 21,
    category: 'world',
    title: 'Lantern Festival Night',
    description: () =>
      'Paper lanterns drift above the town square while musicians play into the warm dusk.',
    choices: [
      {
        id: 'mingle',
        label: 'Join the dancing and converse',
        outcomeText: 'You made lively acquaintances beneath the golden lanterns.',
        effects: { charisma: 4, happiness: 6, appearance: 1 },
      },
      {
        id: 'poetry',
        label: 'Enter the riddle & verse booth (10c)',
        outcomeText: 'Your clever couplets drew cheers from passing scholars.',
        effects: { creativity: 4, reputation: 3, wealth: -10 },
      },
    ],
  },
  {
    id: 'adult_caravan_share',
    minAge: 18,
    maxAge: 55,
    category: 'career',
    title: 'Caravan Venture',
    description: () =>
      'A seasoned factor invites you to pool coin into a spice wagon bound for the coast.',
    choices: [
      {
        id: 'invest',
        label: 'Invest 50 coppers',
        outcomeText: 'The wagon returned safely with saffron and silver—you cleared +95c!',
        effects: { wealth: 95, luck: 2, socialStatus: 1 },
      },
      {
        id: 'negotiate',
        label: 'Offer advice instead of coin',
        outcomeText: 'He valued your sharp ledger sense and paid a small finder’s fee (+25c).',
        effects: { wealth: 25, intelligence: 2, charisma: 2 },
      },
      {
        id: 'pass',
        label: 'Keep your purse closed',
        outcomeText: 'You avoided the road risk and kept your savings intact.',
        effects: { discipline: 1 },
      },
    ],
  },
  {
    id: 'adult_fever_season',
    minAge: 14,
    maxAge: 80,
    category: 'health',
    title: 'Autumn Chill',
    description: () =>
      'A heavy damp fog settles over the valley, leaving you feverish and weary.',
    choices: [
      {
        id: 'physician',
        label: 'Pay an herbalist for tonic (25c)',
        outcomeText: 'Bitter root tea broke the fever within three days.',
        effects: { wealth: -25, health: 5 },
      },
      {
        id: 'rest_it_out',
        label: 'Rest beside the hearth',
        outcomeText: 'You recovered slowly, though the illness drained your strength.',
        effects: { health: -6, happiness: -3 },
      },
    ],
  },
  {
    id: 'adult_magistrate_dispute',
    minAge: 20,
    maxAge: 65,
    category: 'world',
    title: 'Boundary Stone Dispute',
    description: () =>
      'Two neighbors ask you to witness a bitter quarrel over an orchard boundary stone.',
    choices: [
      {
        id: 'mediate',
        label: 'Propose a fair split of the harvest',
        outcomeText: 'Both households praised your wisdom across the quarter.',
        effects: { reputation: 5, charisma: 3, socialStatus: 2 },
      },
      {
        id: 'stay_out',
        label: 'Refuse to get involved',
        outcomeText: 'You avoided making an enemy, though the quarrel lingered.',
        effects: { happiness: 1 },
      },
    ],
  },
  {
    id: 'elder_mentor_youth',
    minAge: 46,
    maxAge: 95,
    category: 'family',
    title: 'Passing on Wisdom',
    description: () =>
      'A wide-eyed apprentice asks you to recount how Aethoria looked in your youth.',
    choices: [
      {
        id: 'teach',
        label: 'Spend the afternoon teaching them',
        outcomeText: 'Sharing your hard-earned lessons brought deep peace and respect.',
        effects: { happiness: 6, reputation: 4 },
      },
      {
        id: 'write',
        label: 'Dictate notes for your family scroll',
        outcomeText: 'Your family history grew richer by another generation of memory.',
        effects: { intelligence: 2, creativity: 3 },
      },
    ],
  },
];

const FLAVOR_LINES_BY_STAGE: { maxAge: number; lines: string[] }[] = [
  {
    maxAge: 5,
    lines: [
      'You chased wooden hoops across the courtyard until dusk.',
      'Your mother hummed ancient lullabies while mending tunics.',
      'You learned the names of every season in Aethoria.',
    ],
  },
  {
    maxAge: 17,
    lines: [
      'You spent crisp mornings memorizing Aethorian proverbs and sums.',
      'Neighbors remarked how quickly you were growing.',
      'You helped carry fresh water from the town fountain.',
    ],
  },
  {
    maxAge: 45,
    lines: [
      'Caravan bells rang through the main gate as trade picked up.',
      'You attended the seasonal lantern gathering in the square.',
      'A calm year of steady work and quiet evenings passed.',
    ],
  },
  {
    maxAge: 120,
    lines: [
      'You enjoyed warm tea on the porch watching the seasons turn.',
      'Younger townsfolk greeted you with respectful bows.',
      'Autumn rains pattered softly over the tiled roofs.',
    ],
  },
];

export function rollYearlyEvent(character: Character): PendingEvent | null {
  const eligible = EVENT_TEMPLATES.filter(
    (e) => character.age >= e.minAge && character.age <= e.maxAge
  );
  if (eligible.length === 0) return null;

  // ~65% chance of an interactive choice event each year so gameplay feels lively
  if (Math.random() > 0.65) return null;

  const picked = eligible[Math.floor(Math.random() * eligible.length)];
  return {
    id: `${picked.id}_${character.currentYear}`,
    title: picked.title,
    description: picked.description(character),
    category: picked.category,
    choices: picked.choices,
  };
}

export function getYearlyFlavorLine(age: number): string {
  const bucket =
    FLAVOR_LINES_BY_STAGE.find((b) => age <= b.maxAge) ??
    FLAVOR_LINES_BY_STAGE[FLAVOR_LINES_BY_STAGE.length - 1];
  return bucket.lines[Math.floor(Math.random() * bucket.lines.length)];
}
