import { Character, SavedLifeSummary } from '@/types/game';

export declare function saveCharacterToDb(character: Character): Promise<void>;
export declare function listSavedLives(): Promise<SavedLifeSummary[]>;
export declare function loadCharacterById(id: string): Promise<Character | null>;
export declare function deleteSavedLifeById(id: string): Promise<void>;
export declare function clearAllSavedLives(): Promise<void>;
