# AuraSmile Studio | Boutique Cosmetic Dentistry Portal

A dual-view React + TypeScript + Tailwind CSS web application built for **AuraSmile Studio** (San Francisco & Beverly Hills).

## Architecture & Routing

This single-page application (SPA) features strict URL path-based separation between the public patient experience and the internal clinic operations dashboard:

- **`/` — Public Customer Portal**:
  - Interactive Before/After Porcelain Veneers macro comparison slider
  - Precision Cosmetic Treatments showcase & expanding clinical FAQ accordions
  - Candid patient lifestyle confidence gallery
  - Interactive Treatment & Monthly Financing Estimator (with 0% APR promotional calculation & insurance/membership toggles)
  - 4-step Interactive Smile Candidacy Assessment Quiz
  - Real-time New Patient Appointment Booking Calendar with comfort menu selection
- **`/receiver` — Internal Clinic Operations Hub**:
  - Live pipeline valuation, chairside dispatches, and ceramic lab queue KPIs
  - Searchable & filterable patient appointment roster with instant status updates
  - Inbound Smile Assessment lead pipeline tracker
  - Zurich Master Ceramist & Align Technology lab status monitor
  - One-click `.csv` roster export

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Deployment

```bash
npm run build
```

Includes a pre-configured `vercel.json` with SPA rewrite rules so direct navigation and page refreshes on `/receiver` resolve cleanly.
