"use client";

import { useState, useCallback } from "react";
import { PERSONALITY_WORDS, MAX_PERSONALITY_PICKS } from "../constants";

interface PersonalityPillsProps {
  selected: string[];
  onChange: (words: string[]) => void;
}

export default function PersonalityPills({
  selected,
  onChange,
}: PersonalityPillsProps) {
  const [shakingWord, setShakingWord] = useState<string | null>(null);

  const handleToggle = useCallback(
    (word: string) => {
      if (selected.includes(word)) {
        onChange(selected.filter((w) => w !== word));
        return;
      }

      if (selected.length >= MAX_PERSONALITY_PICKS) {
        setShakingWord(word);
        setTimeout(() => setShakingWord(null), 500);
        return;
      }

      onChange([...selected, word]);
    },
    [selected, onChange]
  );

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <label className="text-sm font-medium text-base-content/70">
          Brand Personality
        </label>
        <span className="text-xs text-base-content/40">
          Pick 1–{MAX_PERSONALITY_PICKS}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {PERSONALITY_WORDS.map((word) => {
          const isSelected = selected.includes(word);
          const isShaking = shakingWord === word;

          return (
            <button
              key={word}
              type="button"
              onClick={() => handleToggle(word)}
              className={`btn btn-sm transition-all ${isSelected
                ? "btn-primary/80 border border-base-content/10"
                : "btn-ghost"
                } ${isShaking ? "animate-shake" : ""}`}
            >
              {word}
            </button>
          );
        })}
      </div>

      {shakingWord && (
        <p className="text-xs text-warning/80">
          Pick up to {MAX_PERSONALITY_PICKS}
        </p>
      )}
    </div>
  );
}
