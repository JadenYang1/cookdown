# Cookdown — pitch demo

Dinner from what's on markdown. A mobile web app demo for the Cookdown startup pitch (mock data only).

- **Shopper mode:** swipe your taste, get recipes built from near-expiry markdowns, buy a full kit.
- **Store mode:** scan a delivery with the phone camera, set discount rules once, and items list themselves.
- **▶ button** (top bar): jump to Demos 1–4 with fresh data.

## Swap in the real barcodes
Edit `src/data/barcodes.ts`, or pair them on the phone: Shopper › ⚙️ Settings › Pair scan products.

## Run locally
```
npm install
npm run dev
```
Pushing to `main` deploys to GitHub Pages. The app works offline once loaded.
