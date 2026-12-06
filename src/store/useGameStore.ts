import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import {
  clearAllSavedLives,
  deleteSavedLifeById,
  listSavedLives,
  loadCharacterById,
  saveCharacterToDb,
} from '@/database/db';
import { getLifeStage } from '@/game/aging/lifeStage';
import {
  GenerateCharacterOptions,
  generateNewCharacter,
} from '@/game/character/generator';
import { getYearlyFlavorLine, rollYearlyEvent } from '@/game/events/eventEngine';
import {
  AttributeKey,
  Character,
  ChronicleEntry,
  EventChoice,
  GameSettings,
  PendingEvent,
  SavedLifeSummary,
} from '@/types/game';

const SETTINGS_STORAGE_KEY = 'ancientlife_settings_v1';

const DEFAULT_SETTINGS: GameSettings = {
  hapticsEnabled: true,
  autoSaveEnabled: true,
  detailedChronicle: true,
};

function clamp(val: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

interface GameStoreState {
  initialized: boolean;
  character: Character | null;
  pendingDraft: Character | null;
  pendingEvent: PendingEvent | null;
  savedLives: SavedLifeSummary[];
  settings: GameSettings;
  lastFeedback: string | null;

  initializeApp: () => Promise<void>;
  refreshSavedLives: () => Promise<void>;
  createDraftLife: (options?: GenerateCharacterOptions) => Character;
  confirmBirth: () => Promise<void>;
  loadLife: (id: string) => Promise<boolean>;
  deleteLife: (id: string) => Promise<void>;
  resetAllData: () => Promise<void>;
  updateSettings: (partial: Partial<GameSettings>) => Promise<void>;

  // Core playable actions
  advanceYear: () => Promise<void>;
  resolveEventChoice: (choice: EventChoice) => Promise<void>;
  performBasicActivity: (activityId: 'rest' | 'study' | 'exercise' | 'chores') => Promise<void>;
  interactWithRelation: (relationId: string, action: 'talk' | 'gift') => Promise<void>;
  travelToSettlement: (
    kingdomId: string,
    provinceId: string,
    settlementName: string,
    settlementType: 'City' | 'Village',
    costCoppers: number
  ) => Promise<void>;
  clearFeedback: () => void;
}

export const useGameStore = create<GameStoreState>((set, get) => ({
  initialized: false,
  character: null,
  pendingDraft: null,
  pendingEvent: null,
  savedLives: [],
  settings: DEFAULT_SETTINGS,
  lastFeedback: null,

  initializeApp: async () => {
    try {
      const rawSettings = await AsyncStorage.getItem(SETTINGS_STORAGE_KEY);
      const settings: GameSettings = rawSettings
        ? { ...DEFAULT_SETTINGS, ...JSON.parse(rawSettings) }
        : DEFAULT_SETTINGS;
      const savedLives = await listSavedLives();
      set({ initialized: true, settings, savedLives });
    } catch {
      set({ initialized: true, savedLives: [] });
    }
  },

  refreshSavedLives: async () => {
    const savedLives = await listSavedLives();
    set({ savedLives });
  },

  createDraftLife: (options) => {
    const draft = generateNewCharacter(options);
    set({ pendingDraft: draft });
    return draft;
  },

  confirmBirth: async () => {
    const draft = get().pendingDraft;
    if (!draft) return;
    await saveCharacterToDb(draft);
    const savedLives = await listSavedLives();
    set({
      character: draft,
      pendingDraft: null,
      savedLives,
      lastFeedback: `Welcome to Aethoria, ${draft.givenName} ${draft.familyName}.`,
    });
  },

  loadLife: async (id) => {
    const loaded = await loadCharacterById(id);
    if (!loaded) return false;
    set({ character: loaded, pendingDraft: null, lastFeedback: null });
    return true;
  },

  deleteLife: async (id) => {
    await deleteSavedLifeById(id);
    const savedLives = await listSavedLives();
    const current = get().character;
    set({
      savedLives,
      character: current?.id === id ? null : current,
    });
  },

  resetAllData: async () => {
    await clearAllSavedLives();
    set({ savedLives: [], character: null, pendingDraft: null });
  },

  updateSettings: async (partial) => {
    const next = { ...get().settings, ...partial };
    set({ settings: next });
    await AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next));
  },

  advanceYear: async () => {
    const char = get().character;
    if (!char || !char.isAlive) return;

    const nextAge = char.age + 1;
    const nextYear = char.currentYear + 1;
    const prevStage = getLifeStage(char.age);
    const nextStage = getLifeStage(nextAge);

    const newEntries: ChronicleEntry[] = [];

    // Update relationships age
    const updatedRelations = char.relationships.map((rel) => ({
      ...rel,
      age: rel.isAlive ? rel.age + 1 : rel.age,
      occupation:
        rel.role === 'sibling' && rel.age + 1 >= 18 && rel.occupation === 'Child'
          ? 'Apprentice'
          : rel.occupation,
    }));

    // Stage transition milestone
    let educationLevel = char.educationLevel;
    let occupation = char.occupation;
    let maxEnergy = char.maxEnergy;

    if (prevStage.id !== nextStage.id) {
      if (nextStage.id === 'primary_education') {
        educationLevel = 'Village & Primary Studies';
        occupation = 'Young Pupil';
        maxEnergy = 4;
      } else if (nextStage.id === 'adolescence') {
        educationLevel = 'Intermediate Studies';
        occupation = 'Senior Student';
        maxEnergy = 5;
      } else if (nextStage.id === 'young_adulthood') {
        educationLevel = 'Completed Youth Schooling';
        occupation =
          char.backgroundId === 'farming'
            ? 'Farmhand'
            : char.backgroundId === 'artisan'
              ? 'Guild Apprentice'
              : char.backgroundId === 'scholar'
                ? 'Junior Scribe'
                : 'Unassigned Youth';
        maxEnergy = 5;
      } else if (nextStage.id === 'old_age') {
        maxEnergy = 4;
      }

      newEntries.push({
        id: `evt_stage_${nextYear}_${nextAge}`,
        year: nextYear,
        age: nextAge,
        title: `Entered ${nextStage.label}`,
        description: nextStage.summary,
        category: 'milestone',
      });
    } else {
      newEntries.push({
        id: `evt_year_${nextYear}_${nextAge}`,
        year: nextYear,
        age: nextAge,
        title: `Year ${nextYear}`,
        description: getYearlyFlavorLine(nextAge),
        category: 'world',
      });
    }

    // Subtle age-related natural drift
    const nextAttrs = {
      ...char.attributes,
      health:
        nextAge > 60
          ? clamp(char.attributes.health - Math.floor(Math.random() * 4 + 1))
          : clamp(char.attributes.health + (char.attributes.health < 75 ? 1 : 0)),
      happiness: clamp(char.attributes.happiness + (Math.random() > 0.5 ? 1 : -1)),
    };

    const updated: Character = {
      ...char,
      age: nextAge,
      currentYear: nextYear,
      educationLevel,
      occupation,
      maxEnergy,
      energy: maxEnergy,
      attributes: nextAttrs,
      relationships: updatedRelations,
      chronicle: [...newEntries, ...char.chronicle].slice(0, 80),
    };

    const nextEvent = rollYearlyEvent(updated);

    set({
      character: updated,
      pendingEvent: nextEvent,
      lastFeedback: `Turned ${nextAge} (${nextStage.label}).`,
    });

    if (get().settings.autoSaveEnabled) {
      await saveCharacterToDb(updated);
      const savedLives = await listSavedLives();
      set({ savedLives });
    }
  },

  resolveEventChoice: async (choice) => {
    const char = get().character;
    const evt = get().pendingEvent;
    if (!char || !evt) {
      set({ pendingEvent: null });
      return;
    }

    const nextAttrs = { ...char.attributes };
    if (choice.effects) {
      for (const [key, delta] of Object.entries(choice.effects)) {
        if (typeof delta !== 'number') continue;
        if (key === 'wealth') {
          nextAttrs.wealth = Math.max(0, nextAttrs.wealth + delta);
        } else {
          const attrKey = key as AttributeKey;
          nextAttrs[attrKey] = clamp(nextAttrs[attrKey] + delta);
        }
      }
    }

    const entry: ChronicleEntry = {
      id: `evt_choice_${Date.now()}`,
      year: char.currentYear,
      age: char.age,
      title: evt.title,
      description: choice.outcomeText,
      category: evt.category,
    };

    const updated: Character = {
      ...char,
      attributes: nextAttrs,
      chronicle: [entry, ...char.chronicle].slice(0, 80),
    };

    set({
      character: updated,
      pendingEvent: null,
      lastFeedback: choice.outcomeText,
    });

    if (get().settings.autoSaveEnabled) {
      await saveCharacterToDb(updated);
      const savedLives = await listSavedLives();
      set({ savedLives });
    }
  },

  performBasicActivity: async (activityId) => {
    const char = get().character;
    if (!char || !char.isAlive) return;
    if (char.energy <= 0) {
      set({ lastFeedback: 'You are out of energy this year. Advance to the next year.' });
      return;
    }

    const attrs = { ...char.attributes };
    let title = '';
    let description = '';

    if (activityId === 'rest') {
      attrs.health = clamp(attrs.health + 4);
      attrs.happiness = clamp(attrs.happiness + 5);
      title = 'Rested & Recovered';
      description = 'Took quiet time at home, restoring vigor and peace of mind.';
    } else if (activityId === 'study') {
      if (char.age < 5) {
        set({ lastFeedback: 'Too young for formal study. Wait until age 5 or 6.' });
        return;
      }
      attrs.intelligence = clamp(attrs.intelligence + 3);
      attrs.discipline = clamp(attrs.discipline + 2);
      title = 'Studied Scrolls';
      description = 'Practiced writing, sums, and Aethorian history by lamplight.';
    } else if (activityId === 'exercise') {
      if (char.age < 4) {
        set({ lastFeedback: 'Too young for physical training.' });
        return;
      }
      attrs.strength = clamp(attrs.strength + 3);
      attrs.health = clamp(attrs.health + 2);
      title = 'Physical Conditioning';
      description = 'Trained outdoors, building endurance and steadier footing.';
    } else if (activityId === 'chores') {
      if (char.age < 6) {
        set({ lastFeedback: 'Too young for household work.' });
        return;
      }
      const wage = 12 + Math.floor(attrs.strength / 10);
      attrs.wealth += wage;
      attrs.discipline = clamp(attrs.discipline + 2);
      title = 'Earned Coin from Labor';
      description = `Assisted around ${char.settlementName} and earned ${wage} coppers.`;
    }

    const entry: ChronicleEntry = {
      id: `evt_act_${Date.now()}`,
      year: char.currentYear,
      age: char.age,
      title,
      description,
      category: 'activity',
    };

    const updated: Character = {
      ...char,
      energy: char.energy - 1,
      attributes: attrs,
      chronicle: [entry, ...char.chronicle].slice(0, 60),
    };

    set({ character: updated, lastFeedback: `${title}: ${description}` });
    if (get().settings.autoSaveEnabled) {
      await saveCharacterToDb(updated);
    }
  },

  interactWithRelation: async (relationId, action) => {
    const char = get().character;
    if (!char) return;
    if (char.energy <= 0) {
      set({ lastFeedback: 'No energy left this year. Advance year to continue.' });
      return;
    }

    const target = char.relationships.find((r) => r.id === relationId);
    if (!target) return;

    const attrs = { ...char.attributes };
    let affectionGain = 4;
    let trustGain = 3;
    let feedback = '';

    if (action === 'gift') {
      const giftCost = 15;
      if (attrs.wealth < giftCost) {
        set({ lastFeedback: `You need ${giftCost}c to buy a thoughtful gift.` });
        return;
      }
      attrs.wealth -= giftCost;
      affectionGain = 9;
      trustGain = 5;
      feedback = `Gifted a small keepsake to ${target.name} (-${giftCost}c).`;
    } else {
      attrs.charisma = clamp(attrs.charisma + 1);
      attrs.happiness = clamp(attrs.happiness + 2);
      feedback = `Shared a warm conversation with ${target.name}.`;
    }

    const updatedRelations = char.relationships.map((r) =>
      r.id === relationId
        ? {
            ...r,
            affection: clamp(r.affection + affectionGain),
            trust: clamp(r.trust + trustGain),
            lastInteractionYear: char.currentYear,
          }
        : r
    );

    const entry: ChronicleEntry = {
      id: `evt_rel_${Date.now()}`,
      year: char.currentYear,
      age: char.age,
      title: action === 'gift' ? `Gift for ${target.name}` : `Spoke with ${target.name}`,
      description: feedback,
      category: 'family',
    };

    const updated: Character = {
      ...char,
      energy: char.energy - 1,
      attributes: attrs,
      relationships: updatedRelations,
      chronicle: [entry, ...char.chronicle].slice(0, 60),
    };

    set({ character: updated, lastFeedback: feedback });
    if (get().settings.autoSaveEnabled) {
      await saveCharacterToDb(updated);
    }
  },

  travelToSettlement: async (
    kingdomId,
    provinceId,
    settlementName,
    settlementType,
    costCoppers
  ) => {
    const char = get().character;
    if (!char) return;

    if (char.age < 12) {
      set({ lastFeedback: 'You are too young to travel between regions alone (Age 12+).' });
      return;
    }
    if (char.settlementName === settlementName) {
      set({ lastFeedback: `You are already in ${settlementName}.` });
      return;
    }
    if (char.energy <= 0) {
      set({ lastFeedback: 'You have no energy left this year to travel.' });
      return;
    }
    if (char.attributes.wealth < costCoppers) {
      set({ lastFeedback: `Travel to ${settlementName} costs ${costCoppers}c.` });
      return;
    }

    const entry: ChronicleEntry = {
      id: `evt_travel_${Date.now()}`,
      year: char.currentYear,
      age: char.age,
      title: `Journeyed to ${settlementName}`,
      description: `Traveled by road and river to ${settlementName} (${settlementType}), spending ${costCoppers}c on passage.`,
      category: 'world',
    };

    const updated: Character = {
      ...char,
      kingdomId,
      provinceId,
      settlementName,
      settlementType,
      energy: char.energy - 1,
      attributes: {
        ...char.attributes,
        wealth: char.attributes.wealth - costCoppers,
      },
      chronicle: [entry, ...char.chronicle].slice(0, 60),
    };

    set({ character: updated, lastFeedback: `Arrived in ${settlementName}.` });
    if (get().settings.autoSaveEnabled) {
      await saveCharacterToDb(updated);
      const savedLives = await listSavedLives();
      set({ savedLives });
    }
  },

  clearFeedback: () => set({ lastFeedback: null }),
}));
