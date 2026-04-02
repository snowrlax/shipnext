"use client";

import { DESCRIPTION_MIN, DESCRIPTION_MAX } from "../constants";
import type { IntakePayload } from "../page";
import PersonalityPills from "./PersonalityPills";
import ImageDropzone from "./ImageDropzone";

interface StepOneProps {
  payload: IntakePayload;
  onUpdate: (payload: IntakePayload) => void;
  onContinue: () => void;
}

export default function StepOne({
  payload,
  onUpdate,
  onContinue,
}: StepOneProps) {
  const descLength = payload.product_description.length;
  const showNudge = descLength > 0 && descLength < DESCRIPTION_MIN;
  const canContinue =
    descLength >= DESCRIPTION_MIN && payload.personality_words.length >= 1;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Tell Us About Your Product
        </h1>
        <p className="text-sm text-base-content/50 mt-1">
          We&apos;ll use this to craft your perfect logo.
        </p>
      </div>

      {/* Product Description */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-base-content/70">
          Describe your product
        </label>
        <textarea
          className="textarea textarea-bordered bg-base-200 w-full resize-none"
          rows={4}
          maxLength={DESCRIPTION_MAX}
          placeholder="e.g. TaskPaw is a playful task management app for pet owners. It helps them track vet appointments, feeding schedules, and walks."
          value={payload.product_description}
          onChange={(e) =>
            onUpdate({ ...payload, product_description: e.target.value })
          }
        />
        <div className="flex items-center justify-between">
          {showNudge ? (
            <p className="text-xs text-warning/80">
              A bit more detail helps us generate better results
            </p>
          ) : (
            <span />
          )}
          <span className="text-xs text-base-content/40 tabular-nums">
            {descLength} / {DESCRIPTION_MAX}
          </span>
        </div>
      </div>

      {/* Reference Images (stubbed) */}
      <ImageDropzone
        images={payload.reference_images}
        onChange={(images) => onUpdate({ ...payload, reference_images: images })}
      />

      {/* Brand Personality */}
      <PersonalityPills
        selected={payload.personality_words}
        onChange={(words) => onUpdate({ ...payload, personality_words: words })}
      />

      {/* Continue */}
      <div className="flex justify-end">
        <button
          className="btn btn-primary"
          disabled={!canContinue}
          onClick={onContinue}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
