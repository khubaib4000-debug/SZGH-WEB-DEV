import type { ProductItem } from './products';

/**
 * Low-token staging file for new catalog listings (VFDs, spindle sets, accessories,
 * new controllers, motors, machines, or robots).
 *
 * Workflow:
 * 1. Read pricing/specs from the read-only source folder:
 *    - Local Windows: "H:\My Drive\Project KH-SZGH Sales Agent"
 *    - Remote Google Drive ID: 1mhqIWXCItewluu6dq2dnk_PjHudjM1e7
 * 2. Copy only the needed product images into `public/products/<model-slug>/`.
 * 3. Reference images as `/products/<model-slug>/<filename>` (never Base64).
 * 4. Append new `ProductItem` entries here — automatically spread into `PRODUCTS_DATABASE`.
 */
export const NEW_CATALOG_LISTINGS: ProductItem[] = [];
