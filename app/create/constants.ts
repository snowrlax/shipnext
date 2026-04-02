export const PERSONALITY_WORDS = [
  "Playful",
  "Minimal",
  "Bold",
  "Elegant",
  "Technical",
  "Friendly",
  "Serious",
  "Quirky",
  "Premium",
  "Approachable",
  "Futuristic",
  "Retro",
  "Organic",
  "Geometric",
] as const;

export const MAX_PERSONALITY_PICKS = 4;

export const DESCRIPTION_MIN = 20;
export const DESCRIPTION_MAX = 500;
export const REFERENCE_NOTE_MAX = 200;

export const STYLE_CLUSTERS = [
  {
    id: "flat_mascot",
    label: "Flat Mascot",
    description: "Cute character with simple shapes, dot eyes, minimal detail",
    icon: "SmilePlus",
  },
  {
    id: "gradient_abstract",
    label: "Gradient Abstract",
    description: "Bold gradients with abstract organic or geometric shapes",
    icon: "Blend",
  },
  {
    id: "line_mark",
    label: "Line Mark",
    description: "Clean single-weight line art, monochrome or two-tone",
    icon: "PenTool",
  },
  {
    id: "3d_rendered",
    label: "3D Rendered",
    description: "Soft 3D-style with subtle depth, highlights, and rounded forms",
    icon: "Box",
  },
  {
    id: "minimal_geometric",
    label: "Minimal Geometric",
    description: "Pure geometric shapes, very few elements, mathematical precision",
    icon: "Hexagon",
  },
  {
    id: "playful_character",
    label: "Playful Character",
    description: "Expressive character with personality, more detail than flat mascot",
    icon: "Ghost",
  },
  {
    id: "typographic",
    label: "Typographic",
    description: "Letterform-centric, the product name IS the icon",
    icon: "Type",
  },
  {
    id: "icon_centric",
    label: "Icon Centric",
    description: "A single recognizable symbol or object, clean and bold",
    icon: "Target",
  },
] as const;

export type StyleClusterId = (typeof STYLE_CLUSTERS)[number]["id"];

export const COLOR_DEFAULTS = {
  primary: "#6366F1",
  secondary: "#EC4899",
  accent: "#F59E0B",
} as const;
