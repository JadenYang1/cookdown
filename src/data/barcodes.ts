// ─────────────────────────────────────────────────────────────
//  LIVE-SCAN BARCODES — the only file to edit when the real
//  products are bought. Paste the number printed under each
//  product's barcode (UPC, usually 12 digits). Spaces are fine.
//  Leading zeros don't matter: 0 12345 67890 5 and 12345678905 match.
//
//  You can also pair products on the phone without editing code:
//  Shopper > ⚙️ Settings > Pair scan products.
// ─────────────────────────────────────────────────────────────

export const LIVE_SCAN_BARCODES: Record<'milk' | 'yogurt' | 'tofu' | 'eggs' | 'tuna', string[]> = {
  milk: ['000000000017'], // Organic whole milk   (placeholder)
  yogurt: ['000000000024'], // Greek yogurt       (placeholder)
  tofu: ['000000000031'], // Firm tofu            (placeholder)
  eggs: ['000000000048'], // Large eggs, dozen    (placeholder)
  tuna: ['883298615640'], // Light tuna with hot pepper sauce, 5.29 oz (real UPC on Jaden's can)
};
