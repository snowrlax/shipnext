# VectorFast — Complete Application Flow Map

> Use this document to design Figma wireframes. It maps every screen, transition, data flow, and reusable component in the application.

---

## The Big Picture (6 Screens + 1 Modal)

```
┌─────────────────────────────────────────────────────────────────────┐
│                     VECTORFAST APPLICATION MAP                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  UNAUTHENTICATED                                                    │
│  ┌──────────┐      ┌──────────┐                                     │
│  │ Landing  │─────>│  Login   │                                     │
│  │  Page    │ CTA  │ (Google  │                                     │
│  │   (/)    │      │  OAuth)  │                                     │
│  └──────────┘      └────┬─────┘                                     │
│                         │ auth success                              │
│  ───────────────────────┼───────────────────────────────────────    │
│  AUTHENTICATED          │                                           │
│                         v                                           │
│                  ┌──────────────┐                                    │
│                  │  Dashboard   │<──────────────────────┐            │
│                  │ /dashboard   │                       │            │
│                  └──┬───────┬──┘                        │            │
│         "+ New Logo"│       │ click session card        │            │
│                     v       v                           │            │
│  ┌──────────────────────────────────────────┐          │            │
│  │          INTAKE WIZARD (2 steps)         │          │            │
│  │              /create                     │          │            │
│  │                                          │          │            │
│  │  Step 1          Step 2         Submit   │          │            │
│  │  "About Your  -> "Style      -> (POST)  │          │            │
│  │   Product"       Direction"              │          │            │
│  └──────────────────────┬───────────────────┘          │            │
│                         │ "Generate My Logo"            │            │
│                         v                               │            │
│                  ┌──────────────┐                       │            │
│                  │   Loading    │                       │            │
│                  │   Screen     │                       │            │
│                  │  (10-30s)    │                       │            │
│                  └──────┬───────┘                       │            │
│                         │ generation complete            │            │
│                         v                               │            │
│                  ┌──────────────┐    ┌──────────────┐   │            │
│                  │   Canvas     │───>│ Export Modal  │   │            │
│                  │   /canvas    │<───│  (overlay)    │   │            │
│                  │   /:id       │    └──────────────┘   │            │
│                  └──────┬───────┘                       │            │
│                         │ home/logo click               │            │
│                         └───────────────────────────────┘            │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Screen 1: Landing Page `/` — BUILT

```
┌─────────────────────────────────────────────┐
│ Header: Logo | Features | Pricing | FAQ | SignIn │
├─────────────────────────────────────────────┤
│                                             │
│  Hero Section                               │
│  "AI Logo Generator for Indie Hackers"      │
│  [Get Started] ──> /login (if unauth)       │
│                ──> /dashboard (if auth)      │
│                                             │
│  Features Listicle                          │
│  1. Prompt  2. Refine  3. Export            │
│                                             │
│  Pricing (Starter $9 / Pro $49)             │
│                                             │
│  FAQ Accordion                              │
│                                             │
│  CTA Footer                                │
│                                             │
└─────────────────────────────────────────────┘
Status: DONE — marketing copy, pricing, FAQ all wired up
```

---

## Screen 2: Login `/login` — BUILT

```
┌─────────────────────────────────────────────┐
│                                             │
│         VectorFast Logo                     │
│                                             │
│    ┌───────────────────────────┐            │
│    │  Sign in with Google  [G] │            │
│    └───────────────────────────┘            │
│                                             │
│    Google OAuth -> Prisma -> MongoDB        │
│    On success -> redirect /dashboard        │
│                                             │
└─────────────────────────────────────────────┘
Status: DONE — NextAuth v5 + Prisma adapter + Google OAuth
```

---

## Screen 3: Dashboard `/dashboard` — PLACEHOLDER

```
┌─────────────────────────────────────────────┐
│ Header: Logo | Dashboard | Sign Out         │
├─────────────────────────────────────────────┤
│                                             │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐     │
│  │ + New   │  │ Session │  │ Session │     │
│  │  Logo   │  │  Card   │  │  Card   │     │
│  │         │  │ ┌─────┐ │  │ ┌─────┐ │     │
│  │  (big   │  │ │thumb│ │  │ │thumb│ │     │
│  │   plus  │  │ └─────┘ │  │ └─────┘ │     │
│  │   icon) │  │ "TaskPaw│  │ "MyApp  │     │
│  │         │  │  Logo"  │  │  Icon"  │     │
│  │         │  │ Mar 30  │  │ Mar 28  │     │
│  └────┬────┘  └────┬────┘  └────┬────┘     │
│       │            │            │           │
│       v            v            v           │
│   /create    /canvas/:id   /canvas/:id      │
│                                             │
└─────────────────────────────────────────────┘
Status: NOT BUILT — currently just placeholder cards
Needs: Session model, GET /api/sessions, session card grid
```

---

## Screen 4: Intake Wizard `/create` — NOT BUILT

### Step 1 of 2: "Tell Us About Your Product"

```
┌─────────────────────────────────────────────┐
│  Step indicator:  ● Step 1    ○ Step 2      │
├─────────────────────────────────────────────┤
│                                             │
│  Describe your product                      │
│  ┌─────────────────────────────────────┐    │
│  │ "Taskpaw is a task management app   │    │
│  │  for pet owners..."                 │    │
│  │                              47/500 │    │
│  └─────────────────────────────────────┘    │
│  (min 20 chars, soft nudge if under)        │
│                                             │
│  Reference images (optional)                │
│  ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐    │
│  │  Drop images here, or click browse  │    │
│  └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘    │
│  [thumb1 x] [thumb2 x] [thumb3 x]          │
│  "What do you like about these?"            │
│  (max 3 images, PNG/JPG/WEBP, 5MB each)    │
│                                             │
│  Brand Personality (pick 1-4)               │
│  ┌────────┐ ┌────────┐ ┌──────┐ ┌────────┐ │
│  │Playful │ │Minimal │ │ Bold │ │Elegant │ │
│  └────────┘ └────────┘ └──────┘ └────────┘ │
│  ┌──────────┐ ┌────────┐ ┌────────┐        │
│  │Technical │ │Friendly│ │Serious │        │
│  └──────────┘ └────────┘ └────────┘        │
│  ┌───────┐ ┌────────┐ ┌────────────┐       │
│  │Quirky │ │Premium │ │Approachable│       │
│  └───────┘ └────────┘ └────────────┘       │
│  ┌──────────┐ ┌───────┐ ┌────────┐         │
│  │Futuristic│ │ Retro │ │Organic │         │
│  └──────────┘ └───────┘ └────────┘         │
│  ┌──────────┐                               │
│  │Geometric │                               │
│  └──────────┘                               │
│  (14 pills total, max 4, shake on 5th)     │
│                                             │
│                          [Continue ->]      │
│  (enabled when desc >= 20 chars AND         │
│   >= 1 personality word selected)           │
│                                             │
└─────────────────────────────────────────────┘
```

### Step 2 of 2: "Choose Your Style Direction"

```
┌─────────────────────────────────────────────┐
│  [<- Back]    ● Step 1    ● Step 2          │
├─────────────────────────────────────────────┤
│                                             │
│  Pick a style (single select)               │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌──────┐ │
│  │  Flat  │ │Gradient│ │  Line  │ │  3D  │ │
│  │ Mascot │ │Abstract│ │  Mark  │ │Render│ │
│  │ [img]  │ │ [img]  │ │ [img]  │ │[img] │ │
│  │160x160 │ │160x160 │ │160x160 │ │160x  │ │
│  └────────┘ └────────┘ └────────┘ └──────┘ │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌──────┐ │
│  │Minimal │ │Playful │ │ Typo-  │ │ Icon │ │
│  │Geometrc│ │Charactr│ │graphic │ │Centrc│ │
│  │ [img]  │ │ [img]  │ │ [img]  │ │[img] │ │
│  └────────┘ └────────┘ └────────┘ └──────┘ │
│                                             │
│  Style Clusters & Tooltips:                 │
│  - flat_mascot: Cute character, simple      │
│    shapes, dot eyes, minimal detail         │
│  - gradient_abstract: Bold gradients with   │
│    abstract organic or geometric shapes     │
│  - line_mark: Clean single-weight line art  │
│  - 3d_rendered: Soft 3D with subtle depth   │
│  - minimal_geometric: Pure geometric shapes │
│  - playful_character: Expressive character  │
│  - typographic: Letterform-centric          │
│  - icon_centric: Single recognizable symbol │
│                                             │
│  ─────────────────────────────────────────  │
│                                             │
│  Color preference (single select)           │
│  ┌─────────────────────────────────────┐    │
│  │ ○ "I have brand colors"             │    │
│  │   -> [Primary*] [Secondary] [Accent]│    │
│  │      #6366F1     #EC4899    #F59E0B │    │
│  │      (required)  (optional) (opt)   │    │
│  ├─────────────────────────────────────┤    │
│  │ ○ "Suggest colors for my vibe"      │    │
│  │   -> palette auto-generated         │    │
│  ├─────────────────────────────────────┤    │
│  │ ○ "I'll decide later"              │    │
│  │   -> neutral tones, recolor later   │    │
│  └─────────────────────────────────────┘    │
│                                             │
│              [<- Back]  [Generate My Logo]   │
│              (Generate shows spinner on      │
│               click, becomes disabled)       │
│                                             │
└─────────────────────────────────────────────┘

