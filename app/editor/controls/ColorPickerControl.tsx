"use client";

import { useState, useEffect, useCallback } from "react";
import { HexColorPicker } from "react-colorful";
import { hexToRgb, rgbToHex, rgbToHsv, hsvToRgb } from "@/app/editor/helpers/colors";

interface ColorPickerControlProps {
  label: string;
  color: string;
  alpha?: number;
  onChange: (color: string) => void;
  onAlphaChange?: (alpha: number) => void;
}

export function ColorPickerControl({
  label,
  color,
  alpha,
  onChange,
  onAlphaChange,
}: ColorPickerControlProps) {
  const [internalHue, setInternalHue] = useState(0);
  const [internalAlpha, setInternalAlpha] = useState(alpha ?? 100);

  useEffect(() => {
    try {
      const { r, g, b } = hexToRgb(color);
      const { h, s } = rgbToHsv(r, g, b);
      if (s > 0) {
        setInternalHue(h);
      }
    } catch {
      // ignore invalid hex
    }
  }, [color]);

  useEffect(() => {
    if (alpha !== undefined) {
      setInternalAlpha(alpha);
    }
  }, [alpha]);

  const handleHueChange = useCallback(
    (newHue: number) => {
      setInternalHue(newHue);
      try {
        const { r, g, b } = hexToRgb(color);
        const { s, v } = rgbToHsv(r, g, b);
        const rgb = hsvToRgb(newHue, s, v);
        onChange(rgbToHex(rgb.r, rgb.g, rgb.b));
      } catch {
        // ignore
      }
    },
    [color, onChange]
  );

  const handleAlphaChange = useCallback(
    (newAlpha: number) => {
      setInternalAlpha(newAlpha);
      onAlphaChange?.(newAlpha);
    },
    [onAlphaChange]
  );

  let r = 0,
    g = 0,
    b = 0;
  try {
    const rgb = hexToRgb(color);
    r = rgb.r;
    g = rgb.g;
    b = rgb.b;
  } catch {
    // ignore
  }

  const hexDisplay = color.replace("#", "").toUpperCase();

  const handleHexInput = (val: string) => {
    const cleaned = val.replace("#", "");
    if (cleaned.length === 6 && /^[0-9a-fA-F]{6}$/.test(cleaned)) {
      onChange(`#${cleaned.toLowerCase()}`);
    }
  };

  const handleRgbInput = (channel: "r" | "g" | "b", val: string) => {
    const num = parseInt(val, 10);
    if (isNaN(num)) return;
    const clamped = Math.max(0, Math.min(255, num));
    const newR = channel === "r" ? clamped : r;
    const newG = channel === "g" ? clamped : g;
    const newB = channel === "b" ? clamped : b;
    onChange(rgbToHex(newR, newG, newB));
  };

  const handleAlphaInput = (val: string) => {
    const num = parseInt(val, 10);
    if (isNaN(num)) return;
    const clamped = Math.max(0, Math.min(100, num));
    setInternalAlpha(clamped);
    onAlphaChange?.(clamped);
  };

  const hueGradient =
    "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)";

  const alphaGradient = `linear-gradient(to right, transparent, ${color})`;

  const checkerboard =
    "repeating-conic-gradient(#ccc 0% 25%, white 0% 50%) 0 0 / 8px 8px";

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-base-content/70">{label}</label>

      {/* 2D Saturation/Value Picker */}
      <div className="custom-color-picker">
        <HexColorPicker
          color={color}
          onChange={onChange}
          style={{ width: "100%" }}
        />
      </div>

      {/* Hue Slider */}
      <input
        type="range"
        className="color-slider"
        style={{ background: hueGradient }}
        value={internalHue}
        min={0}
        max={360}
        step={1}
        onChange={(e) => handleHueChange(Number(e.target.value))}
      />

      {/* Alpha Slider */}
      <div
        className="relative rounded-full h-5"
        style={{ background: checkerboard }}
      >
        <input
          type="range"
          className="color-slider absolute inset-0"
          style={{ background: alphaGradient }}
          value={internalAlpha}
          min={0}
          max={100}
          step={1}
          onChange={(e) => handleAlphaChange(Number(e.target.value))}
        />
      </div>

      {/* RGBA Input Fields */}
      <div className="flex gap-1.5">
        {/* HEX */}
        <div className="flex-[2] flex flex-col items-center gap-1">
          <input
            type="text"
            value={hexDisplay}
            onChange={(e) => handleHexInput(e.target.value)}
            className="w-full px-1 py-1.5 bg-base-200 text-base-content rounded-lg text-center text-xs font-mono"
            spellCheck={false}
            maxLength={6}
          />
          <span className="text-[10px] text-base-content/50 uppercase">Hex</span>
        </div>
        {/* R */}
        <div className="flex-1 flex flex-col items-center gap-1">
          <input
            type="text"
            value={r}
            onChange={(e) => handleRgbInput("r", e.target.value)}
            className="w-full px-1 py-1.5 bg-base-200 text-base-content rounded-lg text-center text-xs font-mono"
            maxLength={3}
          />
          <span className="text-[10px] text-base-content/50 uppercase">R</span>
        </div>
        {/* G */}
        <div className="flex-1 flex flex-col items-center gap-1">
          <input
            type="text"
            value={g}
            onChange={(e) => handleRgbInput("g", e.target.value)}
            className="w-full px-1 py-1.5 bg-base-200 text-base-content rounded-lg text-center text-xs font-mono"
            maxLength={3}
          />
          <span className="text-[10px] text-base-content/50 uppercase">G</span>
        </div>
        {/* B */}
        <div className="flex-1 flex flex-col items-center gap-1">
          <input
            type="text"
            value={b}
            onChange={(e) => handleRgbInput("b", e.target.value)}
            className="w-full px-1 py-1.5 bg-base-200 text-base-content rounded-lg text-center text-xs font-mono"
            maxLength={3}
          />
          <span className="text-[10px] text-base-content/50 uppercase">B</span>
        </div>
        {/* A */}
        <div className="flex-1 flex flex-col items-center gap-1">
          <input
            type="text"
            value={internalAlpha}
            onChange={(e) => handleAlphaInput(e.target.value)}
            className="w-full px-1 py-1.5 bg-base-200 text-base-content rounded-lg text-center text-xs font-mono"
            maxLength={3}
          />
          <span className="text-[10px] text-base-content/50 uppercase">A</span>
        </div>
      </div>
    </div>
  );
}
