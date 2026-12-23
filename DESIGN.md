# How Lumen Player Web is designed

## Overview

Lumen Player Web pairs the technical clarity of monospace developer tooling with the **real color grading of the native Lumen Player macOS app** (`video-player/src/app.css`). Rather than adopting an unrelated marketing palette, the site sits on deep graphite grounds (`#0b0b0c`, `#131314`, `#1a1a1c`), warm bone ink (`#f2f0ec`), and a single vermilion accent (`#f2603a`) for primary actions, active states, and timeline progress.

Structural geometry stays crisp and intentional: `JetBrains Mono` (self-hosted for strict CSP compliance), `3px` corner radii on controls and cards, `2px` / `4px` structural borders, and hard `4px` offset shadows on interactive elements. In the hero, real 16:9 macOS app screenshots sit inside a subtle `10px` rounded window frame so visitors see the authentic playback chrome, Audio & EQ inspector, Video & shaders inspector, and local-first Library Hub immediately.

## Colors

All values match the native app's design tokens, extended with warm-bone paper tokens for the optional light theme.

### Dark Mode (default — matches the macOS app)

| token | value | use |
|---|---|---|
| `--canvas` | `#0b0b0c` | Page ground, hero band, code block interiors |
| `--surface` | `#131314` | Alternating surface bands, cards, docs sidebar |
| `--surface-elevated` | `#1a1a1c` | Secondary buttons, command bar, code panel header |
| `--surface-hover` | `#222225` | Hover state for dark interactive surfaces |
| `--ink` | `#f2f0ec` | Primary text, headings, brand wordmark |
| `--ink-secondary` | `#c6c1b9` | Body copy, descriptions, table values |
| `--ink-tertiary` / `--code-string` | `#9e9a93` | Comments, metadata, muted syntax tokens |
| `--muted` | `#96918a` | Captions, footer notes, group labels |
| `--accent` | `#f2603a` | Primary CTAs, active tabs/cards, EQ bars, playhead |
| `--accent-muted` | `#ff7350` | Hover state for primary accent elements |
| `--accent-bright` | `#ff8e70` | Inline links, spec keys, code string highlights |
| `--accent-tint` | `#2a1813` | Subtle hover fill on dark nav links and stack cards |
| `--on-accent` | `#1a0c07` | High-contrast ink on `#f2603a` (~5.9:1, WCAG AA+) |
| `--border` | `#2e2e32` | Structural borders (`2px` thin, `4px` thick) |
| `--border-strong` | `#434348` | Secondary buttons, command bar, QR frame |
| `--inline-code-bg` | `#241713` | Inline code background inside docs prose |
| `--inline-code-fg` | `#ff9c82` | Inline code text inside docs prose |
| `--inline-code-border` | `#5c2d20` | Inline code border inside docs prose |
| `--shadow` | `#000000` | Hard `4px 4px 0 0` offset shadow |

### Light Mode (`[data-theme="light"]` — warm bone paper)

| token | value | use |
|---|---|---|
| `--canvas` | `#f2f0ec` | Page background, inverted from dark bone ink |
| `--canvas-alt` | `#e9e5de` | Subtle alternate surface reference |
| `--surface` | `#131314` | Dark graphite feature bands for cinema contrast |
| `--ink` | `#131314` | Primary text, borders, hard shadows |
| `--ink-secondary` | `#34312d` | Body copy and descriptions |
| `--muted` | `#635f59` | Captions and metadata |
| `--accent` | `#f2603a` | Retained across both themes |
| `--accent-tint` | `#ffd9ce` | Soft ember wash for hovers, table headers, inline code, blockquotes |
| `--border` / `--shadow` | `#131314` | Structural borders and hard offset shadows |

## Typography

`JetBrains Mono` (self-hosted via `@fontsource/jetbrains-mono` Latin 400, 400 italic, 500, 700) is the sole typeface across UI, headings, prose, and code.

| token | size | weight | leading | tracking | use |
|---|---:|---:|---:|---:|---|
| `--text-hero` | `clamp(2.125rem, 5.2vw, 3.75rem)` | 400 (700 on subpages) | 1.1 | -0.0375em | Hero headlines |
| `--text-section` | `clamp(1.75rem, 3.8vw, 3.046875rem)` | 700 | 1.2 | -0.05em | Section headings |
| `--text-card-title` | `1.25rem` | 700 | 1.25 | -0.03em | Stack explorer card titles |
| `--text-body-large` | `1.125rem` | 400 | 1.78 | -0.03em | Hero lead copy |
| `--text-body` | `0.9375rem` | 400 | 1.65 | normal | Body paragraphs, docs prose |
| `--text-nav` | `0.875rem` | 400 / 500 | 1.65 | normal | Navigation links |
| `--text-button` | `0.8203125rem` | 700 | 1.5 | normal | Buttons, copy triggers |
| `--text-label` | `0.8125rem` | 400 / 700 | 1.45 | normal | Captions, table cells, metadata |
| `--text-code` | `0.8125rem` | 400 | 1.65 | normal | Code panels and CLI commands |

Timecodes, file sizes, SHA-256 digests, and dB readouts apply `.tabular` (`tabular-nums lining-nums`).

## Layout

