"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Search, BookOpen, Layers, Star, ArrowRight } from "lucide-react";
import { VOCAB_LIST, getWordOfTheDay, type VocabWord } from "@/lib/vocab";
import { lookupWord, getBestPhonetic, getBestAudio } from "@/lib/dict-api";
import { getFlashcardStats } from "@/lib/flashcards";

const ALL_TAGS = Array.from(
  new Set(VOCAB_LIST.flatMap((w) => w.tags))
).sort();

const DIFF_COLORS: Record<string, string> = {
  easy: "badge badge-verbal",
  medium: "badge badge-quant",
  hard: "badge badge-writing",
};

function WordCard({ word, onSelect }: { word: VocabWord; onSelect: (w: VocabWord) => void }) {
  return (
    <button
      onClick={() => onSelect(word)}
      className="editorial-card p-4 text-left w-full hover:border-accent/40 transition-colors group"
    >
      <div className="flex items-baseline justify-between mb-1">
        <span className="display text-lg text-ink-900 group-hover:text-accent transition-colors">
          {word.word}
        </span>
        <span className={DIFF_COLORS[word.difficulty]}>{word.difficulty}</span>
      </div>
      <div className="text-xs text-ink-500 italic mb-1">{word.partOfSpeech}</div>
      <div className="text-sm text-ink-700 leading-snug line-clamp-2">{word.definition}</div>
    </button>
  );
}