IntakePayload assembled on submit:
{
  product_description: string,
  reference_images: [{ file_id, mime_type, base64, user_note }],
  personality_words: string[],     // 1-4 from curated list
  style_cluster: string,           // one of 8 cluster IDs
  color_preference: {
    mode: "custom" | "auto_suggest" | "neutral",
    colors: { primary, secondary?, accent? } | null
  }
}
```

---

## Screen 5: Loading Screen — NOT BUILT

```
┌─────────────────────────────────────────────┐
│                                             │
│                                             │
│           ┌───────────────┐                 │
│           │   ◯ ◯ ◯ ◯    │                 │
│           │  (morphing    │  200x200px      │
│           │   animation)  │                 │
│           └───────────────┘                 │
│                                             │
│     "Crafting your icon elements..."        │
│     (cycles every 3-4 seconds)              │
│                                             │
│     Messages in order:                      │
│     1. "Understanding your brand..."        │
│     2. "Analyzing your style references..." │
│        (only if images uploaded)            │
│     3. "Crafting your icon elements..."     │
│     4. "Generating variations..."           │
│     5. "Finalizing your options..."         │
│                                             │
│     > 45s: "Taking longer than usual..."    │
│     > 90s: "Something went wrong [Retry]"   │
│                                             │
└─────────────────────────────────────────────┘
Transition: 300ms fade-out -> Canvas fades in
```

---

## Screen 6: Canvas `/canvas/:id` — PARTIALLY BUILT

### Full 4-Zone Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ TOOLBAR (56px)                                                   │
│ Logo | "Untitled Logo" | Undo Redo | Shape ▼ | Grid | Safe |   │
│                                    Zoom -100%+ | Regen | Export │
├──────────┬──────────────────────────────────────┬───────────────┤
│ ELEMENT  │          CANVAS AREA                  │  PROPERTIES  │
│ GALLERY  │                                       │    PANEL     │
│ (260px)  │   ┌─────────────────────────┐         │   (280px)    │
│          │   │    Container Shape       │         │              │
│ ┌──────┐ │   │  ┌───────────────────┐  │         │ When nothing │
│ │thumb │ │   │  │                   │  │         │ selected:    │
│ │ ──── │ │   │  │   SVG Elements    │  │         │              │
│ │"Cat  │ │   │  │   on layers       │  │         │ Background:  │
│ │ mark"│ │   │  │                   │  │         │ Solid/Grad/  │
│ │  ✓   │ │   │  │   (drag, resize,  │  │         │ None         │
│ └──────┘ │   │  │    rotate, snap)  │  │         │ [color pick] │
│          │   │  │                   │  │         │ Suggested:   │
│ ┌──────┐ │   │  └───────────────────┘  │         │ [■] [■] [■] │
│ │thumb │ │   │                         │         │              │
│ │ ──── │ │   └─────────────────────────┘         │──────────────│
│ │"Dog  │ │                                       │ When element │
│ │ mark"│ │   Checkerboard = transparency         │ selected:    │
│ └──────┘ │   Container = export boundary         │              │
│          │                                       │ Position X/Y │
│ ┌──────┐ │                                       │ Scale %      │
│ │thumb │ │                                       │ Rotation °   │
│ │ ──── │ │                                       │ Opacity %    │
│ │"Paw  │ │                                       │ Flip H/V     │
│ │accent│ │                                       │ Duplicate    │
│ └──────┘ │                                       │ Remove       │
│          │                                       │──────────────│
│ Round 1  │                                       │ Recolor:     │
│ ──────── │                                       │ [●][●][●]   │
│ 5-6 elems│                                       │ (SVG colors) │
│          │                                       │──────────────│
│          │                                       │ Layers:      │
│          │                                       │ ☰ Cat mark   │
│          │                                       │ ☰ Paw accent │
│          │                                       │ (drag order) │
│          │                                       │ 👁 🔒 each  │
└──────────┴──────────────────────────────────────┴───────────────┘
```

