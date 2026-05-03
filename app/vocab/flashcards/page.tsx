"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { VOCAB_LIST, type VocabWord } from "@/lib/vocab";
import {
  getDueCards,
  getNewCards,
  recordCardReview,
  getFlashcardStats,
  clearFlashcardProgress,
  type CardState,
} from "@/lib/flashcards";
import { lookupWord, getBestPhonetic, getBestAudio } from "@/lib/dict-api";
import { ArrowLeft, RotateCcw, CheckCircle, Trash2 } from "lucide-react";

const ALL_WORDS = VOCAB_LIST.map((w) => w.word);
const WORD_MAP = Object.fromEntries(VOCAB_LIST.map((w) => [w.word, w]));

type Phase = "front" | "back" | "done";

const QUALITY_LABELS: { q: 0 | 1 | 2 | 3 | 4 | 5; label: string; sublabel: string; color: string }[] = [
  { q: 1, label: "Blackout", sublabel: "No idea", color: "bg-red-100 text-red-800 hover:bg-red-200" },
  { q: 2, label: "Hard", sublabel: "Got it wrong", color: "bg-orange-100 text-orange-800 hover:bg-orange-200" },
  { q: 3, label: "Okay", sublabel: "Struggled", color: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200" },
  { q: 4, label: "Good", sublabel: "Got it", color: "bg-green-100 text-green-800 hover:bg-green-200" },
  { q: 5, label: "Easy", sublabel: "Instant", color: "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" },
];

function CardFront({ word, vocabWord }: { word: string; vocabWord: VocabWord }) {
  return (
    <div className="editorial-card p-10 text-center min-h-[280px] flex flex-col items-center justify-center">
      <div className="text-xs uppercase tracking-wider text-ink-400 mb-4">What does this mean?</div>
      <div className="display text-5xl text-ink-900 mb-3">{word}</div>
      <div className="text-sm text-ink-500 italic">{vocabWord.partOfSpeech}</div>
    </div>
  );
}

function CardBack({
  vocabWord,
  phonetic,
  audio,
}: {
  vocabWord: VocabWord;
  phonetic: string | null;
  audio: string | null;
}) {
  function playAudio() {
    if (audio) new Audio(audio).play().catch(() => {});
  }

  return (
    <div className="editorial-card p-8 min-h-[280px]">
      <div className="flex items-baseline gap-3 flex-wrap mb-4">
        <div className="display text-4xl text-ink-900">{vocabWord.word}</div>
        <div className="text-sm text-ink-500 italic">{vocabWord.partOfSpeech}</div>
        {phonetic && (
          <div className="flex items-center gap-2">
            <span className="mono text-ink-400 text-sm">{phonetic}</span>
            {audio && (
              <button onClick={playAudio} className="text-xs text-accent hover:underline">
                ▶
              </button>
            )}
          </div>
        )}
      </div>

      <div className="mb-4">
        <div className="text-xs uppercase tracking-wider text-ink-400 mb-1">Definition</div>
        <p className="text-ink-800 leading-relaxed font-medium">{vocabWord.definition}</p>
      </div>

      <div className="mb-4">
        <div className="text-xs uppercase tracking-wider text-ink-400 mb-1">Example</div>
        <p className="text-ink-600 italic leading-relaxed">{vocabWord.exampleSentence}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="text-xs uppercase tracking-wider text-ink-400 mb-1">Synonyms</div>
          <div className="flex flex-wrap gap-1">
            {vocabWord.synonyms.map((s) => (
              <span key={s} className="text-xs bg-ink-100 text-ink-700 px-2 py-0.5 rounded">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-ink-400 mb-1">Antonyms</div>
          <div className="flex flex-wrap gap-1">
            {vocabWord.antonyms.map((s) => (
              <span key={s} className="text-xs bg-ink-100 text-ink-700 px-2 py-0.5 rounded">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FlashcardsPage() {
  const [mounted, setMounted] = useState(false);
  const [queue, setQueue] = useState<string[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>("front");
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);
  const [apiData, setApiData] = useState<{ phonetic: string | null; audio: string | null } | null>(null);
  const [stats, setStats] = useState({ dueToday: 0, newAvailable: 0, totalLearned: 0, masteredCount: 0 });

  function buildQueue() {
    const due = getDueCards(ALL_WORDS).map((c) => c.word);
    const newWords = getNewCards(ALL_WORDS, Math.max(10 - due.length, 5));
    const combined = [...due, ...newWords];
    // Shuffle slightly
    return combined.sort(() => Math.random() - 0.25);
  }

  useEffect(() => {
    const q = buildQueue();
    setQueue(q);
    setStats(getFlashcardStats(ALL_WORDS));
    setMounted(true);
  }, []);

  const currentWord = queue[currentIdx];
  const vocabWord = currentWord ? WORD_MAP[currentWord] : null;

  // Fetch pronunciation whenever card changes
  useEffect(() => {
    if (!currentWord) return;
    setApiData(null);
    lookupWord(currentWord).then((result) => {
      if (result.ok) {
        setApiData({
          phonetic: getBestPhonetic(result.entries),
          audio: getBestAudio(result.entries),
        });
      } else {
        setApiData({ phonetic: null, audio: null });
      }
    });
  }, [currentWord]);

  function reveal() {
    setPhase("back");
  }

  function rate(quality: 0 | 1 | 2 | 3 | 4 | 5) {
    if (!currentWord) return;
    recordCardReview(currentWord, quality);
    setSessionTotal((t) => t + 1);
    if (quality >= 3) setSessionCorrect((c) => c + 1);

    if (currentIdx + 1 >= queue.length) {
      setPhase("done");
    } else {
      setCurrentIdx((i) => i + 1);
      setPhase("front");
    }
  }

  function startOver() {
    const q = buildQueue();
    setQueue(q);
    setCurrentIdx(0);
    setPhase("front");
    setSessionCorrect(0);
    setSessionTotal(0);
    setStats(getFlashcardStats(ALL_WORDS));
  }

  function handleReset() {
    if (confirm("Reset all flashcard progress? This cannot be undone.")) {
      clearFlashcardProgress();
      startOver();
    }
  }

  if (!mounted) {
    return (
      <div className="px-6 py-12 md:py-16 max-w-2xl mx-auto">
        <div className="text-ink-500">Loading…</div>
      </div>
    );
  }

  // Done screen
  if (phase === "done" || (mounted && queue.length === 0)) {
    return (
      <div className="px-6 py-12 md:py-16 max-w-2xl mx-auto">
        <div className="editorial-card p-10 text-center">
          <CheckCircle size={40} className="text-accent mx-auto mb-4" />
          <h2 className="display text-3xl text-ink-900 mb-2">
            {queue.length === 0 ? "Nothing due today." : "Session complete."}
          </h2>
          {sessionTotal > 0 && (
            <p className="text-ink-600 mb-2">
              You reviewed <span className="font-medium">{sessionTotal}</span> cards —{" "}
              <span className="font-medium text-accent">
                {Math.round((sessionCorrect / sessionTotal) * 100)}% correct.
              </span>
            </p>
          )}
          <p className="text-ink-500 text-sm mb-8">
            {getFlashcardStats(ALL_WORDS).dueToday === 0
              ? "No more cards due today. Come back tomorrow."
              : `${getFlashcardStats(ALL_WORDS).dueToday} cards still due.`}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={startOver} className="btn-primary inline-flex items-center gap-2">
              <RotateCcw size={14} /> Study more
            </button>
            <Link href="/learn/vocab" className="btn-secondary inline-flex items-center justify-center">
              Back to word list
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-6">
          <div className="editorial-card p-4 text-center">
            <div className="text-xs text-ink-500 mb-1">Total learned</div>
            <div className="display text-2xl">{getFlashcardStats(ALL_WORDS).totalLearned}</div>
          </div>
          <div className="editorial-card p-4 text-center">
            <div className="text-xs text-ink-500 mb-1">Mastered (≥21 days)</div>
            <div className="display text-2xl">{getFlashcardStats(ALL_WORDS).masteredCount}</div>
          </div>
        </div>

        <div className="mt-4 text-center">
          <button onClick={handleReset} className="text-sm text-ink-400 hover:text-accent inline-flex items-center gap-1">
            <Trash2 size={12} /> Reset all progress
          </button>
        </div>
      </div>
    );
  }

  if (!vocabWord) return null;

  const progress = queue.length > 0 ? ((currentIdx) / queue.length) * 100 : 0;

  return (
    <div className="px-6 py-12 md:py-16 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <Link href="/learn/vocab" className="text-sm text-ink-500 hover:text-accent inline-flex items-center gap-1.5 transition-colors">
          <ArrowLeft size={14} /> Word list
        </Link>
        <div className="text-xs text-ink-500 mono">
          {currentIdx + 1} / {queue.length}
        </div>
      </div>

      {/* Progress bar */}
      <div className="progress-track mb-8">
        <div className="progress-fill transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      {/* Card */}
      {phase === "front" ? (
        <>
          <CardFront word={currentWord} vocabWord={vocabWord} />
          <div className="mt-4 text-center">
            <button onClick={reveal} className="btn-primary px-10">
              Reveal
            </button>
          </div>
        </>
      ) : (
        <>
          <CardBack
            vocabWord={vocabWord}
            phonetic={apiData?.phonetic ?? null}
            audio={apiData?.audio ?? null}
          />
          <div className="mt-4">
            <div className="text-xs text-ink-500 text-center mb-3 uppercase tracking-wider">
              How well did you know it?
            </div>
            <div className="grid grid-cols-5 gap-2">
              {QUALITY_LABELS.map(({ q, label, sublabel, color }) => (
                <button
                  key={q}
                  onClick={() => rate(q)}
                  className={`${color} rounded-lg py-3 px-1 text-center transition-colors`}
                >
                  <div className="font-medium text-sm">{label}</div>
                  <div className="text-xs opacity-75">{sublabel}</div>
                </button>
              ))}
            </div>
            <p className="text-xs text-ink-400 text-center mt-3">
              Rating affects when you see this card again (SM-2 algorithm).
            </p>
          </div>
        </>
      )}

      {/* Session stats */}
      {sessionTotal > 0 && (
        <div className="mt-8 editorial-card p-3 flex justify-between text-sm text-ink-600">
          <span>This session: {sessionTotal} reviewed</span>
          <span className="text-accent font-medium">
            {Math.round((sessionCorrect / sessionTotal) * 100)}% correct
          </span>
        </div>
      )}
    </div>
  );
}
