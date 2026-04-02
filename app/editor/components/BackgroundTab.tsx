"use client";

import { useLogoStore } from "@/store/useLogoStore";
import { SliderControl } from "../controls/SliderControl";
import { LabeledSlider } from "../controls/LabeledSlider";
import { ColorPickerControl } from "../controls/ColorPickerControl";
import { FormSection } from "@/components/ui/FormSection";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { TogglePills } from "@/components/ui/TogglePills";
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
      <FormSection label="Background">
        <TogglePills
          mode="single"
          layout="row"
          options={BG_TYPES}
          selected={bgType}
          onChange={setBgType}
        />
      </FormSection>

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
      <SectionDivider label="Shape" />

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
