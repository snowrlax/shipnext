import { icons } from "lucide-react";

export type IconName = keyof typeof icons;

export const iconNames: IconName[] = Object.keys(icons) as IconName[];

export function filterIcons(query: string): IconName[] {
  if (!query) return iconNames;
  const lower = query.toLowerCase();
  return iconNames.filter((name) => name.toLowerCase().includes(lower));
}