### Toolbar Detail

```
┌─────────────────────────────────────────────────────────────────┐
│ [VF] │ "Untitled Logo"  │ ↩ ↪ │ Shape ▼ │ ⊞ │ ◎ │ − 100% + │ [Regenerate] [Export] │
│ logo   editable title    undo  container  grid safe  zoom       secondary     primary │
│        inline text field redo  dropdown   tog  tog   controls   button        button  │
└─────────────────────────────────────────────────────────────────┘

Container Shape Dropdown Options:
- iOS Squircle (default)
- Android Adaptive Circle
- Rounded Rectangle (+ corner radius input)
- Circle
- None / Freeform
```

### Element Gallery Detail (Left Sidebar)

```
┌──────────────┐
│ Element Card │  220 x 160px
│ ┌──────────┐ │
│ │          │ │  SVG preview on
│ │  [SVG]   │ │  light checkerboard
│ │          │ │
│ └──────────┘ │
│ "Simple white │  Description (2 lines max)
│  cat, dot..." │
│ Primary Mark  │  Type label
│           [✓] │  On-canvas badge (if placed)
└──────────────┘

Card States:
- "On canvas": blue left border (3px) + checkmark top-right
- "Available": no border, click to add at suggested position
- "Loading": shimmer animation during regeneration

Section dividers separate generation rounds:
── Round 1 ──
[card] [card] [card] [card]
── Round 2 ──
[card] [card]
```

