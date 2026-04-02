"use client";

import type { IntakePayload } from "../page";

interface StepOneProps {
  payload: IntakePayload;
  onUpdate: (payload: IntakePayload) => void;
  onContinue: () => void;
}

export default function StepOne({ payload, onUpdate, onContinue }: StepOneProps) {
  const canContinue =
    payload.product_description.length >= 20 &&
    payload.personality_words.length >= 1;

  return (
    <div className="w-full max-w-2xl space-y-8">
      <h1 className="text-2xl font-bold">Tell Us About Your Product</h1>

      {/* TODO: Product description textarea */}
      {/* TODO: Reference image dropzone */}
      {/* TODO: Personality word pills */}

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
