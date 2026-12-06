export interface Settlement {
  name: string;
  type: 'City' | 'Village';
  specialty: string;
  travelCostCoppers: number;
}

export interface Province {
  id: string;
  name: string;
  climate: string;
  economyFocus: string;
  settlements: Settlement[];
}

export interface Kingdom {
  id: string;
  name: string;
  epithet: string;
  rulerTitle: string;
  rulerName: string;
  capital: string;
  religion: string;
  majorFestival: string;
  lawNote: string;
  economySummary: string;
  provinces: Province[];
}

export const AETHORIA_WORLD = {
  worldName: 'Aethoria',
  eraName: 'Fourth Sun Dynasty',
  startingYear: 412,
  currencyNote: '100 Coppers (c) = 1 Silver (s) · 100 Silvers = 1 Sovereign (g)',
  seasons: ['Frostwake', 'Bloomtide', 'Suncrest', 'Harvestfall'],
} as const;

export const KINGDOMS: Kingdom[] = [
  {
    id: 'solvaris',
    name: 'Kingdom of Solvaris',
    epithet: 'Heartland of the Golden Throne',
    rulerTitle: 'High Sovereign',
    rulerName: 'Caelen V of House Aureon',
    capital: 'Solhaven',
    religion: 'Order of the Solar Lantern',
    majorFestival: 'Festival of First Light',
    lawNote: 'Imperial Civil Code & Triennial Merit Examinations',
    economySummary: 'Fertile river plains, grain estates, and imperial bureaucracy.',
    provinces: [
      {
        id: 'aurelian_vale',
        name: 'Aurelian Vale',
        climate: 'Temperate riverlands',
        economyFocus: 'Administration, academies, and estate grain',
        settlements: [
          {
            name: 'Solhaven',
            type: 'City',
            specialty: 'Grand Academy & Royal Court',
            travelCostCoppers: 80,
          },
          {
            name: 'Wheatmere',
            type: 'Village',
            specialty: 'Golden millet farms & village shrine',
            travelCostCoppers: 20,
          },
        ],
      },
      {
        id: 'riverwatch',
        name: 'Riverwatch',
        climate: 'Mild delta marshes',
        economyFocus: 'River barges, pottery, and reed paper',
        settlements: [
          {
            name: 'Fordbridge',
            type: 'City',
            specialty: 'Toll markets & bridge guilds',
            travelCostCoppers: 50,
          },
          {
            name: 'Reedbrook',
            type: 'Village',
            specialty: 'Fishing weirs & clay kilns',
            travelCostCoppers: 15,
          },
        ],
      },
    ],
  },
  {
    id: 'ironhelm',
    name: 'Duchy of Ironhelm',
    epithet: 'Bastion of the Northern Crags',
    rulerTitle: 'Grand Warden',
    rulerName: 'Torin Greymantle',
    capital: 'Anvilhold',
    religion: 'Reverence of the Hearthstone',
    majorFestival: 'Night of Forged Stars',
    lawNote: 'Warden Charter & Martial Honor Courts',
    economySummary: 'Iron mines, master smithies, timber, and border garrisons.',
    provinces: [
      {
        id: 'frostcrag',
        name: 'Frostcrag',
        climate: 'Crisp alpine highlands',
        economyFocus: 'Metallurgy, stone masonry, and garrison training',
        settlements: [
          {
            name: 'Anvilhold',
            type: 'City',
            specialty: 'Grand Foundry & Garrison Citadel',
            travelCostCoppers: 90,
          },
          {
            name: 'Stonehollow',
            type: 'Village',
            specialty: 'Quarries & highland herding',
            travelCostCoppers: 25,
          },
        ],
      },
      {
        id: 'pinehearth',
        name: 'Pinehearth',
        climate: 'Cool timbered valleys',
        economyFocus: 'Carpentry, furs, and bowmaking',
        settlements: [
          {
            name: 'Timberwatch',
            type: 'City',
            specialty: 'Lumber Guild & Ranger Hall',
            travelCostCoppers: 60,
          },
          {
            name: 'Oakhaven',
            type: 'Village',
            specialty: 'Charcoal burners & woodland hunts',
            travelCostCoppers: 20,
          },
        ],
      },
    ],
  },
  {
    id: 'thalassia',
    name: 'League of Thalassia',
    epithet: 'Free Ports of the Eastern Sea',
    rulerTitle: 'First Archon',
    rulerName: 'Seraphina Velis',
    capital: 'Port Vesper',
    religion: 'Tidekeepers Covenant',
    majorFestival: 'Lantern Tide Regatta',
    lawNote: 'Maritime Guild Compact & Contract Tribunals',
    economySummary: 'Sea caravans, spice houses, shipwrights, and merchant banks.',
    provinces: [
      {
        id: 'saffron_bay',
        name: 'Saffron Bay',
        climate: 'Breezy coastal sun',
        economyFocus: 'Maritime commerce, spice bazaars, and banking',
        settlements: [
          {
            name: 'Port Vesper',
            type: 'City',
            specialty: 'Grand Harbor & Caravan Exchange',
            travelCostCoppers: 85,
          },
          {
            name: 'Saltwick',
            type: 'Village',
            specialty: 'Salt pans & coastal fishing',
            travelCostCoppers: 20,
          },
        ],
      },
      {
        id: 'coral_reach',
        name: 'Coral Reach',
        climate: 'Warm southern straits',
        economyFocus: 'Pearl diving, glasswork, and tailoring',
        settlements: [
          {
            name: 'Lantern Cove',
            type: 'City',
            specialty: 'Jeweler Quarters & Dye Works',
            travelCostCoppers: 70,
          },
          {
            name: 'Shellcrest',
            type: 'Village',
            specialty: 'Net weavers & orchard coves',
            travelCostCoppers: 20,
          },
        ],
      },
    ],
  },
  {
    id: 'verdantia',
    name: 'Principality of Verdantia',
    epithet: 'Terraced Groves of Wisdom',
    rulerTitle: 'Arch-Sage',
    rulerName: 'Lorianne Thornwood',
    capital: 'Sagespire',
    religion: 'Harmony of the Living Root',
    majorFestival: 'Blossom Decree Week',
    lawNote: 'Council of Elders & Botanical Tithe Laws',
    economySummary: 'Silk weaving, medicinal herbs, orchards, and philosophy halls.',
    provinces: [
      {
        id: 'emerald_basin',
        name: 'Emerald Basin',
        climate: 'Humid terraced valleys',
        economyFocus: 'Silk looms, tea terraces, and fine weaving',
        settlements: [
          {
            name: 'Loomfield',
            type: 'City',
            specialty: 'Silk Exchange & Artisan Cloister',
            travelCostCoppers: 65,
          },
          {
            name: 'Mossbrook',
            type: 'Village',
            specialty: 'Rice terraces & herbal gardens',
            travelCostCoppers: 15,
          },
        ],
      },
      {
        id: 'moonpetal_hills',
        name: 'Moonpetal Hills',
        climate: 'Misty forested slopes',
        economyFocus: 'Apothecaries, libraries, and music halls',
        settlements: [
          {
            name: 'Sagespire',
            type: 'City',
            specialty: 'Hall of Scrolls & Medical Sanctuary',
            travelCostCoppers: 80,
          },
          {
            name: 'Dewdrop',
            type: 'Village',
            specialty: 'Root gatherers & mountain springs',
            travelCostCoppers: 20,
          },
        ],
      },
    ],
  },
];

export function getKingdomById(id: string): Kingdom {
  return KINGDOMS.find((k) => k.id === id) ?? KINGDOMS[0];
}

export function getProvinceById(kingdomId: string, provinceId: string) {
  const kingdom = getKingdomById(kingdomId);
  return kingdom.provinces.find((p) => p.id === provinceId) ?? kingdom.provinces[0];
}
