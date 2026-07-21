# MVP Plan: Messier Catalog — Greenberg Companion App

## Description
Interactive web demo of the Messier deep-sky object catalog with browsable grid, search/filter, object detail view with Messier's quotes, and local observed/imaged progress tracking.

## Tech Stack
- **frontend**: React + Vite + Tailwind CSS
- **backend**: Node.js + Express
- **database**: SQLite (better-sqlite3)
- **testing**: Playwright

## Features
1. Catalog grid — scrollable 110-object grid showing thumbnail placeholder, Messier ID, common name, and object-type chip with live search and multi-select type filter
2. Object detail panel — slide-in panel with zoomable hero image, data row (type · constellation · distance), full description, and Messier's historical quote (hidden when empty)
3. Observed / Imaged toggles — per-object boolean toggles persisted to localStorage, driving real-time progress counters (Observed X/110 · Imaged X/110) in the header
4. Milestone badges — lightweight celebration overlay at 25/50/75/110 observed or imaged completions with an astronomy icon, no backend required
5. External links — 'Wikipedia' and 'SEDS Database' buttons that open the correct URLs in a new browser tab, mimicking the mobile deep-link behaviour

## Pages
- Catalog
- ObjectDetail
- About

## API Endpoints
- GET /api/objects — list all 110 Messier objects, supports ?search= and ?type= query params
- GET /api/objects/:id — single object record by Messier ID (e.g. M13)
- GET /api/types — distinct object_type values for populating the filter chips

## Data Models
### MessierObject
Fields: messier_id, common_name, object_type, constellation, distance, description, messiers_comment, external_link_wikipedia, external_link_seds, image_filename