- Max container width: `1120px` (`--max-w`); narrow docs/download container: `840px`.
- Band vertical rhythm: `4.6875rem` (`75px`) desktop, `3.5rem` (`56px`) below `760px`.
- Surface alternation: sections alternate cleanly between `--canvas` (`#0b0b0c`) and `--surface` (`#131314`), separated by `4px` solid `--border` rules.
- Sticky header (`68px` min-height): brand mark left, nav links (`Docs`, `Download`, `GitHub`) center, theme toggle + `Get App` CTA right. Collapses to a hamburger menu below `760px`.
- Hero: centered headline, lead copy, primary/secondary CTA pair, centered Homebrew copy bar, release metadata note, and the tabbed **real app screenshot showcase** (`max-width: 1020px`).

## Visual language

### Brand Mark (`src/components/Mark.astro`)

Mirrors the native macOS app icon and `Mark.svelte`: a horizontal rounded viewport rectangle in `currentColor` above a timeline track whose watched segment and playhead circle are painted in `--accent` (`#f2603a`).

### Real App Screenshot Showcase (`public/screenshots/`)

Four `1920×1080` WebP screenshots captured from the compiled Lumen Player Svelte/Tailwind UI over a sample 4K HDR10 frame:

- `player-hero.webp` — Playback view with `FloatingOSC`, chapter markers, and `4K · HDR · HW` status pill (`loading="eager"`, `fetchpriority="high"`).
- `player-inspector-audio.webp` — Inspector sheet on Audio & EQ (`Cinema` preset active).
- `player-inspector-video.webp` — Inspector sheet on Video & shaders (`Lumen Player crisp` active, Ambient light on).
- `library-hub.webp` — Local-first Library Hub in `#0b0b0c` / `#131314`.

Screenshots sit inside `.app-frame` (`border-radius: 10px`) with a `1px solid rgb(255 255 255 / 0.14)` hairline and soft cinema elevation in dark mode, or a `4px solid #131314` border with a hard `6px 6px 0 0 #131314` offset shadow in light mode. The caption explicitly notes that a sample frame is shown.

## Components

### Buttons (`.btn`, `.btn-primary`, `.btn-secondary`)

- `2px` border, `3px` radius, hard `4px 4px 0 0 var(--shadow)` offset shadow (presses down to `2px 2px`).
- Primary: `#f2603a` fill, `#1a0c07` text, `#1a0c07` border; hover `#ff7350`.
- Secondary: `#1a1a1c` fill, `#f2f0ec` text, `#434348` border in dark mode; `#f2f0ec` fill, `#131314` text/border in light mode.

### Command Copy Bar (`.cmd-bar`)

- Inline `$` prompt in `--accent`, horizontally scrollable monospace command, and vermilion `Copy` button that flips to `#131314` / `#ff8e70` (`Copied`) for 1.6s.

### Stack Explorer (`src/components/StackExplorer.astro`)

- 44/56 split pairing 4 keyboard-accessible `4px`-bordered cards on the left with a full-height `#0b0b0c` code panel on the right.
- Active card switches to `#f2603a` fill with `#1a0c07` text and hard offset shadow.
- Syntax tokens: `.tok-k` (`#f2f0ec`), `.tok-a` (`#f2603a`), `.tok-s` (`#ff8e70`), `.tok-c` / `.tok-p` (`#9e9a93`).

### 10-Band EQ Preview (`#eq-demo`)

- Uses the exact frequency labels (`31`, `62`, `125`, `250`, `500`, `1k`, `2k`, `4k`, `8k`, `16k`) and exact dB values from `video-player/src/lib/format.ts` (`Cinema`, `Voice`, `Music`, `Night`, `Flat`), with live dB readouts above each bar.

### Cards & Spec Tables

- Cards (`.card`): `4px` solid border, `3px` radius, optional `#f2603a` header bar (`.card-accent-header`) with `#1a0c07` text.
- Spec tables (`.spec-table`): `4px` outer border, `2px` row dividers, `168px` key column on desktop (collapses to 1 column below `900px`).

### Docs Layout (`src/layouts/DocsLayout.astro`)

- Sticky `260px` sidebar (`top: 92px`) + `72ch` prose column.
- Active doc link highlights in `#f2603a` with `#1a0c07` text.
- Code blocks automatically receive a top-right `Copy` button.

## Responsive behavior

- **`<= 900px`**: `.split`, `.split-40-60`, `.split-equal`, `.docs-shell`, and `.docs-index-grid` collapse to a single column; `.docs-nav` becomes static; `.spec-table` stacks key above value.
- **`<= 760px`**: `--section-py` tightens to `3.5rem`; desktop nav links and `Get App` collapse into the mobile drawer; hero and button rows stretch full-width vertically; EQ bars tighten gap to `4px`.

## Accessibility & Motion

- Default dark mode (`#f2f0ec` on `#0b0b0c`) and warm-bone light mode (`#131314` on `#f2f0ec`) both exceed WCAG AAA for body copy; `#1a0c07` on `#f2603a` meets WCAG AA+ (~5.9:1).
- All tablists (screenshot showcase and Stack Explorer) support `Arrow`, `Home`, and `End` keys with `aria-selected` and roving `tabindex`.
- Focus rings use `3px solid var(--accent)` with `2px` offset.
- `prefers-reduced-motion: reduce` disables smooth scrolling and collapses transition/animation durations.

## Avoid

- Reintroducing unrelated accents (lavender `#b0baff`, cyan `#00fff5`, neon purple/blue).
- Pure `#ffffff` / `#000000` flat defaults in place of `#f2f0ec` warm bone and `#0b0b0c` / `#131314` graphite.
- Blurred drop shadows on buttons/cards (keep cinema elevation reserved exclusively for `.app-frame`).
- Hardcoded fake UI mockups where a real screenshot from `public/screenshots/` exists.
