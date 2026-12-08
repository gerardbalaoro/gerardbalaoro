---
version: 1.0
name: Gerard's Design System
description: Editorial design system for gerardbalaoro.dev and gerard.software, built on softly tinted olive neutrals, Tailwind CSS lime accents, OpenMono, Inter, and square controls.
colors:
  background: "olive-100 (oklch(96.6% 0.005 106.5))"
  foreground: "olive-950 (oklch(15.3% 0.006 107.1))"
  primary: "lime-400 (oklch(84.1% 0.238 128.85))"
  on-primary: "lime-950 (oklch(27.4% 0.072 132.109))"
  body: "olive-700 (oklch(39.4% 0.023 107.4))"
  text-muted: "olive-600 (oklch(46.6% 0.025 107.3))"
  surface: "#FFFFFF"
  subtle-fill: "olive-100 (oklch(96.6% 0.005 106.5))"
  neutral-control: "olive-200 (oklch(93% 0.007 106.5))"
  accent: "olive-200 (oklch(93% 0.007 106.5))"
  on-accent: "olive-950 (oklch(15.3% 0.006 107.1))"
  border: "olive-300 (oklch(88% 0.011 106.6))"
  focus: "lime-700 (oklch(53.2% 0.157 131.589))"
  dark:
    background: "olive-950 (oklch(15.3% 0.006 107.1))"
    foreground: "olive-50 (oklch(98.8% 0.003 106.5))"
    primary: "lime-400 (oklch(84.1% 0.238 128.85))"
    on-primary: "lime-950 (oklch(27.4% 0.072 132.109))"
    body: "olive-300 (oklch(88% 0.011 106.6))"
    text-muted: "olive-400 (oklch(73.7% 0.021 106.9))"
    surface: "olive-900 (oklch(22.8% 0.013 107.4))"
    subtle-fill: "olive-950 (oklch(15.3% 0.006 107.1))"
    neutral-control: "olive-900 (oklch(22.8% 0.013 107.4))"
    accent: "olive-800 (oklch(28.6% 0.016 107.4))"
    on-accent: "olive-50 (oklch(98.8% 0.003 106.5))"
    border: "olive-800 (oklch(28.6% 0.016 107.4))"
    focus: "lime-400 (oklch(84.1% 0.238 128.85))"
typography:
  display:
    fontFamily: OpenMono
    fontSize: clamp(39px, 3.6vw + 20px, 64px)
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  section-title:
    fontFamily: OpenMono
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.3
  navigation:
    fontFamily: OpenMono
    fontSize: 15px
    fontWeight: 400
  lead:
    fontFamily: Inter Variable
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: Inter Variable
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
  action:
    fontFamily: OpenMono
    fontSize: 14px
    fontWeight: 700
rounded:
  square: 0px
spacing:
  gutter: 16px
  edge: 24px
  section-space: 72px
  page-max: 1728px
  action-height: 36px
  touch-target: 44px
---

# Gerard Software Design System

## Overview

A calm, editorial developer-site design system shared by `gerardbalaoro.dev` and `gerard.software`. Light-weight monospace display headlines set the tone; plain sans-serif prose does the explaining. Softly green-tinted `olive` neutrals give surfaces warmth without muddying typography, while Tailwind CSS `lime` drives primary actions, hover highlights, and focus states.

## Colors

Built on Tailwind CSS `olive` neutrals (`--color-olive-50` through `--color-olive-950`) paired with Tailwind CSS `lime` (`--color-lime-100` through `--color-lime-950`) for primary actions and accents.

| Role                  | Light (`:root`)         | Dark (`.dark`)             | Use                                                                                                                                                 |
| --------------------- | ----------------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Page background       | `olive-100` (`#f4f4f0`) | `olive-950` (`#0c0c09`)    | Full-viewport ground (`--background`). Warm olive paper on light so white cards lift.                                                               |
| Ink                   | `olive-950` (`#0c0c09`) | `olive-50` (`#fbfbf9`)     | Display type, headings, and light-mode `G` mark (`--foreground`).                                                                                   |
| Primary fill          | `lime-400` (`#9ae600`)  | `lime-400` (`#9ae600`)     | Filled primary actions, dark-mode `G` mark, and text selection (`--primary`).                                                                       |
| On-primary            | `lime-950` (`#192e03`)  | `lime-950` (`#192e03`)     | Text and icons on primary actions (`--primary-foreground`).                                                                                         |
| Body copy             | `olive-700` (`#474739`) | `olive-300` (`#d8d8d0`)    | Descriptions and prose (`--body`).                                                                                                                  |
| Muted copy            | `olive-600` (`#5b5b4b`) | `olive-400` (`#abab9c`)    | Hero leads and quieter navigation labels (`--muted-foreground`).                                                                                    |
| Raised surface        | `#FFFFFF`               | `olive-900` (`#1d1d16`)    | Cards, stack grid cells, popovers, and dropdown menus (`--card`, `--popover`).                                                                      |
| Command fill          | `olive-100` (`#f4f4f0`) | `olive-950` (`#0c0c09`)    | Recessed copyable install-command blocks (`--muted`; text `--code-foreground`: `olive-950` light / `lime-200` dark) with a `2px` `--ring` left bar. |
| Secondary control     | `olive-200` (`#e8e8e3`) | `olive-900` (`#1d1d16`)    | Secondary social icon buttons (`--secondary`); hover steps to `--secondary-hover`.                                                                  |
| Neutral hover surface | `olive-200` (`#e8e8e3`) | `olive-800` (`#2b2b22`)    | Ghost button and menu hover fills (`--accent` / `--accent-foreground`).                                                                             |
| Tag surface           | `lime-100` / `lime-700` | `lime-400/14` / `lime-300` | Project and repository tags (`--tag` / `--tag-foreground`).                                                                                         |
| Fine rule             | `olive-300` (`#d8d8d0`) | `olive-800` (`#2b2b22`)    | Section dividers, stack hairlines, and card rings (`--border`, `--input`).                                                                          |
| Active / focus accent | `lime-500` / `lime-700` | `lime-400` (`#9ae600`)     | Active nav bar, command left bar, and link underlines (`--ring`); keyboard focus outline uses `lime-700` (light) / `lime-400` (dark).               |

