"use client";

import type { IntakePayload } from "../page";

interface StepTwoProps {
  payload: IntakePayload;
  onUpdate: (payload: IntakePayload) => void;
  onBack: () => void;
  onSubmit: () => void;
}

export default function StepTwo({ payload, onUpdate, onBack, onSubmit }: StepTwoProps) {
  const canSubmit =
    payload.style_cluster !== "" &&
    payload.color_preference.mode !== undefined;

  return (
    <div className="w-full max-w-2xl space-y-8">
      <h1 className="text-2xl font-bold">Choose Your Style Direction</h1>

      {/* TODO: Style cluster grid (8 cards, single select) */}
      {/* TODO: Color preference (3 options) */}

      <div className="flex justify-between">
        <button className="btn btn-ghost" onClick={onBack}>
          Back
        </button>
        <button
          className="btn btn-primary"
          disabled={!canSubmit}
          onClick={onSubmit}
        >
          Generate My Logo
        </button>
      </div>
    </div>
  );
}
