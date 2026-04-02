"use client";

import { useState, useMemo } from "react";
import { icons, Search } from "lucide-react";
import { useLogoStore } from "@/store/useLogoStore";
import { iconNames, filterIcons } from "@/app/editor/helpers/iconList";
import type { IconName } from "@/app/editor/helpers/iconList";
import { SliderControl } from "../controls/SliderControl";
import { ColorPickerControl } from "../controls/ColorPickerControl";
import { SectionDivider } from "@/components/ui/SectionDivider";

const DEFAULT_DISPLAY_COUNT = 100;

export function IconTab() {
  const [searchQuery, setSearchQuery] = useState("");

  const iconName = useLogoStore((s) => s.iconName);
  const iconSize = useLogoStore((s) => s.iconSize);
  const iconRotation = useLogoStore((s) => s.iconRotation);
  const iconBorderWidth = useLogoStore((s) => s.iconBorderWidth);
  const iconColor = useLogoStore((s) => s.iconColor);
  const iconColorOpacity = useLogoStore((s) => s.iconColorOpacity);
  const iconFillColor = useLogoStore((s) => s.iconFillColor);
  const iconFillOpacity = useLogoStore((s) => s.iconFillOpacity);

  const setIconName = useLogoStore((s) => s.setIconName);
  const setIconSize = useLogoStore((s) => s.setIconSize);
  const setIconRotation = useLogoStore((s) => s.setIconRotation);
  const setIconBorderWidth = useLogoStore((s) => s.setIconBorderWidth);
  const setIconColor = useLogoStore((s) => s.setIconColor);
  const setIconColorOpacity = useLogoStore((s) => s.setIconColorOpacity);
  const setIconFillColor = useLogoStore((s) => s.setIconFillColor);
  const setIconFillOpacity = useLogoStore((s) => s.setIconFillOpacity);

  const displayedIcons = useMemo(() => {
    if (searchQuery) {
      return filterIcons(searchQuery).slice(0, 200);
    }
    return iconNames.slice(0, DEFAULT_DISPLAY_COUNT);
  }, [searchQuery]);

  return (
    <div className="p-3 space-y-4">
      {/* Search */}
      <div className="relative">
        <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-base-content/40" />
        <input
          type="text"
          placeholder="Search icons..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="input input-sm input-bordered bg-base-200 w-full pl-8"
        />
      </div>

      {/* Icon Grid */}
      <div className="grid grid-cols-5 gap-1.5">
        {displayedIcons.map((name) => {
          const LucideIcon = icons[name];
          if (!LucideIcon) return null;
          const isSelected = name === iconName;
          return (
            <button
              key={name}
              onClick={() => setIconName(name)}
              className={`btn btn-ghost btn-sm aspect-square p-0 ${
                isSelected
                  ? "bg-primary/20 text-primary"
                  : "text-base-content/60 hover:text-base-content"
              }`}
              title={name}
            >
              <LucideIcon size={18} />
            </button>
          );
        })}
      </div>

      {searchQuery && displayedIcons.length === 0 && (
        <p className="text-xs text-base-content/40 text-center py-2">No icons found</p>
      )}

      {/* Style Controls */}
      <SectionDivider label="Style" />

      <SliderControl
        label="Size"
        value={iconSize}
        min={32}
        max={400}
        step={1}
        onChange={setIconSize}
      />

      <SliderControl
        label="Rotation"
        value={iconRotation}
        min={0}
        max={360}
        step={1}
        onChange={setIconRotation}
      />

      <SliderControl
        label="Stroke Width"
        value={iconBorderWidth}
        min={0.5}
        max={6}
        step={0.5}
        onChange={setIconBorderWidth}
      />

      <ColorPickerControl
        label="Stroke Color"
        color={iconColor}
        alpha={iconColorOpacity}
        onChange={setIconColor}
        onAlphaChange={setIconColorOpacity}
      />

      <ColorPickerControl
        label="Fill Color"
        color={iconFillColor}
        alpha={iconFillOpacity}
        onChange={setIconFillColor}
        onAlphaChange={setIconFillOpacity}
      />
    </div>
  );
}