### Properties Panel Detail (Right Sidebar)

```
WHEN NO ELEMENT SELECTED:
┌──────────────────────┐
│ Background           │
│                      │
│ [Solid] [Grad] [None]│  Type selector pills
│                      │
│ If Solid:            │
│ Color: [■ #1A1A1A]  │  Swatch + hex input
│                      │
│ If Gradient:         │
│ From:  [■ #F97316]  │
│ To:    [■ #EC4899]  │
│ Angle: [───●───] 135°│  Circular control
│ [Linear] [Radial]   │
│                      │
│ Suggested:           │
│ [■■■] [■■■] [■■■]   │  3 preset squares
│ (click to apply)     │
└──────────────────────┘

WHEN ELEMENT SELECTED:
┌──────────────────────┐
│ Transform            │
│ X: [180]  Y: [140]  │  Position inputs
│ Scale: [72] %        │  Percentage
│ Rotation: [0] °      │  + circular control
│ Opacity: [───●] 100% │  Slider + input
│                      │
│ Actions              │
│ [↔] [↕] [⊞] [🗑]    │  Flip H/V, Duplicate,
│                      │  Remove
│──────────────────────│
│ Colors               │
│ (click to change)    │
│ [●] [●] [●]         │  Detected SVG colors
│ Each opens popover   │  with color picker
│ Changes do global    │
│ find-replace in SVG  │
│──────────────────────│
│ Layers               │  Always visible
│ ☰ 👁 🔒 Cat mark    │  Drag to reorder
│ ☰ 👁 🔒 Paw accent  │  Eye = visibility
│ ☰ 👁 🔒 Background  │  Lock = position lock
│ Click = select on    │
│ canvas (bidirectional)│
└──────────────────────┘
```

### Canvas Interactions Reference

