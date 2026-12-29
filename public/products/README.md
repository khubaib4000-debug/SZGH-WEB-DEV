# `public/products/` — Product Photo Storage Convention

Store static product photos for new or updated catalog listings here using one subfolder per model slug:

```text
public/products/<model-slug>/<filename>
```

Example:
- File on disk: `public/products/t600-2s0-4b/front.jpg`
- Reference in `src/data/newListings.ts`: `/products/t600-2s0-4b/front.jpg`

Rules:
- Copy only the needed images from the read-only source folder (`H:\My Drive\Project KH-SZGH Sales Agent` / Google Drive folder ID `1mhqIWXCItewluu6dq2dnk_PjHudjM1e7`).
- Never modify or delete files inside the source folder.
- Never store Base64 `data:image/...` blobs in `newListings.ts`, `products.ts`, or Firestore.
