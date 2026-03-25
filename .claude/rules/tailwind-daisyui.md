# Tailwind CSS 4 + daisyUI 5

## Tailwind v4 — CSS-based config

- Configuration lives in `app/globals.css`, not in a JS/TS config file
- Use `@import "tailwindcss"` — never `@tailwind base`, `@tailwind components`, `@tailwind utilities`
- Design tokens go in the `@theme inline {}` block in `globals.css`
- Do not create `tailwind.config.js` or `tailwind.config.ts`

## daisyUI component classes

- Prefer daisyUI classes (`btn`, `card`, `modal`, `badge`, `input`, `navbar`, etc.) over raw Tailwind utilities when a matching component exists
- Theme is set in `config.ts` under `config.theme`
- Available themes are imported from `daisyui/theme/object`

## Dark mode

- Uses CSS `prefers-color-scheme: dark` media query in `globals.css`
- Light/dark colors defined as CSS custom properties (`--background`, `--foreground`)
