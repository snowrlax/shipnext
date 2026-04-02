"use client";

import { useState } from "react";
import { ColorPickerControl } from "@/app/editor/controls/ColorPickerControl";
import { COLOR_DEFAULTS } from "../constants";
import type { IntakePayload } from "../page";

type ColorPref = IntakePayload["color_preference"];
type ColorSlot = "primary" | "secondary" | "accent";

interface ColorPreferenceProps {
  preference: ColorPref;
  onChange: (pref: ColorPref) => void;
}

const COLOR_MODES = [
  {
    mode: "custom" as const,
    label: "I have brand colors",
    description: "Set your primary, secondary, and accent colors",
  },
  {
    mode: "auto_suggest" as const,
    label: "Suggest colors for my vibe",
    description:
      "We'll pick a palette based on your personality and style choices",
  },
  {
    mode: "neutral" as const,
    label: "I'll decide later",
    description: "Start with neutral tones — you can recolor on the canvas",
  },
] as const;

const SLOTS: { key: ColorSlot; label: string; required: boolean }[] = [
  { key: "primary", label: "Primary", required: true },
  { key: "secondary", label: "Secondary", required: false },
  { key: "accent", label: "Accent", required: false },
];

export default function ColorPreference({
  preference,
  onChange,
}: ColorPreferenceProps) {
  const [openPicker, setOpenPicker] = useState<ColorSlot | null>(null);

  const handleModeChange = (mode: ColorPref["mode"]) => {
    if (mode === "custom") {
      onChange({
        mode: "custom",
        colors: {
          primary: COLOR_DEFAULTS.primary,
          secondary: COLOR_DEFAULTS.secondary,
          accent: COLOR_DEFAULTS.accent,
        },
      });
    } else {
      onChange({ mode, colors: null });
    }
    setOpenPicker(null);
  };

  const handleColorChange = (slot: ColorSlot, color: string) => {
    if (!preference.colors) return;
    onChange({
      ...preference,
      colors: { ...preference.colors, [slot]: color },
    });
  };

  const handleClearSlot = (slot: ColorSlot) => {
    if (!preference.colors) return;
    onChange({
      ...preference,
      colors: { ...preference.colors, [slot]: null },
    });
    if (openPicker === slot) setOpenPicker(null);
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-base-content/70">
        Color preference
      </label>

      <div className="space-y-2">
        {COLOR_MODES.map((opt) => {
          const isActive = preference.mode === opt.mode;

          return (
            <div
              key={opt.mode}
              className={`p-3 rounded-xl border cursor-pointer transition-all ${
                isActive
                  ? "border-primary bg-primary/5"
                  : "border-base-content/10 bg-base-200 hover:border-base-content/20"
              }`}
              onClick={() => handleModeChange(opt.mode)}
            >
              <div className="flex items-start gap-3">
                {/* Radio dot */}
                <div
                  className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    isActive ? "border-primary" : "border-base-content/30"
                  }`}
                >
                  {isActive && (
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  )}
                </div>

                <div className="min-w-0">
                  <span className="text-sm font-medium">{opt.label}</span>
                  <p className="text-xs text-base-content/50">
                    {opt.description}
                  </p>
                </div>
              </div>

              {/* Expanded color pickers for custom mode */}
              {opt.mode === "custom" && isActive && preference.colors && (
                <div
                  className="mt-4 ml-7 space-y-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  {SLOTS.map(({ key, label, required }) => {
                    const colorValue = preference.colors?.[key];
                    const isOpen = openPicker === key;

                    return (
                      <div key={key} className="space-y-2">
                        <div className="flex items-center gap-3">
                          {/* Color swatch */}
                          <button
                            type="button"
                            onClick={() =>
                              setOpenPicker(isOpen ? null : key)
                            }
                            className="w-8 h-8 rounded-full border-2 border-base-content/10 shrink-0 transition-all hover:scale-110"
                            style={{
                              backgroundColor: colorValue ?? "#666",
                            }}
                            title={`Pick ${label.toLowerCase()} color`}
                          />

                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <span className="text-xs font-medium text-base-content/70">
                              {label}
                              {required && (
                                <span className="text-primary"> *</span>
                              )}
                            </span>
                            <span className="text-xs font-mono text-base-content/40">
                              {colorValue ?? "—"}
                            </span>
                          </div>

                          {!required && colorValue && (
                            <button
                              type="button"
                              onClick={() => handleClearSlot(key)}
                              className="btn btn-ghost btn-xs text-base-content/40"
                            >
                              Clear
                            </button>
                          )}
                        </div>

                        {/* Expanded picker */}
                        {isOpen && colorValue && (
                          <div className="ml-11">
                            <ColorPickerControl
                              label=""
                              color={colorValue}
                              onChange={(c) => handleColorChange(key, c)}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
