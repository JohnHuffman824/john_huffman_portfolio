---
title: Portfolio Style Guide
type: guide
status: active
area: portfolio
created: 2026-03-19
updated: 2026-03-19
tags: [design, styling, portfolio]
---

# Portfolio Style Guide

Visual design system for jackhuffman.com. Adapted from the PlaySmith and ConstructAI design systems.

## Design Philosophy: Refined Minimalism

Every element earns its place through exceptional craft. The portfolio should feel like a premium product — clean, spacious, and intentionally designed.

**Core Principles:**

1. **Precision over decoration** — Clean lines, intentional spacing, no visual clutter
2. **Premium micro-interactions** — Small animations that feel polished and responsive
3. **Layered depth** — Visual hierarchy through shadows and elevation, not heavy borders
4. **Gray-first color** — Gray is the primary interface color. Saturated color only for links, accents, and attention direction
5. **One loud thing** — Each section has exactly one prominent element. Everything else is subordinate
6. **Spring physics** — Signature easing on all scale transforms gives subtle overshoot that elevates every interaction

---

## Color System

### Core Tokens (CSS Custom Properties)

**Light Mode (Default):**

| Token                  | Value                   | Use                        |
|------------------------|-------------------------|----------------------------|
| `--background`         | `#fafafa`               | Page background            |
| `--foreground`         | `#0a0a0a`               | Primary text               |
| `--card`               | `#ffffff`               | Card surfaces              |
| `--card-border`        | `#e5e5e5`               | Card outlines              |
| `--muted`              | `#f5f5f5`               | Subdued backgrounds        |
| `--muted-foreground`   | `#717171`               | Secondary text, captions   |
| `--accent`             | `#3b82f6`               | Links, interactive accent  |
| `--accent-hover`       | `#2563eb`               | Link/button hover          |
| `--accent-light`       | `rgba(59,130,246,0.08)` | Accent tint backgrounds    |
| `--border`             | `rgba(0,0,0,0.08)`      | Subtle dividers            |
| `--ring`               | `rgba(59,130,246,0.4)`  | Focus ring                 |

**Dark Mode:**

| Token                  | Value                         | Use                        |
|------------------------|-------------------------------|----------------------------|
| `--background`         | `oklch(0.14 0.01 250)`        | Page background            |
| `--foreground`         | `oklch(0.95 0 0)`             | Primary text               |
| `--card`               | `oklch(0.18 0.01 250)`        | Card surfaces              |
| `--card-border`        | `oklch(0.28 0.01 250)`        | Card outlines              |
| `--muted`              | `oklch(0.20 0.01 250)`        | Subdued backgrounds        |
| `--muted-foreground`   | `oklch(0.55 0.01 250)`        | Secondary text             |
| `--accent`             | `#60a5fa`                     | Links, interactive accent  |
| `--accent-hover`       | `#93bbfd`                     | Link/button hover          |
| `--accent-light`       | `rgba(96,165,250,0.1)`        | Accent tint backgrounds    |
| `--border`             | `rgba(255,255,255,0.08)`      | Subtle dividers            |
| `--ring`               | `rgba(96,165,250,0.4)`        | Focus ring                 |

### Usage Rules

- **Never hardcode** colors like `#fff`, `white`, `gray-600` — always use CSS variable tokens
- **Accent blue** for links, buttons, and interactive highlights only
- **Muted foreground** for secondary text, descriptions, metadata
- **Card border** on every card — cards always have a `1px solid` border for clean definition

---

## Typography

### Font Stack

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

Inter is a clean, modern sans-serif optimized for screens. Falls back to system fonts.

### Scale

| Element          | Size   | Weight | Tracking     | Tailwind                          |
|------------------|--------|--------|--------------|-----------------------------------|
| Hero heading     | 48px   | 700    | -0.03em      | `text-5xl font-bold tracking-tight` |
| Page title (h1)  | 36px   | 700    | -0.02em      | `text-4xl font-bold tracking-tight` |
| Section title    | 24px   | 600    | -0.01em      | `text-2xl font-semibold`          |
| Card title       | 20px   | 600    | normal       | `text-xl font-semibold`           |
| Subtitle         | 18px   | 400    | normal       | `text-lg`                         |
| Body             | 16px   | 400    | normal       | `text-base`                       |
| Labels / Tags    | 14px   | 500    | normal       | `text-sm font-medium`             |
| Captions         | 12px   | 400    | normal       | `text-xs`                         |

### Rules

