import type { IconName } from "@/app/editor/helpers/iconList";

export type ShadowPreset = "none" | "sm" | "md" | "lg" | "xl" | "2xl";

export type BgType = "solid" | "gradient" | "transparent";

export interface LogoState {
  // Icon
  iconName: IconName;
  iconSize: number;
  iconRotation: number;
  iconBorderWidth: number;
  iconColor: string;
  iconColorOpacity: number;
  iconFillColor: string;
  iconFillOpacity: number;

  // Background
  bgType: BgType;
  bgColor: string;
  bgGradientFrom: string;
  bgGradientTo: string;
  bgGradientAngle: number;
  bgValue: string;

  // Container
  borderRadius: number;
  shadow: ShadowPreset;
  padding: number;

  // UI (excluded from undo)
  activeTab: "icon" | "background";
}

export interface LogoActions {
  setIconName: (name: IconName) => void;
  setIconSize: (size: number) => void;
  setIconRotation: (rotation: number) => void;
  setIconBorderWidth: (width: number) => void;
  setIconColor: (color: string) => void;
  setIconColorOpacity: (opacity: number) => void;
  setIconFillColor: (color: string) => void;
  setIconFillOpacity: (opacity: number) => void;

  setBgType: (type: BgType) => void;
  setBgColor: (color: string) => void;
  setBgGradientFrom: (color: string) => void;
  setBgGradientTo: (color: string) => void;
  setBgGradientAngle: (angle: number) => void;

  setBorderRadius: (radius: number) => void;
  setShadow: (shadow: ShadowPreset) => void;
  setPadding: (padding: number) => void;

  setActiveTab: (tab: "icon" | "background") => void;
}
