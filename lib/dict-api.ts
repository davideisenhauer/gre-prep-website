// =============================================================================
// FREE DICTIONARY API CLIENT
// Source: https://dictionaryapi.dev/ — free, no API key, no rate limit stated.
// We use this to enrich vocabulary words with live definitions, phonetics,
// and example sentences. All data is cached in sessionStorage to avoid
// redundant requests. Network failures degrade gracefully.
// =============================================================================

export interface DictPhonetic {
  text?: string;
  audio?: string;
}

export interface DictDefinition {
  definition: string;
  example?: string;
  synonyms: string[];
  antonyms: string[];
}

export interface DictMeaning {
  partOfSpeech: string;
  definitions: DictDefinition[];
  synonyms: string[];
  antonyms: string[];
}

export interface DictEntry {
  word: string;
  phonetic?: string;
  phonetics: DictPhonetic[];
  meanings: DictMeaning[];
  sourceUrls?: string[];
}

export type DictResult =
  | { ok: true; entries: DictEntry[] }
  | { ok: false; error: string };

const BASE = "https://api.dictionaryapi.dev/api/v2/entries/en";
const CACHE_PREFIX = "dict-cache-v1:";

function cacheGet(word: string): DictResult | null {
  if (typeof sessionStorage === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(CACHE_PREFIX + word.toLowerCase());
    return raw ? (JSON.parse(raw) as DictResult) : null;
  } catch {
    return null;
  }
}

function cacheSet(word: string, result: DictResult): void {
  if (typeof sessionStorage === "undefined") return;
  try {
    sessionStorage.setItem(CACHE_PREFIX + word.toLowerCase(), JSON.stringify(result));
  } catch {
    // Storage full — ignore
  }
}

export async function lookupWord(word: string): Promise<DictResult> {
  const cached = cacheGet(word);
  if (cached) return cached;

  try {
    const res = await fetch(`${BASE}/${encodeURIComponent(word.toLowerCase())}`);
    if (!res.ok) {
      const result: DictResult = {
        ok: false,
        error: res.status === 404 ? `No entry found for "${word}"` : `API error ${res.status}`,
      };
      cacheSet(word, result);
      return result;
    }
    const data = (await res.json()) as DictEntry[];
    const result: DictResult = { ok: true, entries: data };
    cacheSet(word, result);
    return result;
  } catch (err) {
    const result: DictResult = {
      ok: false,
      error: "Network error — check your connection.",
    };
    return result;
  }
}

// Pull the "best" phonetic audio URL from entries
export function getBestAudio(entries: DictEntry[]): string | null {
  for (const entry of entries) {
    for (const p of entry.phonetics) {
      if (p.audio && p.audio.length > 0) {
        // API sometimes returns protocol-relative URLs
        return p.audio.startsWith("//") ? "https:" + p.audio : p.audio;
      }
    }
  }
  return null;
}

// Pull the best phonetic text
export function getBestPhonetic(entries: DictEntry[]): string | null {
  for (const entry of entries) {
    if (entry.phonetic) return entry.phonetic;
    for (const p of entry.phonetics) {
      if (p.text) return p.text;
    }
  }
  return null;
}

// Get the first example sentence from any definition
export function getFirstExample(entries: DictEntry[]): string | null {
  for (const entry of entries) {
    for (const meaning of entry.meanings) {
      for (const def of meaning.definitions) {
        if (def.example) return def.example;
      }
    }
  }
  return null;
}
