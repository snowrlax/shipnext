"use client";

import { FormSection } from "@/components/ui/FormSection";

interface SliderControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  onCommit?: (value: number) => void;
}

export function SliderControl({
  label,
  value,
  min,
  max,
  step,
  onChange,
  onCommit,
}: SliderControlProps) {
  return (
    <FormSection
      label={label}
      labelSuffix={
        <span className="text-xs text-base-content/50 tabular-nums w-12 text-right">
          {step < 1 ? value.toFixed(1) : value}
        </span>
      }
    >
      <input
        type="range"
        className="range range-primary w-full"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        onMouseUp={onCommit ? () => onCommit(value) : undefined}
        onTouchEnd={onCommit ? () => onCommit(value) : undefined}
      />
    </FormSection>
  );
}
