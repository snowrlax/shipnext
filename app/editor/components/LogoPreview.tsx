"use client";

import { icons } from "lucide-react";
import { useLogoStore } from "@/store/useLogoStore";
import { SHADOW_MAP } from "@/app/editor/helpers/shadows";
import { hexToRgba } from "@/app/editor/helpers/colors";
import type { IconName } from "@/app/editor/helpers/iconList";

export function LogoPreview() {
  const {
    iconName,
    iconSize,
    iconRotation,
    iconBorderWidth,
    iconColor,
    iconColorOpacity,
    iconFillOpacity,
    iconFillColor,
    borderRadius,
    shadow,
    bgValue,
  } = useLogoStore();

  const LucideIcon = icons[iconName as IconName];
  const background = bgValue;

  return (
    <div
      style={{ background, borderRadius, boxShadow: SHADOW_MAP[shadow] }}
      className="w-full aspect-square overflow-hidden flex justify-center items-center"
    >
      <div style={{ transform: `rotate(${iconRotation}deg)`, lineHeight: 0 }}>
        {LucideIcon && (
          <LucideIcon
            size={iconSize}
            color={iconColorOpacity < 100 ? hexToRgba(iconColor, iconColorOpacity / 100) : iconColor}
            strokeWidth={iconBorderWidth || 2}
            fill={
              iconFillOpacity > 0
                ? hexToRgba(iconFillColor, iconFillOpacity / 100)
                : "none"
            }
          />
        )}
      </div>
    </div>
  );
}