```
ACTION              TRIGGER                    BEHAVIOR
──────────────────  ─────────────────────────  ─────────────────────────
Select              Click element              8 resize handles + rotation handle + blue bbox
Deselect            Click empty / Escape       Handles disappear
Move                Drag selected element      Alignment guides appear (magenta, 8px snap)
Resize (proportional) Drag corner handle       Aspect ratio locked (Shift = free)
Resize (single axis)  Drag edge midpoint       One axis only
Rotate              Drag rotation handle       0-360° continuous (Shift = 15° snap)
Delete              Delete / Backspace         Remove from canvas, return to gallery
Pan                 Drag empty canvas          Move viewport
Zoom                Scroll wheel               25% - 400% range
Add element         Click gallery card         Places at suggested position
Undo                Ctrl+Z / Cmd+Z             30-action stack
Redo                Ctrl+Shift+Z / Cmd+Shift+Z
```

### Canvas Layers (back to front)

```
Layer 0: Checkerboard pattern (16px squares) — transparency indicator, NOT exported
Layer 1: Container shape — defines export boundary (1024x1024 export resolution)
         Dashed border (1px gray) when container != "none"
         Background fill (solid/gradient) rendered inside
Layer 2+: SVG elements — independent layers with individual transforms
          Can extend beyond container during editing
          Semi-transparent overlay shows what won't be exported
```

---

## Screen 7: Export Modal (overlay on Canvas) — NOT BUILT

```
┌─────────────────────────────────────────┐
│  Export Your Logo                    x   │
├─────────────────────────────────────────┤
│                                         │
│  ☐ iOS / macOS App Icon                 │
│    Xcode-ready .appiconset folder       │
│    All sizes 20pt-1024pt, @1x-@3x      │
│    Output: .zip with PNGs + Contents.json│
│                                         │
│  ☐ Android Adaptive Icon                │
│    Foreground + background layers       │
│    mipmap-mdpi through mipmap-xxxhdpi   │
│    Output: .zip with PNGs + XML         │
│                                         │
│  ☐ Web / PWA Favicons                   │
│    favicon.ico, 16/32/192/512px PNGs    │
│    site.webmanifest + meta-tags.html    │
│    Output: .zip                         │
│                                         │
│  ☐ OG / Social Image                   │
│    1200x630 Open Graph image            │
│    Background auto-derived from canvas  │
│    Output: .png                         │
│                                         │
│  ☐ SVG Source Files                     │
│    ○ Composed scene (single SVG)        │
│    ○ Individual elements (separate SVGs)│
│    ○ Color-tokenized (CSS vars + .css)  │
│                                         │
│  ☐ PNG (Custom Size)                    │
│    Size: [____] px  (64-4096, 1:1)     │
│    ☐ Transparent background             │
│                                         │
│  ─────────────────────────────────────  │
│  3 formats selected                     │
│                           [Download All]│
│  (triggers server-side render pipeline) │
└─────────────────────────────────────────┘
```

---

## Responsive Breakpoints

```
DESKTOP (>= 1024px)
  Canvas: 3-column (260px | flex | 280px)
  Sidebars always visible
  Full toolbar

TABLET (768-1023px)
  Left sidebar: collapses to 48px icon rail
    Click icon -> 280px overlay panel
  Right sidebar: slide-out panel on element select
  Toolbar: condensed (some items in overflow menu)

MOBILE (< 768px)
  MVP_BOUNDARY: Mobile canvas editing is OUT OF SCOPE
  Show "Best experienced on desktop" message
  Read-only preview + export option only
```

---

## Data Flow — The Complete Pipeline

