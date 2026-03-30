import { create } from "zustand";
import { temporal } from "zundo";
import type { LogoState, LogoActions, BgType } from "./types";

function computeBgValue(
  bgType: BgType,
  bgColor: string,
  from: string,
  to: string,
  angle: number,
): string {
  switch (bgType) {
    case "transparent":
      return "transparent";
    case "gradient":
      return `linear-gradient(${angle}deg, ${from}, ${to})`;
    case "solid":
    default:
      return bgColor;
  }
}

const DEFAULTS: LogoState = {
  iconName: "Zap",
  iconSize: 200,
  iconRotation: 0,
  iconBorderWidth: 2,
  iconColor: "#ffffff",
  iconColorOpacity: 100,
  iconFillColor: "#ffffff",
  iconFillOpacity: 0,

  bgType: "solid",
  bgColor: "#e78468",
  bgGradientFrom: "#e78468",
  bgGradientTo: "#6366f1",
  bgGradientAngle: 135,
  bgValue: "#e78468",

  borderRadius: 48,
  shadow: "lg",
  padding: 16,

  activeTab: "icon",
};

export const useLogoStore = create<LogoState & LogoActions>()(
  temporal(
    (set, get) => ({
      ...DEFAULTS,

      // Icon setters
      setIconName: (iconName) => set({ iconName }),
      setIconSize: (iconSize) => set({ iconSize }),
      setIconRotation: (iconRotation) => set({ iconRotation }),
      setIconBorderWidth: (iconBorderWidth) => set({ iconBorderWidth }),
      setIconColor: (iconColor) => set({ iconColor }),
      setIconColorOpacity: (iconColorOpacity) => set({ iconColorOpacity }),
      setIconFillColor: (iconFillColor) => set({ iconFillColor }),
      setIconFillOpacity: (iconFillOpacity) => set({ iconFillOpacity }),

      // Background setters — each recomputes bgValue
      setBgType: (bgType) => {
        const s = get();
        set({
          bgType,
          bgValue: computeBgValue(bgType, s.bgColor, s.bgGradientFrom, s.bgGradientTo, s.bgGradientAngle),
        });
      },
      setBgColor: (bgColor) => {
        const s = get();
        set({
          bgColor,
          bgValue: computeBgValue(s.bgType, bgColor, s.bgGradientFrom, s.bgGradientTo, s.bgGradientAngle),
        });
      },
      setBgGradientFrom: (bgGradientFrom) => {
        const s = get();
        set({
          bgGradientFrom,
          bgValue: computeBgValue(s.bgType, s.bgColor, bgGradientFrom, s.bgGradientTo, s.bgGradientAngle),
        });
      },
      setBgGradientTo: (bgGradientTo) => {
        const s = get();
        set({
          bgGradientTo,
          bgValue: computeBgValue(s.bgType, s.bgColor, s.bgGradientFrom, bgGradientTo, s.bgGradientAngle),
        });
      },
      setBgGradientAngle: (bgGradientAngle) => {
        const s = get();
        set({
          bgGradientAngle,
          bgValue: computeBgValue(s.bgType, s.bgColor, s.bgGradientFrom, s.bgGradientTo, bgGradientAngle),
        });
      },

      // Container setters
      setBorderRadius: (borderRadius) => set({ borderRadius }),
      setShadow: (shadow) => set({ shadow }),
      setPadding: (padding) => set({ padding }),

      // UI setter
      setActiveTab: (activeTab) => set({ activeTab }),
    }),
    {
      partialize: (state) => {
        const { activeTab, ...tracked } = state;
        return tracked;
      },
      limit: 50,
      handleSet: (handleSet) => {
        let timeoutId: ReturnType<typeof setTimeout> | null = null;
        return (state, replace) => {
          if (timeoutId) clearTimeout(timeoutId);
          timeoutId = setTimeout(() => {
            handleSet(state, replace);
            timeoutId = null;
          }, 150);
        };
      },
    },
  ),
);