- Global: `-webkit-font-smoothing: antialiased`
- Large headings (h1, hero): `tracking-tight` for visual density
- Body text: `leading-relaxed` (1.625 line height) for comfortable reading
- Max prose width: `65ch` for optimal readability

---

## Spacing

### 4px Base Rhythm

All spacing uses multiples of 4px.

| Token | Value | Use                                            |
|-------|-------|------------------------------------------------|
| 1     | 4px   | Icon-text micro gaps                           |
| 2     | 8px   | Tight padding, tag internal padding            |
| 3     | 12px  | Default flex gap, small component spacing      |
| 4     | 16px  | Card content padding, standard gaps            |
| 6     | 24px  | Card padding, section inner spacing            |
| 8     | 32px  | Between cards/groups within a section          |
| 12    | 48px  | Between major page sections                    |
| 16    | 64px  | Page top/bottom padding                        |
| 24    | 96px  | Hero section vertical padding                  |

### Grouping by Proximity

- **8px:** Within a group (tag text to border, icon to label)
- **16-24px:** Between groups within a section
- **48-64px:** Between major sections
- Ratio should be at least 3:1 (inter-section to intra-section)

---

## Borders & Corners

### Border Radius

| Component       | Radius | Tailwind      |
|-----------------|--------|---------------|
| Tags / Badges   | 9999px | `rounded-full` |
| Buttons         | 8px    | `rounded-lg`  |
| Cards           | 12px   | `rounded-xl`  |
| Inputs          | 8px    | `rounded-lg`  |

### Border Widths

- Default: `1px solid var(--border)` — subtle dividers
- Card: `1px solid var(--card-border)` — stronger definition
- Focus ring: `0 0 0 3px var(--ring)` as box-shadow

---

## Shadows & Elevation

### Dual-Layer Shadow Scale

Every shadow uses two layers: tight for definition, diffused for atmosphere.

| Level      | Value                                                                 | Use              |
|------------|-----------------------------------------------------------------------|------------------|
| **Low**    | `0 1px 2px rgb(0 0 0 / 0.04), 0 4px 8px -2px rgb(0 0 0 / 0.06)`     | Card resting     |
| **Medium** | `0 2px 4px rgb(0 0 0 / 0.04), 0 8px 16px -4px rgb(0 0 0 / 0.10)`    | Card hover       |
| **High**   | `0 4px 8px rgb(0 0 0 / 0.04), 0 16px 32px -8px rgb(0 0 0 / 0.12)`   | Prominent hover  |

### Dark Mode Shadows

- Low: `0 1px 3px rgb(0 0 0 / 0.3), 0 4px 12px rgb(255 255 255 / 0.03)`
- Medium: `0 2px 6px rgb(0 0 0 / 0.4), 0 8px 20px rgb(255 255 255 / 0.04)`
- High: `0 4px 12px rgb(0 0 0 / 0.5), 0 12px 28px rgb(255 255 255 / 0.06)`

---

## Animations & Motion

### Duration Scale

| Duration | Name     | Use                                         |
|----------|----------|---------------------------------------------|
| 80ms     | press    | Button press feedback (`:active`)           |
| 150ms    | micro    | Spring micro-interactions, scale transforms |
| 200ms    | standard | Color transitions, hover states             |
| 300ms    | normal   | Section transitions                         |
| 400ms    | reveal   | Card entrance animations                    |
| 500ms    | slow     | Page-level transitions                      |

### Easing Functions

| Name       | Value                                    | Use                                 |
|------------|------------------------------------------|-------------------------------------|
| Standard   | `ease-out`                               | Entrances, hover states             |
| Exit       | `ease-in`                                | Closing, hiding                     |
| **Spring** | `cubic-bezier(0.34, 1.56, 0.64, 1)`     | **Signature** — button hover, card scale, toggle pop |

### Key Animations

**Card Entrance (Staggered Reveal):**
```css
@keyframes card-reveal {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.card {
  animation: card-reveal 400ms ease-out both;
  animation-delay: calc(var(--index) * 80ms);
}
```

**Card Hover Lift:**
```css
.card {
  transition: transform 200ms cubic-bezier(0.34, 1.56, 0.64, 1),
              box-shadow 200ms ease-out;
}

.card:hover {
  transform: translateY(-4px) scale(1.01);
  box-shadow: var(--shadow-high);
}
```

