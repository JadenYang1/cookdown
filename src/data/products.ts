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

/** Typical days a product keeps at home, used for fridge reminders. */
export const SHELF_DAYS: Record<string, number> = { meat: 2, dairy: 7, bakery: 3, produce: 5, packaged: 120 };

export const PRODUCTS: Record<string, Product> = Object.fromEntries(
  [
    // ── Live-scan products (barcodes in barcodes.ts) ──
    P({ id: 'milk', name: 'Organic whole milk', emoji: '🥛', category: 'dairy', price: 5.49, lbs: 4.3, size: 'Half gallon', scanShelfDays: 4 }),
    P({ id: 'yogurt', name: 'Greek yogurt', emoji: '🍦', category: 'dairy', price: 6.29, lbs: 2, size: '32 oz tub', scanShelfDays: 4 }),
    P({ id: 'tofu', name: 'Firm tofu', emoji: '🧊', category: 'dairy', price: 2.99, lbs: 0.9, size: '14 oz', scanShelfDays: 4 }),
    P({ id: 'tuna', name: 'Light tuna, hot pepper sauce', emoji: '🥫', category: 'packaged', price: 2.99, lbs: 0.33, size: '5.29 oz can', scanShelfDays: 8 }),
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

    // ── Added for the bigger recipe library ──
    P({ id: 'shrimp', name: 'Shrimp', emoji: '🦐', category: 'meat', price: 9.99, lbs: 1 }),
    P({ id: 'pork', name: 'Ground pork', emoji: '🥩', category: 'meat', price: 5.49, lbs: 1 }),
    P({ id: 'bacon', name: 'Bacon', emoji: '🥓', category: 'meat', price: 6.99, lbs: 0.75 }),
    P({ id: 'chickenbreast', name: 'Chicken breast', emoji: '🍗', category: 'meat', price: 8.49, lbs: 1.25 }),
    P({ id: 'turkey', name: 'Ground turkey', emoji: '🦃', category: 'meat', price: 6.49, lbs: 1 }),
    P({ id: 'sausage', name: 'Chicken sausage', emoji: '🌭', category: 'meat', price: 6.99, lbs: 0.75 }),
    P({ id: 'whitefish', name: 'White fish fillet', emoji: '🐟', category: 'meat', price: 8.99, lbs: 1 }),
    P({ id: 'butter', name: 'Butter', emoji: '🧈', category: 'dairy', price: 4.99, lbs: 1 }),
    P({ id: 'mozzarella', name: 'Fresh mozzarella', emoji: '🧀', category: 'dairy', price: 4.49, lbs: 0.5 }),
    P({ id: 'feta', name: 'Feta', emoji: '🧀', category: 'dairy', price: 4.99, lbs: 0.4 }),
    P({ id: 'pita', name: 'Pita bread', emoji: '🫓', category: 'bakery', price: 3.49, lbs: 0.8 }),
    P({ id: 'baguette', name: 'Baguette', emoji: '🥖', category: 'bakery', price: 3.99, lbs: 0.7 }),
    P({ id: 'buns', name: 'Brioche buns', emoji: '🍔', category: 'bakery', price: 4.49, lbs: 0.8 }),
    P({ id: 'flourtortillas', name: 'Flour tortillas', emoji: '🌯', category: 'bakery', price: 3.99, lbs: 1 }),
    P({ id: 'lemon', name: 'Lemon', emoji: '🍋', category: 'produce', price: 0.79, lbs: 0.2 }),
    P({ id: 'ginger', name: 'Ginger', emoji: '🫚', category: 'produce', price: 1.29, lbs: 0.2 }),
    P({ id: 'chili', name: 'Fresh chilies', emoji: '🌶️', category: 'produce', price: 1.49, lbs: 0.1 }),
    P({ id: 'bellpepper', name: 'Bell pepper', emoji: '🫑', category: 'produce', price: 1.49, lbs: 0.4 }),
    P({ id: 'carrot', name: 'Carrots', emoji: '🥕', category: 'produce', price: 1.29, lbs: 1 }),
    P({ id: 'cucumber', name: 'Cucumber', emoji: '🥒', category: 'produce', price: 1.19, lbs: 0.6 }),
    P({ id: 'potato', name: 'Potatoes', emoji: '🥔', category: 'produce', price: 2.99, lbs: 2 }),
    P({ id: 'sweetpotato', name: 'Sweet potato', emoji: '🍠', category: 'produce', price: 1.79, lbs: 1 }),
    P({ id: 'zucchini', name: 'Zucchini', emoji: '🥒', category: 'produce', price: 1.49, lbs: 0.6 }),
    P({ id: 'eggplant', name: 'Eggplant', emoji: '🍆', category: 'produce', price: 2.49, lbs: 1 }),
    P({ id: 'bokchoy', name: 'Baby bok choy', emoji: '🥬', category: 'produce', price: 2.49, lbs: 0.6 }),
    P({ id: 'cabbage', name: 'Cabbage', emoji: '🥬', category: 'produce', price: 2.29, lbs: 2 }),
    P({ id: 'avocado', name: 'Avocado', emoji: '🥑', category: 'produce', price: 1.79, lbs: 0.4 }),
    P({ id: 'corn', name: 'Sweet corn', emoji: '🌽', category: 'produce', price: 0.99, lbs: 0.6 }),
    P({ id: 'sprouts', name: 'Bean sprouts', emoji: '🌱', category: 'produce', price: 1.99, lbs: 0.5 }),
    P({ id: 'kale', name: 'Kale', emoji: '🥬', category: 'produce', price: 2.99, lbs: 0.5 }),
    P({ id: 'herbs', name: 'Basil', emoji: '🌿', category: 'produce', price: 2.49, lbs: 0.1 }),
    P({ id: 'mint', name: 'Mint', emoji: '🌿', category: 'produce', price: 1.99, lbs: 0.1 }),
    P({ id: 'parsley', name: 'Parsley', emoji: '🌿', category: 'produce', price: 1.49, lbs: 0.1 }),
    P({ id: 'greenbeans', name: 'Green beans', emoji: '🫛', category: 'produce', price: 2.99, lbs: 1 }),
    P({ id: 'ricenoodles', name: 'Rice noodles', emoji: '🍜', category: 'packaged', price: 2.99, lbs: 1 }),
    P({ id: 'ramen', name: 'Ramen noodles', emoji: '🍜', category: 'packaged', price: 2.49, lbs: 0.6 }),
    P({ id: 'udon', name: 'Udon noodles', emoji: '🍜', category: 'packaged', price: 3.49, lbs: 1 }),
    P({ id: 'spaghetti', name: 'Spaghetti', emoji: '🍝', category: 'packaged', price: 2.49, lbs: 1 }),
    P({ id: 'gnocchi', name: 'Potato gnocchi', emoji: '🥟', category: 'packaged', price: 3.49, lbs: 1 }),
    P({ id: 'dumplings', name: 'Frozen dumplings', emoji: '🥟', category: 'packaged', price: 5.99, lbs: 1.5 }),
    P({ id: 'chickpeas', name: 'Chickpeas', emoji: '🫘', category: 'packaged', price: 1.49, lbs: 1 }),
    P({ id: 'lentils', name: 'Red lentils', emoji: '🫘', category: 'packaged', price: 2.29, lbs: 1 }),
    P({ id: 'couscous', name: 'Couscous', emoji: '🍚', category: 'packaged', price: 2.99, lbs: 1 }),
    P({ id: 'quinoa', name: 'Quinoa', emoji: '🍚', category: 'packaged', price: 4.49, lbs: 1 }),
    P({ id: 'cantomatoes', name: 'Crushed tomatoes', emoji: '🥫', category: 'packaged', price: 2.29, lbs: 1.75 }),
    P({ id: 'broth', name: 'Chicken broth', emoji: '🥫', category: 'packaged', price: 2.49, lbs: 2 }),
    P({ id: 'peanutbutter', name: 'Peanut butter', emoji: '🥜', category: 'packaged', price: 3.99, lbs: 1 }),
    P({ id: 'peanuts', name: 'Roasted peanuts', emoji: '🥜', category: 'packaged', price: 3.49, lbs: 0.5 }),
    P({ id: 'oyster', name: 'Oyster sauce', emoji: '🍶', category: 'packaged', price: 3.29, lbs: 0.5 }),
    P({ id: 'fishsauce', name: 'Fish sauce', emoji: '🍶', category: 'packaged', price: 3.49, lbs: 0.5 }),
    P({ id: 'hoisin', name: 'Hoisin sauce', emoji: '🍶', category: 'packaged', price: 3.29, lbs: 0.5 }),
    P({ id: 'miso', name: 'White miso', emoji: '🫙', category: 'packaged', price: 4.99, lbs: 0.8 }),
    P({ id: 'chilicrisp', name: 'Chili crisp', emoji: '🌶️', category: 'packaged', price: 4.99, lbs: 0.4 }),
    P({ id: 'olives', name: 'Kalamata olives', emoji: '🫒', category: 'packaged', price: 3.99, lbs: 0.5 }),
    P({ id: 'hummus', name: 'Hummus', emoji: '🫙', category: 'packaged', price: 4.49, lbs: 0.6 }),
    P({ id: 'tahini', name: 'Tahini', emoji: '🫙', category: 'packaged', price: 5.99, lbs: 1 }),
    P({ id: 'cumin', name: 'Ground cumin', emoji: '🫙', category: 'packaged', price: 2.99, lbs: 0.1 }),
    P({ id: 'paprika', name: 'Smoked paprika', emoji: '🫙', category: 'packaged', price: 2.99, lbs: 0.1 }),
    P({ id: 'ricepaper', name: 'Rice paper', emoji: '🫓', category: 'packaged', price: 3.49, lbs: 0.3 }),
    P({ id: 'honey', name: 'Honey', emoji: '🍯', category: 'packaged', price: 4.99, lbs: 0.75 }),
    P({ id: 'panko', name: 'Panko', emoji: '🍞', category: 'packaged', price: 2.99, lbs: 0.5 }),
    P({ id: 'chipotle', name: 'Chipotles in adobo', emoji: '🥫', category: 'packaged', price: 2.49, lbs: 0.5 }),
    P({ id: 'peas', name: 'Frozen peas', emoji: '🫛', category: 'packaged', price: 1.99, lbs: 1 }),
    P({ id: 'pesto', name: 'Basil pesto', emoji: '🫙', category: 'packaged', price: 4.99, lbs: 0.4 }),
  ].map((p) => [p.id, p]),
);
