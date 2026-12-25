# ATELIER ESTATES

A premium, editorial real estate website built as part of a freelance web development portfolio. ATELIER ESTATES presents a fictional luxury property brokerage with a refined, magazine-style design direction: warm ivory surfaces, deep charcoal typography, and muted bronze accents, paired with elegant serif headlines and architectural photography.

Live website: [https://atelier-estates-sigma.vercel.app/](https://atelier-estates-sigma.vercel.app/)

## Project Preview

> **Screenshot placeholders** — The project currently has no screenshot assets. Add the following files to `public/screenshots/` and insert them in this section to create the preview gallery. Do not commit until the images exist.

| Desktop view | Mobile view |
| --- | --- |
| `public/screenshots/desktop.png` | `public/screenshots/mobile.png` |
| `public/screenshots/properties.png` | `public/screenshots/contact.png` |

Suggested images:
1. `desktop.png` — Full desktop homepage (hero with search panel).
2. `mobile.png` — Full mobile homepage (hero).
3. `properties.png` — Property listing grid with filters visible.
4. `contact.png` — Contact section showing the form and validation state.

Example Markdown to add once the files exist:

```md
![ATELIER ESTATES desktop homepage](./public/screenshots/desktop.png)
```

## Overview

ATELIER ESTATES is a single-page React application that models a premium property brokerage. It is intentionally fictional: every listing, address, price, and agent detail is illustrative content created to demonstrate design and front-end implementation skills.

The design direction draws from premium architecture and property magazines. Instead of generic card-heavy layouts, the site relies on generous whitespace, restrained color, strong typographic hierarchy, and full-bleed imagery to create an editorial, upscale feel. Interactive behavior is kept purposeful: a responsive navigation, a working property search and filter system, a price-sorted listing grid, a highlighted property showcase, service highlights, and a validated contact form.

This project demonstrates:
- Component-based React structure with reusable UI primitives.
- Tailwind CSS v4 theming with custom brand tokens and responsive utility classes.
- Accessible form handling with client-side validation and a success state.
- Search/filter/sort logic driven by URL query parameters and in-memory state.
- Production-ready build via Vite and TypeScript type checking.

## Features

- **Responsive navigation** — Fixed sticky header with a desktop link menu and a collapsible mobile menu. The header compacts on scroll.
- **Hero section** — Full-width architectural background with cinematic gradient overlays for text contrast, headline, supporting copy, primary/secondary CTAs, and a property search card.
- **Property listings** — Six fictional listings rendered as rich cards with images, type, price (INR), bedroom/bathroom/area details, and hover interactions.
- **Property search and filtering** — Combined location, property type, and maximum price filters applied to the listing grid. Active filter chips can be removed individually, and all filters can be reset.
- **Price sorting** — Sort listings by low-to-high or high-to-low price (with a default order).
- **URL query synchronization** — Filters and search selections are reflected in the URL query string, and the Hero search updates the listing view without a full page reload.
- **Featured property showcase** — An editorial section highlighting a single property with a large image, description, specifications, highlights, and CTAs.
- **Services and agency information** — A dark-toned section listing four service areas (Property Acquisition, Property Advisory, Selling & Representation, and Investment Consultation) plus an approach section.
- **Contact form with validation** — Required fields with validation for name, email format, phone number, and message length. On valid submission, the form shows a simulated success state and a clear disclaimer that no real enquiry is sent.
- **Accessibility considerations** — Semantic landmarks and headings, labeled form controls, `aria-invalid`/`aria-describedby` on validation errors, `aria-expanded`/`aria-controls` on the mobile menu, and focus-visible styles.
- **Image fallbacks** — Images degrade gracefully to a fallback image on load failure.
- **Disclaimer and footer** — Persistent fictional-content and no-real-services disclaimers, navigation, service links, and contact placeholders.

## Tech Stack

- **React** (^19.3.1) with React DOM
- **Vite** (^8.4.5) as the build tool and dev server
- **JavaScript** (project uses JSX/JSX-style components; `main.tsx` is the entry point)
- **Tailwind CSS** (^4.3.5) with the `@tailwindcss/vite` plugin (^4.3.5)
- **Lucide React** (^1.96.0) for icons
- **TypeScript** (^7.1.2) for type checking via `tsc -b`
- **Oxlint** (^1.98.0) for linting
- **Autoprefixer** (^10.7.1) and **PostCSS** (^8.5.35) as part of the Tailwind/Vite CSS pipeline

> Note: The project is configured with the Vite React plugin and Tailwind's Vite plugin. Tailwind v4 does not use a `tailwind.config.js`; design tokens and component/utilities are defined in `src/index.css`.

## Getting Started

### Prerequisites

- Node.js (LTS recommended; the project uses modern Vite/React toolchains)
- npm (bundled with Node.js)

### Installation

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

The dev server starts at `http://localhost:5173/` by default.

### Create a production build

```bash
npm run build
```

This runs TypeScript build (`tsc -b`) and then outputs a production bundle to `dist/`.

### Preview the production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
atelier-estates/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── screenshots/          # (create this if adding preview images)
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── Contact.tsx
│   │   ├── FeaturedProperties.tsx
│   │   ├── FeaturedShowcase.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Image.tsx
│   │   ├── Link.tsx
│   │   ├── Logo.tsx
│   │   ├── Navigation.tsx
│   │   ├── OurApproach.tsx
│   │   ├── PropertyCard.tsx
│   │   └── Services.tsx
│   ├── data/
│   │   └── properties.ts
│   ├── utils/
│   │   └── formatters.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

### Important directories and files

- `src/App.tsx` — Composes the page sections (navigation, hero, properties, showcase, approach, services, contact, footer) and handles smooth-scroll hash navigation.
- `src/main.tsx` — Application entry point; renders `<App />` into `#root` and imports global styles.
- `src/index.css` — Global styles: Tailwind import, `@theme` brand tokens (colors, fonts, shadows, radii), base element styles, and reusable component/utility classes.
- `src/components/` — Feature components. `Hero.tsx` holds the search form and image/overlay logic; `FeaturedProperties.tsx` holds filtering/sorting and URL query sync; `PropertyCard.tsx` renders individual listings; `FeaturedShowcase.tsx` renders the highlighted property; `Contact.tsx` holds the form and validation; `Navigation.tsx` and `Footer.tsx` handle navigation/footer content.
- `src/data/properties.ts` — Central source of truth for the six fictional properties, locations, and property types.
- `src/utils/formatters.ts` — Formatting helpers for Indian Rupee prices and area values.
- `public/` — Static assets served as-is (favicon, icons, and optional screenshots).

## Design Approach

- **Palette** — Warm ivory (`#F5F2EB`) as the primary surface, white for cards and inputs, deep charcoal (`#252621`) for text and dark sections, muted olive (`#777B63`) for secondary accents, and soft bronze (`#A58B69`) for highlights and small details.
- **Typography** — Elegant serif headlines (Playfair Display) create editorial authority, paired with a modern sans-serif (Inter) for body copy, navigation, and form labels. Headlines use tight leading and letter-spacing for a luxury feel; supporting text stays highly readable.
- **Imagery** — Full-width and large-format architectural photography with controlled overlays. The hero uses layered gradients so the photo remains visible while text stays legible.
- **Layout** — Spacious, asymmetric-friendly grids with restrained borders and minimal rounding. Cards are clean and typographic rather than heavily decorated. Responsive layouts adapt from single-column mobile layouts to multi-column desktop grids.
- **Interactivity** — Subtle transitions (hovers, image zoom, mobile menu, form states) reinforce polish without flashy animation.

## Disclaimer

ATELIER ESTATES is a **fictional portfolio demonstration**. All property listings, prices, addresses, agent details, and business information are illustrative and were created for this project. No actual real estate services, client relationships, or agency credentials are represented.

The contact form is a front-end demonstration: it performs client-side validation and shows a simulated success state. It **does not send enquiries to a backend or email address** unless a backend integration is added separately.

## License

No license has been specified for this project. If you intend to publish or redistribute it, add a license file and update this section accordingly.