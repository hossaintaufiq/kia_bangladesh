# Kia Bangladesh — Official Website Revamp

A modern, high-craft web experience built for **Kia Bangladesh** (**Meghna Automobiles Ltd.**, sole authorized distributor of Kia Corporation in Bangladesh since 1996), combining Kia Worldwide's editorial design language (**Opposites United** & **Kia WSG**), interactive 360° vehicle showcases, and comprehensive trim-by-trim specifications.

## Highlights

- **Interactive 360° Viewer & Full Specifications Configurator**
  - Integrated across every vehicle page (`/vehicles/[slug]`) with trim selector tabs, a full-screen **Compare Trims** matrix (*Differences only* toggle), **Exterior / Interior** view switcher, interactive colour & interior swatches, key dimensions strip (*Overall Length*, *Overall Width*, *Overall Height*), and all 9 expandable specification accordions (*Highlights*, *Color*, *Dimensions*, *Powertrain*, *Exterior*, *Interior*, *Safety*, *Convenience*, *Infotainment & Technology*).
- **8-Model Kia Bangladesh Lineup**
  - **SUV:** Seltos (locally assembled in Bangladesh), Sonet, Sportage, Sorento
  - **MPV:** Carens, Carens Clavis
  - **Sedan:** Cerato
  - **PBV (All-Electric):** PV5
  - Categorized **Vehicles** mega-menu, filterable All Vehicles directory (`/vehicles`), and side-by-side 3-model comparison.
- **Immersive Homepage**
  - Three.js WebGL Hero slideshow with custom video on Slide 1 (`hero-slide-1.mp4`) and noise-driven liquid wipe transitions.
  - Expanding **Choose how you move** car model slider showcasing all 8 individual Kia vehicles with direct navigation to each car's page.
- **Complete Animated Kia Bangladesh Pages**
  - **`/brand`** — Mirrors Kia Worldwide's editorial brand hub (*Our Brand* staggered grid, *Our Movement* horizontal portrait carousel, *Brand Stories* bento grid, interactive story reader).
  - **`/service`** — *Kia Promise to Care* (C·A·R·E), *My Convenience* maintenance packages, official **3 Years / 100,000 km** Kia Bangladesh warranty, Kia Genuine Parts, and online Tejgaon service booking.
  - **`/showroom`** — Flagship showroom & workshop details (`222, Tejgaon-Gulshan Link Road, Tejgaon, Dhaka-1208`), Google Maps directions, Corporate & Fleet desk, lineup showcase, and Contact Us form.
  - **`/discover-kia`** — Interactive **1944–2026** heritage timeline, *Opposites United* 5-pillar design explorer, *Plan S* innovation showcase, and *FIFA World Cup 2026™* partnership.
  - **`/test-drive`**, **`/newsroom`**, **`/design`**, and **`/innovation`**.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, Cache Components)
- **UI & Motion:** React 19, TypeScript, Tailwind CSS v4, Framer Motion, Three.js
- **Design Tokens:** Kia Signature typography (`Light`, `Regular`, `Bold`), Midnight (`#05141f`), Stone (`#eef0f1`), and Kia Live Red (`#ea0029`) accent system

## Getting Started

```bash
cd Frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification Commands

```bash
cd Frontend
npm run lint
npx tsc --noEmit
npm run build
node --experimental-strip-types scripts/check-assets.mjs
```
