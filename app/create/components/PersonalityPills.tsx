"use client";

import { PERSONALITY_WORDS, MAX_PERSONALITY_PICKS } from "../constants";
import { FormSection } from "@/components/ui/FormSection";
import { TogglePills } from "@/components/ui/TogglePills";

interface PersonalityPillsProps {
  selected: string[];
  onChange: (words: string[]) => void;
}

const PILL_OPTIONS = PERSONALITY_WORDS.map((word) => ({
  value: word,
  label: word,
}));

export default function PersonalityPills({
  selected,
  onChange,
}: PersonalityPillsProps) {
  return (
    <FormSection
      label="Brand Personality"
      labelSuffix={
        <span className="text-xs text-base-content/40">
          Pick 1–{MAX_PERSONALITY_PICKS}
        </span>
      }
    >
      <TogglePills
        mode="multi"
        options={PILL_OPTIONS}
        selected={selected}
        onChange={onChange}
        max={MAX_PERSONALITY_PICKS}
      />
    </FormSection>
  );
}