```
USER JOURNEY & DATA FLOW
═══════════════════════════════════════════════════════════════

 INTAKE (client-side only, no API calls)
 ─────────────────────────────────────────
 Step 1 -> product_description + reference_images[] + personality_words[]
 Step 2 -> style_cluster + color_preference
           |
           |  "Generate My Logo" click
           |  POST /api/sessions  (creates session row)
           |  POST /api/sessions/:id/generate
           v
 AI AGENT (server-side LangGraph.js)
 ─────────────────────────────────────────
 1. Analyze reference images    -> OpenAI Vision (if refs uploaded)
 2. Build derived_style         -> LLM reasoning (no tool call)
 3. Plan element generation     -> 4-6 elements based on style_cluster
 4. Generate SVGs               -> Recraft API x 5-6 calls (parallel)
 5. Store SVGs                  -> Object storage (Supabase/S3)
 6. Assemble response           -> GenerationResponse
           |
           |  Returns: elements[], suggested_backgrounds[],
           |           suggested_canvas_setup
           v
 CANVAS (client-side composition)
 ─────────────────────────────────────────
 - Elements pre-positioned per suggested_canvas_setup
 - User drags/resizes/rotates/recolors
 - Auto-saves every 2s -> PATCH /api/sessions/:id/canvas
 - "Regenerate" -> POST /api/sessions/:id/generate (round 2+)
           |
           |  "Export" click
           v
 EXPORT (server-side rendering)
 ─────────────────────────────────────────
 - POST /api/sessions/:id/export
 - Server renders: resvg-js (SVG->PNG) + sharp (resize)
 - Assembles .zip per target (iOS/Android/Web/OG/SVG/PNG)
 - Returns download URL (signed, 1hr expiry)
```

---

## API Endpoints Summary

```
POST   /api/sessions                -> Create session
GET    /api/sessions                -> List user sessions (dashboard)
GET    /api/sessions/:id            -> Get full session (restore canvas)
PATCH  /api/sessions/:id            -> Update title
POST   /api/sessions/:id/generate   -> Trigger AI generation
PATCH  /api/sessions/:id/canvas     -> Auto-save canvas state
POST   /api/sessions/:id/export     -> Trigger export pipeline
GET    /api/sessions/:id/export/:eid-> Poll export status
GET    /api/elements/:id.svg        -> Fetch generated SVG
GET    /api/thumbnails/:id.png      -> Fetch element thumbnail
```

---

## What's Reusable from Current `/editor`

```
KEEP & EVOLVE                         REPLACE / RETHINK
────────────────────                  ────────────────────────
ColorPickerControl                    Lucide icon grid -> Element Gallery
  (react-colorful based)                (AI-generated SVGs, not icon picker)

SliderControl                         LogoPreview -> SVG Canvas Engine
  (label + range input)                 (multi-element, transforms, layers)

colors.ts helpers                     Single-icon store -> Session store
  (hex/rgb/hsv conversions)             (multi-element, canvas state, agent state)

Zustand + Zundo pattern               html-to-image export -> resvg-js pipeline
  (undo/redo architecture)              (server-side, multi-format)

Background controls concept           Shadow presets (not in PRD)
  (solid/gradient/transparent)        Padding slider (not in PRD)
                                      Lucide icon search (not in PRD)
Canvas checkerboard bg                Stroke width control (not in PRD)

Dark theme / design system
```

---

## Build Status Overview

| Screen | Route | Status | Notes |
|--------|-------|--------|-------|
| Landing Page | `/` | DONE | Marketing copy, pricing, FAQ |
| Login | `/login` | DONE | Google OAuth + Prisma + MongoDB |
| Dashboard | `/dashboard` | PLACEHOLDER | Needs session model + API |
| Intake Wizard | `/create` | NOT BUILT | 2-step form, pure frontend |
| Loading Screen | (inline) | NOT BUILT | Animation + timed messages |
| Canvas | `/canvas/:id` | PARTIAL | Current /editor has ~10% of PRD canvas |
| Export Modal | (overlay) | NOT BUILT | 6 export targets, server pipeline |

---

## Recommended Figma Wireframe Order

Design these screens in this order — each builds on the previous:

1. **Intake Step 1** — simplest screen, pure form
2. **Intake Step 2** — style grid + color preference
3. **Loading Screen** — animation + text cycling, minimal layout
4. **Canvas: Overall Layout** — 4-zone layout (toolbar, gallery, canvas, properties)
5. **Canvas: Element Gallery** — card states, round dividers
6. **Canvas: Properties Panel** — two modes (background vs element selected)
7. **Canvas: Toolbar** — all controls laid out
8. **Export Modal** — 6 targets with sub-options
9. **Dashboard** — session card grid with states
