"use client";

interface LabeledSliderProps<T extends string> {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  onCommit?: (value: T) => void;
}

export function LabeledSlider<T extends string>({
  label,
  options,
  value,
  onChange,
  onCommit,
}: LabeledSliderProps<T>) {
  const index = options.findIndex((o) => o.value === value);
  const currentIndex = index === -1 ? 0 : index;

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-base-content/70">{label}</label>
      <input
        type="range"
        className="range range-xs range-primary w-full"
        value={currentIndex}
        min={0}
        max={options.length - 1}
        step={1}
        onChange={(e) => onChange(options[Number(e.target.value)].value)}
        onMouseUp={onCommit ? () => onCommit(options[currentIndex].value) : undefined}
        onTouchEnd={onCommit ? () => onCommit(options[currentIndex].value) : undefined}
      />
      <div className="flex justify-between">
        {options.map((opt, i) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`text-xs cursor-pointer ${
              i === currentIndex
                ? "font-semibold text-base-content"
                : "text-base-content/40"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