Inline editorial and repository links render in `--foreground` underlined with `--ring`, shifting to `lime-700` (light) or `lime-300` (dark) on hover. Social icons use monochrome `currentColor` so they adapt seamlessly to both themes.

## Brand Mark & Favicons

- **Header `G` mark (`src/components/shell.tsx`):** Renders in `--foreground` (deep olive) on light mode and `--primary` (`lime-400`) on dark mode.
- **Adaptive SVG favicon (`public/favicon.svg`):** Uses `prefers-color-scheme` with circle-mask safezone padding (`132×132` mark centered in `256×256`) — solid `#5a9a06` squircle with a luminous `#f6feea` → `#c3f974` `G` in light mode, and solid `#31500c` squircle with a `#a3e635` → `#65b800` `G` in dark mode.
- **Static fallbacks:** `public/favicon.ico` (`48×48`, `32×32`, `16×16`) and `public/apple-touch-icon.png` (`180×180`) render the light-mode `#5a9a06` squircle with the luminous `#f6feea` → `#c3f974` `G`.

## Typography

- **OpenMono** (self-hosted in `src/assets/fonts/`) is used for display headings, section titles, navigation, command snippets, and primary action labels. Section titles use regular weight (`400`) with a subtle `0.2px` text stroke rather than bold weight.
- **Inter Variable** (`@fontsource-variable/inter`) is used for hero leads and body prose.
- **Casing:** Use Title Case for headings, navigation items, and buttons; preserve exact casing for project showcase names (`dotfiles`, `skills`, `G Code`, `agentsrc`) and domain names (`gerard.software`).
- **Display scale:** `clamp(2.4375rem, 3.6vw + 1.25rem, 4rem)`, weight `400`, line-height `1.05`, tracking `-0.03em`.

## Layout

- **Desktop (`lg:`):** Centered `max-w-432` (`1728px`) composition with `24px` outer edge inset (`px-6`) and `16px` column gutter (`gap-4`) on a 5-column grid (`lg:grid-cols-5`). Column 1 anchors the geometric `G` brand mark; columns 2–4 (`lg:col-span-3 lg:col-start-2`) align the primary navigation directly above the hero and content sections, with the theme cycle button pinned to column 5.
- **Tablet & Mobile (`< lg`):** Left-aligned `G` brand mark with centered inline nav (`sm+`) or collapsed navigation dropdown (`< sm`) after `ThemeCycle` on the right; `<main>` centers at `max-w-3xl` with `24px` horizontal inset.
- **Scrolling:** Native document scrolling with a passive `window` scroll listener (`src/components/page-scroll.tsx`) driving the sticky hide-on-scroll-down / reveal-on-scroll-up header.
- **Section rhythm:** Separate major content blocks (hero, stack, project showcase) with `1px` `border-border` top rules and generous vertical spacing.

## Elevation & Shapes

- **Square geometry (`0px` radius):** All buttons, popovers, command rows, cards, and stack cells use `rounded-none`.
- **Flat surfaces:** Rules and whitespace separate flat sections and showcase items. The mobile navigation popover uses a fine `1px` border ring and subtle shadow.

## Motion & Micro-interaction

- No ambient background animations; the identity relies on typography, lime tones, and grid alignment.
- Interactive controls ease color and press states over `160ms` (`active:scale-97` with `motion-reduce:active:scale-100`).
- Keyboard focus always renders a `2px` outline (`lime-700` light / `lime-400` dark) with a `2px` offset.

## Components

- **Buttons (`src/components/ui/button.tsx`):** `ui-sdk` base, `0px` corners, `36px` default (`h-9`) or `40px` hero (`h-10`, `px-5`, `OpenMono` bold) height, `16px` default horizontal padding, `8px` icon gap, outlined muted disabled state.
- **Command blocks (`src/components/command-block.tsx`):** Recessed `--muted` strip with a `2px` `--ring` left bar and an inline copy button (`Copy` → `Check` confirmation).
- **Navigation (`src/components/shell.tsx`)** is shared across `gerardbalaoro.dev` and `gerard.software`. Inline links appear at `sm` and above and align to column 2 at `lg` and above. At smaller widths, a UI SDK menu opens as a popover below its trigger, next to the theme control.
- **Theme cycle (`src/components/theme.tsx`):** Cycles `system` → `light` → `dark` with `localStorage` persistence and a pre-paint init script in `src/routes/__root.tsx`.
- **Icons (`src/components/ui/svgs/`):** Sourced from the shadcn `@svgl` registry. Social icons (`GitHub`, `X`, `LinkedIn`) are monochrome `currentColor`; stack icons (`TypeScript`, `React`, `TanStack`, `Hono`, `PHP`, `Laravel`) render with light/dark variants where provided.
