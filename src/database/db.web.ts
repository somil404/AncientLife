import AsyncStorage from '@react-native-async-storage/async-storage';
import { getKingdomById } from '@/data/world';
import { Character, SavedLifeSummary } from '@/types/game';

const SAVED_LIVES_KEY = 'ancientlife_saved_lives_v1';

interface StoredRecord {
  summary: SavedLifeSummary;
  character: Character;
}

async function readStore(): Promise<Record<string, StoredRecord>> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = await AsyncStorage.getItem(SAVED_LIVES_KEY);
    return raw ? (JSON.parse(raw) as Record<string, StoredRecord>) : {};
  } catch {
    return {};
  }
}

async function writeStore(data: Record<string, StoredRecord>): Promise<void> {
  if (typeof window === 'undefined') return;
  await AsyncStorage.setItem(SAVED_LIVES_KEY, JSON.stringify(data));
}

export async function saveCharacterToDb(character: Character): Promise<void> {
  const store = await readStore();
  const kingdom = getKingdomById(character.kingdomId);
  const fullName = `${character.givenName} ${character.familyName}`;
  const updatedAt = Date.now();

  store[character.id] = {
    summary: {
      id: character.id,
      fullName,
      age: character.age,
      socialClass: character.socialClass,
      occupation: character.occupation,
      kingdomName: kingdom.name,
      settlementName: character.settlementName,
      wealth: character.attributes.wealth,
      isAlive: character.isAlive,
      updatedAt,
    },
    character,
  };

  await writeStore(store);
}

export async function listSavedLives(): Promise<SavedLifeSummary[]> {
  const store = await readStore();
  return Object.values(store)
    .map((entry) => entry.summary)
    .sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function loadCharacterById(id: string): Promise<Character | null> {
  const store = await readStore();
  return store[id]?.character ?? null;
}

export async function deleteSavedLifeById(id: string): Promise<void> {
  const store = await readStore();
  delete store[id];
  await writeStore(store);
}

export async function clearAllSavedLives(): Promise<void> {
  if (typeof window === 'undefined') return;
  await AsyncStorage.removeItem(SAVED_LIVES_KEY);
}
