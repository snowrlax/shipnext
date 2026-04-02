"use client";

import {
  SmilePlus,
  Blend,
  PenTool,
  Box,
  Hexagon,
  Ghost,
  Type,
  Target,
  Check,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { STYLE_CLUSTERS } from "../constants";

const ICON_MAP: Record<string, LucideIcon> = {
  SmilePlus,
  Blend,
  PenTool,
  Box,
  Hexagon,
  Ghost,
  Type,
  Target,
};

interface StyleClusterGridProps {
  selected: string;
  onSelect: (clusterId: string) => void;
}

export default function StyleClusterGrid({
  selected,
  onSelect,
}: StyleClusterGridProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-base-content/70">
        Pick a style
      </label>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STYLE_CLUSTERS.map((cluster) => {
          const Icon = ICON_MAP[cluster.icon];
          const isSelected = selected === cluster.id;

          return (
            <button
              key={cluster.id}
              type="button"
              title={cluster.description}
              onClick={() => onSelect(cluster.id)}
              className={`relative flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all cursor-pointer aspect-square ${
                isSelected
                  ? "border-primary bg-primary/10 ring-2 ring-primary/30"
                  : "border-base-content/10 bg-base-200 hover:border-base-content/20"
              }`}
            >
              {isSelected && (
                <Check
                  size={16}
                  className="absolute top-2 right-2 text-primary"
                />
              )}
              {Icon && (
                <Icon
                  size={32}
                  className={
                    isSelected ? "text-primary" : "text-base-content/50"
                  }
                />
              )}
              <span className="text-xs font-medium text-base-content/70 text-center leading-tight">
                {cluster.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
