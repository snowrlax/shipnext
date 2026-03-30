"use client";

import { useLogoStore } from "@/store/useLogoStore";
import { SliderControl } from "../controls/SliderControl";
import { LabeledSlider } from "../controls/LabeledSlider";
import { ColorPickerControl } from "../controls/ColorPickerControl";
import type { BgType, ShadowPreset } from "@/store/types";

const SHADOW_OPTIONS: { value: ShadowPreset; label: string }[] = [
  { value: "none", label: "None" },
  { value: "sm", label: "S" },
  { value: "md", label: "M" },
  { value: "lg", label: "L" },
  { value: "xl", label: "XL" },
  { value: "2xl", label: "2XL" },
];

const BG_TYPES: { value: BgType; label: string }[] = [
  { value: "solid", label: "Solid" },
  { value: "gradient", label: "Gradient" },
  { value: "transparent", label: "None" },
];

export function BackgroundTab() {
  const bgType = useLogoStore((s) => s.bgType);
  const bgColor = useLogoStore((s) => s.bgColor);
  const bgGradientFrom = useLogoStore((s) => s.bgGradientFrom);
  const bgGradientTo = useLogoStore((s) => s.bgGradientTo);
  const bgGradientAngle = useLogoStore((s) => s.bgGradientAngle);
  const borderRadius = useLogoStore((s) => s.borderRadius);
  const shadow = useLogoStore((s) => s.shadow);
  const padding = useLogoStore((s) => s.padding);

  const setBgType = useLogoStore((s) => s.setBgType);
  const setBgColor = useLogoStore((s) => s.setBgColor);
  const setBgGradientFrom = useLogoStore((s) => s.setBgGradientFrom);
  const setBgGradientTo = useLogoStore((s) => s.setBgGradientTo);
  const setBgGradientAngle = useLogoStore((s) => s.setBgGradientAngle);
  const setBorderRadius = useLogoStore((s) => s.setBorderRadius);
  const setShadow = useLogoStore((s) => s.setShadow);
  const setPadding = useLogoStore((s) => s.setPadding);

  return (
    <div className="p-3 space-y-4">
      {/* Background Type */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-base-content/70">Background</label>
        <div className="flex gap-1.5">
          {BG_TYPES.map((type) => (
            <button
              key={type.value}
              onClick={() => setBgType(type.value)}
              className={`btn btn-sm flex-1 ${
                bgType === type.value ? "btn-primary" : "btn-ghost"
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Conditional Color Controls */}
      {bgType === "solid" && (
        <ColorPickerControl
          label="Color"
          color={bgColor}
          onChange={setBgColor}
        />
      )}

      {bgType === "gradient" && (
        <>
          <ColorPickerControl
            label="From"
            color={bgGradientFrom}
            onChange={setBgGradientFrom}
          />
          <ColorPickerControl
            label="To"
            color={bgGradientTo}
            onChange={setBgGradientTo}
          />
          <SliderControl
            label="Angle"
            value={bgGradientAngle}
            min={0}
            max={360}
            step={1}
            onChange={setBgGradientAngle}
          />
        </>
      )}

      {/* Shape Controls */}
      <div className="divider text-base-content/30 text-xs">Shape</div>

      <SliderControl
        label="Corner Radius"
        value={borderRadius}
        min={0}
        max={200}
        step={1}
        onChange={setBorderRadius}
      />

      <LabeledSlider
        label="Shadow"
        options={SHADOW_OPTIONS}
        value={shadow}
        onChange={setShadow}
      />

      <SliderControl
        label="Padding"
        value={padding}
        min={0}
        max={128}
        step={1}
        onChange={setPadding}
      />
    </div>
  );
}
