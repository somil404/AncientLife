import * as SQLite from 'expo-sqlite';
import { getKingdomById } from '@/data/world';
import { Character, SavedLifeSummary } from '@/types/game';

const DB_NAME = 'ancientlife_aethoria.db';

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

async function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = await SQLite.openDatabaseAsync(DB_NAME);
      await db.execAsync(`
        PRAGMA journal_mode = WAL;
        CREATE TABLE IF NOT EXISTS saved_lives (
          id TEXT PRIMARY KEY NOT NULL,
          full_name TEXT NOT NULL,
          age INTEGER NOT NULL,
          social_class TEXT NOT NULL,
          occupation TEXT NOT NULL,
          kingdom_name TEXT NOT NULL,
          settlement_name TEXT NOT NULL,
          wealth INTEGER NOT NULL,
          is_alive INTEGER NOT NULL,
          state_json TEXT NOT NULL,
          updated_at INTEGER NOT NULL
        );
      `);
      return db;
    })();
  }
  return dbPromise;
}

export async function saveCharacterToDb(character: Character): Promise<void> {
  const db = await getDb();
  const kingdom = getKingdomById(character.kingdomId);
  const fullName = `${character.givenName} ${character.familyName}`;
  const updatedAt = Date.now();

  await db.runAsync(
    `INSERT OR REPLACE INTO saved_lives (
      id, full_name, age, social_class, occupation, kingdom_name,
      settlement_name, wealth, is_alive, state_json, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      character.id,
      fullName,
      character.age,
      character.socialClass,
      character.occupation,
      kingdom.name,
      character.settlementName,
      character.attributes.wealth,
      character.isAlive ? 1 : 0,
      JSON.stringify(character),
      updatedAt,
    ]
  );
}

export async function listSavedLives(): Promise<SavedLifeSummary[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<{
    id: string;
    full_name: string;
    age: number;
    social_class: SavedLifeSummary['socialClass'];
    occupation: string;
    kingdom_name: string;
    settlement_name: string;
    wealth: number;
    is_alive: number;
    updated_at: number;
  }>(
    `SELECT id, full_name, age, social_class, occupation, kingdom_name, settlement_name, wealth, is_alive, updated_at
     FROM saved_lives
     ORDER BY updated_at DESC`
  );

  return rows.map((r) => ({
    id: r.id,
    fullName: r.full_name,
    age: r.age,
    socialClass: r.social_class,
    occupation: r.occupation,
    kingdomName: r.kingdom_name,
    settlementName: r.settlement_name,
    wealth: r.wealth,
    isAlive: r.is_alive === 1,
    updatedAt: r.updated_at,
  }));
}

export async function loadCharacterById(id: string): Promise<Character | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ state_json: string }>(
    `SELECT state_json FROM saved_lives WHERE id = ?`,
    [id]
  );
  if (!row) return null;
  return JSON.parse(row.state_json) as Character;
}

export async function deleteSavedLifeById(id: string): Promise<void> {
  const db = await getDb();
  await db.runAsync(`DELETE FROM saved_lives WHERE id = ?`, [id]);
}

export async function clearAllSavedLives(): Promise<void> {
  const db = await getDb();
  await db.runAsync(`DELETE FROM saved_lives`);
}
