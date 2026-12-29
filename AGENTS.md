# AGENTS.md — SZGH-WEB-DEV Ground Rules & Architecture

This file defines mandatory rules and workspace conventions for all AI coding sessions working in `khubaib4000-debug/SZGH-WEB-DEV` (`szghpakistan.com`).

## 1. Mandatory Rules

1. **Never push directly to `main` without explicit user approval.**
   - `auto-deploy.sh` runs via cron every 2 minutes on the production server, pulls `origin/main`, rebuilds the Docker image, and immediately redeploys `szghpakistan.com`.
   - Always ask for explicit approval before pushing to `main` (or work on a feature branch / wait for user confirmation).
2. **Preserve `firebaseConfig.firestoreDatabaseId` in `src/lib/firebase.ts`.**
   - Firestore targets a named database (`firestoreDatabaseId` in `firebase-applet-config.json`). Never remove or replace this argument in `initializeFirestore(...)` or `getFirestore(...)`.
3. **Keep Firestore reads and writes minimal.**
   - Always use the IndexedDB + memory cache (`readIdbCache` / `writeIdbCache`, 15-minute TTL) and `dedupeFirestoreRead` in `src/lib/firebase.ts`.
   - Use `catalog_index/active_manifest` and `catalog_index/stock_summary` (`readStockSummaryCached`, `writeStockSummaryToCloud`, `upsertStockSummaryEntries`) instead of eager full-catalog fetches or per-product `onSnapshot` listeners.
   - Never store Base64 image blobs in Firestore; rely on static local image assets in `src/data/` and `filterNonBase64Images`.
   - Respect `firestore.rules` (default-deny, `allow list: if false` on all collections, strict field allowlists and size limits).
4. **Always run lint and build after changes.**
   - Install dependencies with: `npm install --legacy-peer-deps`
   - Verify every change with:
     ```bash
     npm run lint
     npm run build
     ```

## 2. Fast, Low-Token Product & Photo Workflow

- **Default Read-Only Source Folder:**
  - Local Windows path: `H:\My Drive\Project KH-SZGH Sales Agent`
  - Remote Google Drive folder ID (via `gdrive` CLI): `1mhqIWXCItewluu6dq2dnk_PjHudjM1e7`
  - Use this folder as the default source for Excel price lists, product sheets, and raw product photos.
  - **STRICT RULE: Never modify, move, rename, or delete any file inside `H:\My Drive\Project KH-SZGH Sales Agent`. Treat it as strictly read-only.**
- **Adding New Product Listings (`src/data/newListings.ts`):**
  - Append new `ProductItem` entries to `NEW_CATALOG_LISTINGS` in `src/data/newListings.ts` (automatically spread into `PRODUCTS_DATABASE` in `src/data/products.ts`).
  - Do **not** edit the full 5,000+ line `src/data/products.ts` for new product additions unless modifying core catalog helpers or existing legacy items.
- **Product Photo Storage (`public/products/<model-slug>/`):**
  - Copy only the needed product images from `H:\My Drive\Project KH-SZGH Sales Agent` into `public/products/<model-slug>/<filename>`.
  - Reference them in code as `/products/<model-slug>/<filename>` (never Base64 `data:image/...` strings).

## 3. Key Architecture Map

- **`src/App.tsx`** — Main React 19 SPA shell (theme, cart with I/O board & panel options, Google Auth, lazy per-product inventory fetching, Stock Admin summary loading, modals/drawers).
- **`src/data/products.ts`** — Static product catalog (`PRODUCTS_DATABASE`, `HERO_CATEGORIES`, `OFFICIAL_SUBCATEGORY_GROUPS`, `VIDEOS_DATABASE`, `SERVICES_DATABASE`), panel pricing helpers, model/axis merging, and robot RMB-to-PKR + freight pricing. Backed by `src/data/rateList2026.ts`, `src/data/newListings.ts`, and `src/data/szgh*Images.ts`.
- **`src/data/newListings.ts`** — Low-token staging array (`NEW_CATALOG_LISTINGS`) spread into `PRODUCTS_DATABASE` for new catalog additions.
- **`public/products/`** — Static product images organized by `<model-slug>/` and served at `/products/<model-slug>/<filename>`.
- **`src/components/AdminStockModal.tsx`** — Verified-admin modal (`manage`, `create`, `excel`, `orders`, `invoice`, `summary` tabs) for stock/price updates, `.xlsx` stock-list import/export, commercial invoicing (`InvoiceAndSummaryWorkspace.tsx`), and `catalog_index/stock_summary` sync.
- **`src/lib/firebase.ts`** — Firebase App/Auth/Firestore initialization (`persistentLocalCache` + `persistentMultipleTabManager`), custom IndexedDB cache (`sdgh_firestore_cache_v1`), `stock_summary` chunked encoding/decoding, and quota-exceeded circuit breaker.
- **`firestore.rules`** — Security rules across `/inventory`, `/catalog_index`, `/orders`, `/order_index`, `/admins`, `/service_bookings`, and `/booking_index`.
- **`server.ts`** — Express server hosting Vite middleware (dev) or `dist/` (prod), Baileys WhatsApp auto-sender + UltraMsg fallback (`/api/whatsapp/*`), booking media JPEG endpoints (`/api/booking-collage/:file`, `/api/booking-photo/:bookingId/:index`), and OpenGraph meta injection (`?booking=...`).
- **`auto-deploy.sh`** — Production cron auto-deployer tracking `origin/main`.
