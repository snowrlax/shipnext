"use client";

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
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-base-content/70">{label}</label>
        <span className="text-xs text-base-content/50 tabular-nums w-12 text-right">
          {step < 1 ? value.toFixed(1) : value}
        </span>
      </div>
      <input
        type="range"
        className="range range-xs range-primary w-full"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        onMouseUp={onCommit ? () => onCommit(value) : undefined}
        onTouchEnd={onCommit ? () => onCommit(value) : undefined}
      />
    </div>
  );
}
