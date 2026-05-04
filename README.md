# SchoolMS — School Management System Landing Page

A modern, fully responsive marketing landing page for a School Management System, built with React, Vite, and Tailwind CSS. Designed to be fast, accessible, and production-ready.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Page Sections](#page-sections)
- [Reusable Components](#reusable-components)
- [Custom Hooks](#custom-hooks)
- [Static Data](#static-data)
- [Styling System](#styling-system)
- [Animations](#animations)
- [Accessibility](#accessibility)
- [Testing](#testing)
- [Customization Guide](#customization-guide)

---

## Overview

SchoolMS is a single-page React application (SPA) serving as the public-facing marketing surface for a school management platform. It targets school administrators, educators, and decision-makers.

The page is structured as a vertical sequence of 13 independent sections, each implemented as a self-contained React component. Three reusable primitives (`Button`, `Card`, `Section`) provide a consistent visual language throughout.

**Design direction:** soft blue/indigo gradients, rounded UI, calm and professional feel, subtle entrance animations, fully mobile-first responsive layout.

---

## Tech Stack

| Layer            | Technology                     | Version        |
| ---------------- | ------------------------------ | -------------- |
| UI Framework     | React                          | 18.3.1         |
| Build Tool       | Vite                           | 5.4.0          |
| Styling          | Tailwind CSS                   | 3.4.7          |
| Language         | JavaScript (JSX)               | ES2022+        |
| Testing          | Vitest + React Testing Library | 2.0.5 / 16.0.0 |
| Test Environment | jsdom                          | 24.1.1         |
| Font             | Montserrat (Google Fonts)      | —              |
| Package Manager  | npm                            | —              |

No TypeScript, no Redux, no external animation libraries. All animations use native CSS transitions and the Intersection Observer API.

---

## Project Structure

```
school-mng-sys/
├── public/
├── src/
│   ├── assets/
│   │   └── hero-illustration.svg       # Hero section SVG illustration
│   │
│   ├── components/                     # Reusable UI primitives
│   │   ├── Button.jsx                  # Primary / secondary / ghost button
│   │   ├── Card.jsx                    # Content card with optional hover lift
│   │   ├── Section.jsx                 # Page section wrapper (max-width + padding)
│   │   └── index.js
│   │
│   ├── data/                           # Static content — edit here to change copy
│   │   ├── features.jsx                # 4 feature card objects
│   │   ├── benefits.js                 # 4–8 benefit bullet items
│   │   ├── faq.js                      # 5–10 FAQ question/answer pairs
│   │   └── index.js
│   │
│   ├── hooks/
│   │   ├── useReducedMotion.js         # Reads prefers-reduced-motion media query
│   │   └── index.js
│   │
│   ├── sections/                       # One file per page section
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── TrustedBy.jsx               # Infinite marquee of partner logos
│   │   ├── WhyUs.jsx                   # 4 unique-value cards
│   │   ├── Features.jsx                # 4 feature cards from data/features.jsx
│   │   ├── DetailedFeatures.jsx        # 4 detailed feature blocks with bullet lists
│   │   ├── Benefits.jsx                # Check-icon benefit list
│   │   ├── HowItWorks.jsx              # 3-step process + community blocks
│   │   ├── FAQ.jsx                     # Accordion FAQ
│   │   ├── Testimonials.jsx            # 3 customer quote cards
│   │   ├── GetStarted.jsx              # Dual CTA — free trial + book demo
│   │   ├── CTASection.jsx              # Final centered CTA
│   │   ├── Footer.jsx                  # 4-column link footer
│   │   └── index.js
│   │
│   ├── test/
│   │   └── setup.js                    # Vitest + Testing Library setup
│   │
│   ├── App.jsx                         # Root — assembles all sections in order
│   ├── main.jsx                        # Vite entry point
│   └── index.css                       # Tailwind directives + global base styles
│
├── index.html                          # HTML shell — Google Fonts link lives here
├── vite.config.js
├── vitest.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm 9 or higher

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd school-mng-sys

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview   # preview the production build locally
```

---

## Available Scripts

| Script               | Description                               |
| -------------------- | ----------------------------------------- |
| `npm run dev`        | Start Vite dev server with HMR            |
| `npm run build`      | Build for production (outputs to `dist/`) |
| `npm run preview`    | Serve the production build locally        |
| `npm run test`       | Run all tests once (CI mode)              |
| `npm run test:watch` | Run tests in watch mode                   |
| `npm run test:ui`    | Open Vitest browser UI                    |

---

## Page Sections

Sections are rendered in `App.jsx` in this order:

| Order | Component          | File                            | Description                                         |
| ----- | ------------------ | ------------------------------- | --------------------------------------------------- |
| 1     | `Navbar`           | `sections/Navbar.jsx`           | Sticky nav with scroll shadow, mobile drawer        |
| 2     | `Hero`             | `sections/Hero.jsx`             | Headline, CTA, SVG illustration, entrance animation |
| 3     | `TrustedBy`        | `sections/TrustedBy.jsx`        | Infinite horizontal logo marquee                    |
| 4     | `WhyUs`            | `sections/WhyUs.jsx`            | 4 unique-value proposition cards                    |
| 5     | `Features`         | `sections/Features.jsx`         | 4 feature cards from static data                    |
| 6     | `Benefits`         | `sections/Benefits.jsx`         | Check-icon benefit list                             |
| 7     | `DetailedFeatures` | `sections/DetailedFeatures.jsx` | 4 detailed blocks with feature bullet lists         |
| 8     | `HowItWorks`       | `sections/HowItWorks.jsx`       | 3-step process + community engagement blocks        |
| 9     | `FAQ`              | `sections/FAQ.jsx`              | Accordion with smooth height animation              |
| 10    | `Testimonials`     | `sections/Testimonials.jsx`     | 3 customer quote cards + trust stat                 |
| 11    | `GetStarted`       | `sections/GetStarted.jsx`       | Side-by-side free trial + book demo CTAs            |
| 12    | `CTASection`       | `sections/CTASection.jsx`       | Final centered call-to-action                       |
| 13    | `Footer`           | `sections/Footer.jsx`           | 4-column link footer with copyright                 |

---

## Reusable Components

### `Button`

```jsx
<Button variant="primary" | "secondary" | "ghost" size="sm" | "md" | "lg" onClick={fn}>
  Label
</Button>
```

| Prop        | Type     | Default     | Description                   |
| ----------- | -------- | ----------- | ----------------------------- |
| `variant`   | string   | `"primary"` | Visual style                  |
| `size`      | string   | `"md"`      | Padding and font size         |
| `onClick`   | function | —           | Click handler                 |
| `className` | string   | `""`        | Additional Tailwind overrides |

### `Card`

```jsx
<Card hover={true} className="bg-blue-50">
  content
</Card>
```

| Prop        | Type    | Default | Description                              |
| ----------- | ------- | ------- | ---------------------------------------- |
| `hover`     | boolean | `false` | Enables `translateY(-4px)` lift on hover |
| `className` | string  | `""`    | Additional Tailwind overrides            |

Default classes: `rounded-2xl shadow-sm bg-white p-6`

### `Section`

```jsx
<Section id="features" className="bg-blue-50">
  content
</Section>
```

| Prop        | Type   | Default | Description                                             |
| ----------- | ------ | ------- | ------------------------------------------------------- |
| `id`        | string | —       | Anchor link target                                      |
| `className` | string | `""`    | Applied to outer `<section>` for full-width backgrounds |

Inner div always gets: `w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20`

---

## Custom Hooks

### `useReducedMotion`

```js
import { useReducedMotion } from "./hooks/useReducedMotion";
const reduced = useReducedMotion(); // boolean
```

Reads `window.matchMedia("(prefers-reduced-motion: reduce)")` and listens for changes reactively. Used by `Hero` and `TrustedBy` to disable or skip animations when the user has requested reduced motion in their OS settings.

---

## Static Data

All page content that is likely to change lives in `src/data/` as plain JS arrays — no CMS, no API calls.

| File           | Shape                                      | Used by        |
| -------------- | ------------------------------------------ | -------------- |
| `features.jsx` | `{ id, icon, title, description, link }[]` | `Features.jsx` |
| `benefits.js`  | `{ id, text }[]`                           | `Benefits.jsx` |
| `faq.js`       | `{ id, question, answer }[]`               | `FAQ.jsx`      |

To update content, edit the relevant data file. The consuming component re-renders automatically.

---

## Styling System

### Tailwind Configuration

- **Font:** Montserrat (Google Fonts, weights 400–700), falling back to `system-ui`
- **Primary colors:** `blue-600` / `indigo-600` for interactive elements and headings
- **Body text:** `gray-600` / `gray-500`
- **Backgrounds:** `gray-50` (page), `white` (cards), `blue-50` (tinted sections)

### Global Base Layer (`src/index.css`)

```css
@layer base {
  html {
    scroll-behavior: smooth;
    font-size: 16px;
    font-family: "Montserrat", system-ui, sans-serif;
  }
  body {
    @apply text-gray-600 bg-gray-50;
    line-height: 1.6;
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
}
```

### Responsive Breakpoints

| Prefix   | Min-width | Usage                  |
| -------- | --------- | ---------------------- |
| _(none)_ | 0px       | Mobile base styles     |
| `sm:`    | 640px     | Small adjustments      |
| `md:`    | 768px     | Tablet layout changes  |
| `lg:`    | 1024px    | Desktop layout changes |

No custom media query CSS — all responsive behavior uses Tailwind prefixes exclusively.

---

## Animations

### Entrance Animation (Hero)

Uses the **Intersection Observer API** to detect when the hero content enters the viewport, then toggles CSS classes:

```
opacity-0 translate-y-4  →  opacity-100 translate-y-0
transition duration-500 ease-in-out
```

The illustration has a 150ms delay for a layered stagger effect.

### Infinite Marquee (TrustedBy)

The logo list is duplicated (`[...LOGOS, ...LOGOS]`) so the rendered track is twice the visible width. A CSS keyframe slides it from `translateX(0)` to `translateX(-50%)` — exactly one copy's width — then loops seamlessly:

```css
@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}
/* Applied as: animation: marquee 32s linear infinite */
```

Edge fade is achieved with a single CSS `mask-image` gradient on the wrapper — no overlay divs.

### FAQ Accordion

Animates via `max-height` CSS transition (`max-h-0` → `max-h-96`) because `height: auto` cannot be transitioned directly in CSS.

### Navbar Shadow

A `scroll` event listener sets a `scrolled` boolean when `window.scrollY > 10`. The `shadow-md` class is conditionally applied with `transition-shadow duration-200`.

---

## Accessibility

- All interactive elements meet the **44×44px minimum touch target** size (WCAG 2.5.5)
- Text contrast ratio **≥ 4.5:1** for all body text (WCAG AA)
- Hamburger button has `aria-label` and `aria-expanded`
- FAQ toggle buttons reflect state via `aria-expanded`
- All decorative SVGs have `aria-hidden="true"`
- Full keyboard navigation with visible **focus rings** (`focus:ring-2 focus:ring-blue-400`)
- All animations respect `prefers-reduced-motion` — disabled globally via CSS and per-component via `useReducedMotion`

---

## Testing

Tests use **Vitest** with **React Testing Library** in a jsdom environment.

```bash
npm run test          # single run
npm run test:watch    # watch mode
npm run test:ui       # browser UI
```

Test files live in `src/test/`. The setup file (`src/test/setup.js`) imports `@testing-library/jest-dom` for extended matchers.

---

## Customization Guide

### Change navbar links

Edit the `NAV_LINKS` array at the top of `src/sections/Navbar.jsx`.

### Change hero headline or CTA text

Edit the JSX directly in `src/sections/Hero.jsx`.

### Add / remove feature cards

Edit `src/data/features.jsx` — the `Features` section renders whatever is in the array.

### Change FAQ content

Edit `src/data/faq.js` — add, remove, or update `{ id, question, answer }` objects.

### Change testimonials

Edit the `TESTIMONIALS` array at the top of `src/sections/Testimonials.jsx`.

### Change footer links

Edit the `LINK_COLUMNS` array at the top of `src/sections/Footer.jsx`.

### Change marquee speed

In `src/sections/TrustedBy.jsx`, find `animation: "marquee 32s linear infinite"` and adjust the duration — lower = faster, higher = slower.

### Change the global font

Three places:

1. `index.html` — update the Google Fonts `<link>` URL
2. `tailwind.config.js` — update `theme.extend.fontFamily.sans`
3. `src/index.css` — update `font-family` in the `@layer base` block

### Change the primary color

The theme uses Tailwind's `blue-600` / `indigo-600`. To switch, update `tailwind.config.js` with a custom color and do a find-and-replace of `blue-600` across `src/`.

---

## License

Private — all rights reserved.