function WordDetail({ word, onClose }: { word: VocabWord; onClose: () => void }) {
  const [apiData, setApiData] = useState<{ phonetic: string | null; audio: string | null; example: string | null } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    lookupWord(word.word).then((result) => {
      if (cancelled) return;
      if (result.ok) {
        setApiData({
          phonetic: getBestPhonetic(result.entries),
          audio: getBestAudio(result.entries),
          example: result.entries[0]?.meanings[0]?.definitions[0]?.example ?? null,
        });
      } else {
        setApiData({ phonetic: null, audio: null, example: null });
      }
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, [word.word]);

  function playAudio() {
    if (apiData?.audio) {
      const a = new Audio(apiData.audio);
      a.play().catch(() => {});
    }
  }

  return (
    <div className="editorial-card p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-baseline gap-3 flex-wrap">
            <h2 className="display text-3xl text-ink-900">{word.word}</h2>
            <span className={DIFF_COLORS[word.difficulty]}>{word.difficulty}</span>
            <span className="text-sm text-ink-500 italic">{word.partOfSpeech}</span>
          </div>
          {loading ? (
            <div className="text-xs text-ink-400 mt-1">Loading pronunciation…</div>
          ) : apiData?.phonetic ? (
            <div className="flex items-center gap-2 mt-1">
              <span className="mono text-ink-500 text-sm">{apiData.phonetic}</span>
              {apiData.audio && (
                <button
                  onClick={playAudio}
                  className="text-xs text-accent hover:underline"
                >
                  ▶ play
                </button>
              )}
            </div>
          ) : null}
        </div>
        <button
          onClick={onClose}
          className="text-ink-400 hover:text-ink-900 text-xl leading-none"
        >
          ×
        </button>
      </div>

      <div className="mb-4">
        <div className="text-xs uppercase tracking-wider text-ink-400 mb-1">Definition</div>
        <p className="text-ink-800 leading-relaxed">{word.definition}</p>
      </div>

      <div className="mb-4">
        <div className="text-xs uppercase tracking-wider text-ink-400 mb-1">Example</div>
        <p className="text-ink-700 italic leading-relaxed">{word.exampleSentence}</p>
        {!loading && apiData?.example && apiData.example !== word.exampleSentence && (
          <p className="text-ink-600 italic leading-relaxed mt-1 text-sm">
            <span className="text-ink-400 not-italic">Dictionary: </span>
            {apiData.example}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div className="text-xs uppercase tracking-wider text-ink-400 mb-1">Synonyms</div>
          <div className="flex flex-wrap gap-1">
            {word.synonyms.map((s) => (
              <span key={s} className="text-xs bg-ink-100 text-ink-700 px-2 py-0.5 rounded">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-ink-400 mb-1">Antonyms</div>
          <div className="flex flex-wrap gap-1">
            {word.antonyms.map((s) => (
              <span key={s} className="text-xs bg-ink-100 text-ink-700 px-2 py-0.5 rounded">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1 mb-5">
        {word.tags.map((t) => (
          <span key={t} className="text-xs text-accent bg-accent/10 px-2 py-0.5 rounded">
            {t}
          </span>
        ))}
      </div>

      <div className="text-xs text-ink-400 border-t border-ink-100 pt-3">
        Pronunciation data via{" "}
        <a href="https://dictionaryapi.dev" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
          dictionaryapi.dev
        </a>{" "}
        (Free Dictionary API, no key required).
      </div>
    </div>
  );
}

export default function VocabPage() {
  const [mounted, setMounted] = useState(false);
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<"all" | "easy" | "medium" | "hard">("all");
  const [tag, setTag] = useState("all");
  const [selected, setSelected] = useState<VocabWord | null>(null);
  const [stats, setStats] = useState({ totalLearned: 0, dueToday: 0, masteredCount: 0 });

  const wordOfDay = getWordOfTheDay();

  useEffect(() => {
    const s = getFlashcardStats(VOCAB_LIST.map((w) => w.word));
    setStats(s);
    setMounted(true);
  }, []);

  const filtered = useMemo(() => {
    return VOCAB_LIST.filter((w) => {
      if (difficulty !== "all" && w.difficulty !== difficulty) return false;
      if (tag !== "all" && !w.tags.includes(tag)) return false;
      if (search && !w.word.toLowerCase().includes(search.toLowerCase()) &&
          !w.definition.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [search, difficulty, tag]);

  return (
    <div className="px-6 py-12 md:py-16">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8 fade-up">
          <Link href="/learn" className="text-sm text-ink-500 hover:text-accent transition-colors">
            ← All modules
          </Link>
          <div className="deco-num mt-4 mb-2">Module № 04 · Vocabulary</div>
          <h1 className="display text-4xl md:text-5xl text-ink-900 mb-3">
            120 high-frequency words.
          </h1>
          <p className="text-ink-600 max-w-2xl leading-relaxed">
            Every word has a definition, example sentence, synonyms, antonyms,
            and live pronunciation from the Free Dictionary API. Use the
            flashcard system to build long-term retention through spaced repetition.
          </p>
        </div>

        {/* Stats + actions row */}
        <div className="flex flex-wrap items-stretch gap-3 mb-8">
          <div className="editorial-card p-4 flex-1 min-w-[120px]">
            <div className="text-xs text-ink-500 mb-1">Learned</div>
            <div className="display text-2xl text-ink-900">{mounted ? stats.totalLearned : "—"}</div>
          </div>
          <div className="editorial-card p-4 flex-1 min-w-[120px]">
            <div className="text-xs text-ink-500 mb-1">Due today</div>
            <div className="display text-2xl text-ink-900">{mounted ? stats.dueToday : "—"}</div>
          </div>
          <div className="editorial-card p-4 flex-1 min-w-[120px]">
            <div className="text-xs text-ink-500 mb-1">Mastered</div>
            <div className="display text-2xl text-ink-900">{mounted ? stats.masteredCount : "—"}</div>
          </div>
          <Link
            href="/vocab/flashcards"
            className="btn-primary flex-1 min-w-[160px] flex items-center justify-center gap-2"
          >
            <Layers size={16} /> Study flashcards <ArrowRight size={14} />
          </Link>
        </div>

        {/* Word of the day */}
        <div className="editorial-card p-5 mb-8 border-l-4 border-accent">
          <div className="text-xs uppercase tracking-wider text-accent font-medium mb-2">
            Word of the Day
          </div>
          <div className="flex items-baseline gap-3 mb-1 flex-wrap">
            <button
              onClick={() => setSelected(wordOfDay)}
              className="display text-2xl text-ink-900 hover:text-accent transition-colors"
            >
              {wordOfDay.word}
            </button>
            <span className="text-sm text-ink-500 italic">{wordOfDay.partOfSpeech}</span>
          </div>
          <p className="text-ink-700 leading-relaxed">{wordOfDay.definition}</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              type="text"
              placeholder="Search words or definitions…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-ink-200 rounded-lg focus:outline-none focus:border-accent"
            />
          </div>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as typeof difficulty)}
            className="text-sm border border-ink-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-accent"
          >
            <option value="all">All difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
          <select
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="text-sm border border-ink-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-accent"
          >
            <option value="all">All topics</option>
            {ALL_TAGS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* Selected word detail */}
        {selected && (
          <div className="mb-6">
            <WordDetail word={selected} onClose={() => setSelected(null)} />
          </div>
        )}

        {/* Word grid */}
        <div className="mb-3 text-xs text-ink-500">
          {filtered.length} of {VOCAB_LIST.length} words
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((word) => (
            <WordCard key={word.word} word={word} onSelect={setSelected} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="editorial-card p-8 text-center text-ink-500">
            No words match your filters.
          </div>
        )}
      </div>
    </div>
  );
}
