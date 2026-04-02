"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { SectionDivider } from "@/components/ui/SectionDivider";
import type { IntakePayload } from "../page";
import StyleClusterGrid from "./StyleClusterGrid";
import ColorPreference from "./ColorPreference";

interface StepTwoProps {
  payload: IntakePayload;
  onUpdate: (payload: IntakePayload) => void;
  onBack: () => void;
  onSubmit: () => void;
}

export default function StepTwo({
  payload,
  onUpdate,
  onBack,
  onSubmit,
}: StepTwoProps) {
  const [submitting, setSubmitting] = useState(false);
  const canSubmit = payload.style_cluster !== "";

  const handleSubmit = () => {
    setSubmitting(true);
    onSubmit();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Choose Your Style Direction
        </h1>
        <p className="text-sm text-base-content/50 mt-1">
          Pick a visual style and color palette for your logo.
        </p>
      </div>

      {/* Style Cluster Grid */}
      <StyleClusterGrid
        selected={payload.style_cluster}
        onSelect={(id) => onUpdate({ ...payload, style_cluster: id })}
      />

      <SectionDivider label="Colors" />

      {/* Color Preference */}
      <ColorPreference
        preference={payload.color_preference}
        onChange={(pref) => onUpdate({ ...payload, color_preference: pref })}
      />

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          className="btn btn-ghost"
          onClick={onBack}
          disabled={submitting}
        >
          Back
        </button>
        <button
          className="btn btn-primary"
          disabled={!canSubmit || submitting}
          onClick={handleSubmit}
        >
          {submitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Generating...
            </>
          ) : (
            "Generate My Logo"
          )}
        </button>
      </div>
    </div>
  );
}
