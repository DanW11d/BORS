# CMS Preparation

This folder contains a framework-agnostic CMS structure prepared for Sanity integration.

## Included

- `content-models.ts`:
  - Types for products, lookbook frames, home page, settings, subscribers, and contact leads.
- `schema-types.ts`:
  - Lightweight schema definition contracts.
- `schemas/*.schema.ts`:
  - Document schema blueprints aligned with project requirements.
- `schemas/index.ts`:
  - Single export list for schema registration.
- `sanity/*`:
  - Real Sanity client setup, GROQ queries, locale mapper, and repository with fallback logic.
- `app/api/cms/*`:
  - Runtime endpoints used by UI pages (`home`, `products`, `lookbook`, `product/[slug]`).

## Why this structure

- Keeps UI implementation decoupled from CMS SDK details.
- Lets us wire Sanity later with minimal refactor.
- Mirrors required admin capabilities from the specification:
  - Product CRUD
  - Lookbook media management
  - Trilingual text editing
  - Contact leads
  - Newsletter subscribers

## Environment

Use `.env.example` as a template and create `.env.local`:

- `SANITY_PROJECT_ID`
- `SANITY_DATASET`
- `SANITY_API_VERSION`
- `SANITY_API_READ_TOKEN` (optional)

When Sanity env vars are missing, the app automatically uses local fallback content.
