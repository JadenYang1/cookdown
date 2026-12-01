import type { Category } from './rules';

export interface Product {
  id: string;
  name: string;
  emoji: string;
  category: Category;
  /** Full shelf price of one unit, in dollars. */
  price: number;
  /** Approximate weight of one unit, for "lbs of food saved". */
  lbs: number;
  /** Size label shown on the scan card. */
  size?: string;
  /** Days of shelf life the "AI" reads off the package when scanned. */
  scanShelfDays?: number;
}

const P = (p: Product) => p;

export const PRODUCTS: Record<string, Product> = Object.fromEntries(
  [
    // ── Live-scan products (barcodes in barcodes.ts) ──
    P({ id: 'milk', name: 'Organic whole milk', emoji: '🥛', category: 'dairy', price: 5.49, lbs: 4.3, size: 'Half gallon', scanShelfDays: 4 }),
    P({ id: 'yogurt', name: 'Greek yogurt', emoji: '🍦', category: 'dairy', price: 6.29, lbs: 2, size: '32 oz tub', scanShelfDays: 4 }),
    P({ id: 'tofu', name: 'Firm tofu', emoji: '🧊', category: 'dairy', price: 2.99, lbs: 0.9, size: '14 oz', scanShelfDays: 4 }),
    P({ id: 'eggs', name: 'Large eggs', emoji: '🥚', category: 'dairy', price: 5.99, lbs: 1.5, size: 'Dozen', scanShelfDays: 4 }),

    // ── Store inventory ──
    P({ id: 'chicken', name: 'Chicken thighs', emoji: '🍗', category: 'meat', price: 7.99, lbs: 1.5 }),
    P({ id: 'salmon', name: 'Salmon fillet', emoji: '🐟', category: 'meat', price: 11.99, lbs: 1 }),
    P({ id: 'beef', name: 'Ground beef', emoji: '🥩', category: 'meat', price: 6.99, lbs: 1 }),
    P({ id: 'slicedbeef', name: 'Thin-sliced beef', emoji: '🥩', category: 'meat', price: 9.49, lbs: 1 }),
    P({ id: 'naan', name: 'Garlic naan', emoji: '🫓', category: 'bakery', price: 4.49, lbs: 0.8 }),
    P({ id: 'sourdough', name: 'Sourdough loaf', emoji: '🍞', category: 'bakery', price: 6.49, lbs: 1.5 }),
    P({ id: 'spinach', name: 'Baby spinach', emoji: '🥬', category: 'produce', price: 4.29, lbs: 0.6 }),
    P({ id: 'mushrooms', name: 'Cremini mushrooms', emoji: '🍄', category: 'produce', price: 3.99, lbs: 0.5 }),
    P({ id: 'tortillas', name: 'Corn tortillas', emoji: '🌮', category: 'packaged', price: 3.49, lbs: 1 }),
    P({ id: 'kimchi', name: 'Napa kimchi', emoji: '🌶️', category: 'packaged', price: 7.99, lbs: 1 }),
    P({ id: 'cheese', name: 'Shredded cheese', emoji: '🧀', category: 'dairy', price: 4.99, lbs: 0.5 }),
    P({ id: 'rice', name: 'Jasmine rice', emoji: '🍚', category: 'packaged', price: 3.99, lbs: 2 }),
    P({ id: 'pasta', name: 'Rigatoni', emoji: '🍝', category: 'packaged', price: 2.49, lbs: 1 }),

    // ── Full-price extras used in recipes ──
    P({ id: 'garlic', name: 'Garlic', emoji: '🧄', category: 'produce', price: 0.79, lbs: 0.1 }),
    P({ id: 'onion', name: 'Yellow onion', emoji: '🧅', category: 'produce', price: 0.99, lbs: 0.5 }),
    P({ id: 'basil', name: 'Thai basil', emoji: '🌿', category: 'produce', price: 1.99, lbs: 0.1 }),
    P({ id: 'cilantro', name: 'Cilantro', emoji: '🌿', category: 'produce', price: 0.99, lbs: 0.1 }),
    P({ id: 'scallions', name: 'Scallions', emoji: '🌱', category: 'produce', price: 0.99, lbs: 0.1 }),
    P({ id: 'broccoli', name: 'Broccoli', emoji: '🥦', category: 'produce', price: 2.49, lbs: 1 }),
    P({ id: 'tomatoes', name: 'Tomatoes', emoji: '🍅', category: 'produce', price: 2.99, lbs: 1 }),
    P({ id: 'lime', name: 'Lime', emoji: '🍋', category: 'produce', price: 0.5, lbs: 0.1 }),
    P({ id: 'coconut', name: 'Coconut milk', emoji: '🥥', category: 'packaged', price: 2.49, lbs: 0.9 }),
    P({ id: 'curry', name: 'Green curry paste', emoji: '🫙', category: 'packaged', price: 3.49, lbs: 0.2 }),
    P({ id: 'salsa', name: 'Salsa verde', emoji: '🫙', category: 'packaged', price: 3.29, lbs: 1 }),
    P({ id: 'beans', name: 'Black beans', emoji: '🫘', category: 'packaged', price: 1.49, lbs: 1 }),
    P({ id: 'soy', name: 'Soy sauce', emoji: '🍶', category: 'packaged', price: 2.99, lbs: 0.5 }),
    P({ id: 'gochujang', name: 'Gochujang', emoji: '🌶️', category: 'packaged', price: 4.49, lbs: 0.5 }),
    P({ id: 'parmesan', name: 'Parmesan', emoji: '🧀', category: 'dairy', price: 5.49, lbs: 0.3 }),
    P({ id: 'paneer', name: 'Paneer', emoji: '🧀', category: 'dairy', price: 5.99, lbs: 0.8 }),
    P({ id: 'cream', name: 'Heavy cream', emoji: '🥛', category: 'dairy', price: 3.49, lbs: 1 }),
    P({ id: 'tomsauce', name: 'Tomato sauce', emoji: '🥫', category: 'packaged', price: 1.99, lbs: 1 }),
    P({ id: 'garam', name: 'Garam masala', emoji: '🫙', category: 'packaged', price: 2.99, lbs: 0.1 }),
    P({ id: 'teriyaki', name: 'Teriyaki sauce', emoji: '🍶', category: 'packaged', price: 3.29, lbs: 0.5 }),
    P({ id: 'sesame', name: 'Sesame oil', emoji: '🫙', category: 'packaged', price: 3.99, lbs: 0.3 }),
  ].map((p) => [p.id, p]),
);