**Button Interactions:**
```css
.button {
  transition: transform 150ms cubic-bezier(0.34, 1.56, 0.64, 1),
              background-color 200ms, color 200ms;
}

.button:hover {
  transform: scale(1.02);
}

.button:active {
  transform: scale(0.95);
  transition-duration: 80ms;
}
```

**Hero Text Fade-Up:**
```css
@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-title {
  animation: fade-up 600ms ease-out both;
}

.hero-subtitle {
  animation: fade-up 600ms ease-out 150ms both;
}

.hero-actions {
  animation: fade-up 600ms ease-out 300ms both;
}
```

**Section Scroll Reveal (Intersection Observer):**
```css
.section[data-visible="false"] {
  opacity: 0;
  transform: translateY(30px);
}

.section[data-visible="true"] {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 500ms ease-out, transform 500ms ease-out;
}
```

### Reduced Motion

Every animation MUST include a reduced motion fallback:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Interactive States

```css
.interactive {
  cursor: pointer;
  outline: none;
  transition: all 200ms;
}

.interactive:hover {
  color: var(--accent);
}

.interactive:focus-visible {
  box-shadow: 0 0 0 3px var(--ring);
  border-radius: 4px;
}

.interactive:active {
  transform: scale(0.97);
}
```

- Focus ring on `:focus-visible` only (keyboard), not `:focus`
- All clickable elements get `cursor: pointer`
- Disabled state: `opacity: 0.5; pointer-events: none`

---

## Component Patterns

### Navigation Header

- Fixed or sticky at top
- Clean white/dark background with subtle bottom border
- Name on left, nav links on right
- Active link indicated with accent color + medium weight
- Hover: subtle color transition to accent

### Project Cards

- `rounded-xl` with `1px solid var(--card-border)`
- `bg-card` background
- 24px internal padding
- Hover: lift + shadow escalation (translateY(-4px) + shadow-medium → shadow-high)
- Staggered entrance animation (80ms delay between cards)
- Content structure: Title → Subtitle → Description → Features → Tech Tags → Link

### Tech Tags

- `rounded-full` pill shape
- `bg-muted` background, `var(--foreground)` text at reduced opacity
- 12px font, medium weight
- 4px vertical / 12px horizontal padding
- No hover state — purely informational

### Section Headers

- Large, bold heading with tight tracking
- Optional muted subtitle below
- 48px spacing above, 24px below

### Buttons

- Primary: `bg-accent`, white text, `rounded-lg`
- Secondary: transparent background, `border 1px solid var(--card-border)`, `rounded-lg`
- Both: spring hover scale(1.02), press scale(0.95)
- 14px medium weight text
- 10px vertical / 20px horizontal padding

### Footer

- Subtle top border
- Muted text, small font
- Links to GitHub/LinkedIn
- Clean, minimal — not a focus area

---

## Page Intensity Levels

Not every page needs the same visual treatment.

| Page     | Level | Treatment                                                |
|----------|-------|----------------------------------------------------------|
| Home     | 3     | Hero fade-up, featured project cards with hover lift     |
| Projects | 2     | Staggered card reveals, hover interactions               |
| About    | 2     | Clean typography, experience card, tech grid             |

---

## Layout

### Container

- Max width: `max-w-3xl` (768px) for text-heavy content
- Centered: `mx-auto`
- Horizontal padding: `px-6` (24px)
- Responsive: full-width on mobile with padding

### Page Structure

```
<header>  — Fixed/sticky nav
<main>    — Content, flex-1
<footer>  — Pinned to bottom via flex
```

Body: `min-h-screen flex flex-col`

---

## Accessibility

- All interactive elements reachable via Tab
- Focus ring on `:focus-visible` only
- `prefers-reduced-motion: reduce` disables all animation
- `prefers-color-scheme: dark` triggers dark mode (when implemented)
- Minimum 4.5:1 contrast ratio for body text
- Links distinguishable by more than color alone (underline on hover)
- Semantic HTML: `<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`, `<article>`

---

## Anti-Patterns

| Don't                                    | Do Instead                                      |
|------------------------------------------|-------------------------------------------------|
| Hardcode colors (`#fff`, `gray-600`)     | Use CSS variable tokens                         |
| Heavy borders for grouping               | Proximity + subtle background tints             |
| Animate everything                       | 1-2 decorative moments per page                 |
| Same visual weight for all elements      | One loud thing per section                      |
| `outline: none` without focus-visible    | Always provide keyboard focus indicator         |
| Flat single-layer shadows                | Dual-layer shadows for realistic depth          |
| Excessive color                          | Gray-first; color for meaning and accent only   |
