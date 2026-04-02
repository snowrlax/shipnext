"use client";

import { useState } from "react";
import StepIndicator from "./components/StepIndicator";
import StepOne from "./components/StepOne";
import StepTwo from "./components/StepTwo";

export type IntakePayload = {
  product_description: string;
  reference_images: {
    file_id: string;
    mime_type: string;
    base64: string;
    user_note: string;
  }[];
  personality_words: string[];
  style_cluster: string;
  color_preference: {
    mode: "custom" | "auto_suggest" | "neutral";
    colors: {
      primary: string;
      secondary: string | null;
      accent: string | null;
    } | null;
  };
};

const INITIAL_PAYLOAD: IntakePayload = {
  product_description: "",
  reference_images: [],
  personality_words: [],
  style_cluster: "",
  color_preference: {
    mode: "auto_suggest",
    colors: null,
  },
};

export default function CreatePage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [payload, setPayload] = useState<IntakePayload>(INITIAL_PAYLOAD);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-8">
        <StepIndicator currentStep={step} />

        {step === 1 && (
          <StepOne
            payload={payload}
            onUpdate={setPayload}
            onContinue={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <StepTwo
            payload={payload}
            onUpdate={setPayload}
            onBack={() => setStep(1)}
            onSubmit={() => {
              // TODO: POST /api/sessions -> navigate to loading/canvas
            }}
          />
        )}
      </div>
    </div>
  );
}
