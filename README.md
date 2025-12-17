# DEX Dashboard

A modern cryptocurrency tracking dashboard built with React. Track real-time crypto prices, compare currencies, and manage your watchlist.

A modern, responsive cryptocurrency tracking dashboard built with React and TypeScript. The app aggregates price and historical data, renders interactive charts, and provides UX features such as a watchlist, theme toggling, and polished UI (glassmorphism).

## Table of contents

- Project overview
- Key features
- Architecture & folder structure
- Technologies and responsibilities
- Getting started (Windows)
- Environment & API configuration
- Development workflows
- Build & deployment
- Testing & linting
- Troubleshooting & notes
- Extending the app
- License & acknowledgements

---

## Project overview

DEX Dashboard is a single‑page application (SPA) for monitoring and comparing cryptocurrencies. It fetches coin lists and historical price data, displays interactive charts, supports a persistent watchlist, and provides light/dark themes with smooth UI transitions.

Primary goals:
- Clear, responsive visualization of crypto data
- Fast client‑side experience with minimal backend requirements
- Reusable API helpers and presentation components

---

## Key features

- Real-time cryptocurrency price tracking (top coins)
- Per-coin detail pages with historical charts
- Multi-coin comparison view
- Interactive, responsive charts and tooltips
- Watchlist management (local persistence)
- Dark/light theme support and polished UI
- Static-build friendly (Netlify, Vercel, S3)

---

## Architecture & folder structure

Important files and folders:

- src/
  - index.tsx — React entry, providers, global CSS
  - App.tsx — routes and top-level layout
  - components/ — page and UI components (LandingPage, Dashboard, CoinPage, ComparePage, Common)
  - assets/ — images and static media
  - styles/ or index.css — Tailwind + custom styles
- functions/
  - get100Coins.ts — fetches coin list
  - getCoinData.ts — fetches coin detail and history
  - convertNumber.ts — number formatting helper
  - getDate.ts — date utilities
- public/ — index.html template
- build/ — production output
- package.json — scripts and dependencies
- tsconfig.json — TypeScript config
- tailwind.config.js / postcss.config.js — Tailwind setup
- netlify.toml — Netlify deploy settings (optional)

Responsibilities:
- UI: React + TypeScript + MUI + Tailwind
- Charts: Chart.js for visualizations
- Animations: Framer Motion
- Networking: Axios or fetch inside functions/
- Styling: Tailwind utility classes + custom CSS

---

## Technologies used

- React + TypeScript
- Material-UI (MUI)
- Tailwind CSS + PostCSS
- Chart.js
- Framer Motion
- Axios (or fetch)
- Netlify (deployment target example)

---

## Getting started (Windows)

Prerequisites:
- Node.js v14+ (recommended LTS)
- npm or yarn

Commands (run in d:\project\dex-trade):

Install dependencies:
```bash
npm install
```

Start dev server:
```bash
npm start
```

Build production bundle:
```bash
npm run build
```

Serve build locally (optional):
```bash
npx serve build
```

Open http://localhost:3000 in a browser.

---

