import { DEFAULT_RULES } from '../data/rules';
import type { AppState, InventoryItem } from './types';

let n = 0;
const item = (i: Omit<InventoryItem, 'id'>): InventoryItem => ({ id: `inv-${++n}`, ...i });

export function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function seedInventory(): InventoryItem[] {
  n = 0;
  return [
    // Telegraph Fresh Market (the store shown in Store mode). expiryDay is days from today.
    item({ productId: 'chicken', store: 'telegraph', qty: 14, expiryDay: 1 }),
    item({ productId: 'salmon', store: 'telegraph', qty: 8, expiryDay: 1 }),
    item({ productId: 'naan', store: 'telegraph', qty: 12, expiryDay: 0 }),
    item({ productId: 'beef', store: 'telegraph', qty: 10, expiryDay: 2 }),
    item({ productId: 'spinach', store: 'telegraph', qty: 9, expiryDay: 2, flagged: true }),
    item({ productId: 'kimchi', store: 'telegraph', qty: 7, expiryDay: 5 }),
    item({ productId: 'tortillas', store: 'telegraph', qty: 20, expiryDay: 6 }),
    item({ productId: 'sourdough', store: 'telegraph', qty: 6, expiryDay: 1 }),
    item({ productId: 'cheese', store: 'telegraph', qty: 15, expiryDay: 4 }),
    item({ productId: 'mushrooms', store: 'telegraph', qty: 11, expiryDay: 3, flagged: true }),
    item({ productId: 'rice', store: 'telegraph', qty: 30, expiryDay: 180 }),
    item({ productId: 'pasta', store: 'telegraph', qty: 40, expiryDay: 300 }),
    // Other stores (shopper side only)
    item({ productId: 'chicken', store: 'shattuck', qty: 6, expiryDay: 1 }),
    item({ productId: 'tortillas', store: 'shattuck', qty: 12, expiryDay: 4 }),
    item({ productId: 'cheese', store: 'shattuck', qty: 9, expiryDay: 2 }),
    item({ productId: 'slicedbeef', store: 'northside', qty: 5, expiryDay: 1 }),
    item({ productId: 'sourdough', store: 'northside', qty: 4, expiryDay: 0 }),
    item({ productId: 'spinach', store: 'northside', qty: 7, expiryDay: 1, flagged: true }),
    item({ productId: 'shrimp', store: 'shattuck', qty: 8, expiryDay: 1 }),
    item({ productId: 'chickenbreast', store: 'shattuck', qty: 10, expiryDay: 2 }),
    item({ productId: 'bokchoy', store: 'shattuck', qty: 9, expiryDay: 2, flagged: true }),
    item({ productId: 'pita', store: 'shattuck', qty: 10, expiryDay: 0 }),
    item({ productId: 'feta', store: 'shattuck', qty: 6, expiryDay: 3 }),
    item({ productId: 'ricenoodles', store: 'shattuck', qty: 12, expiryDay: 6 }),
    item({ productId: 'turkey', store: 'shattuck', qty: 6, expiryDay: 2 }),
    item({ productId: 'pork', store: 'northside', qty: 8, expiryDay: 1 }),
    item({ productId: 'whitefish', store: 'northside', qty: 5, expiryDay: 1 }),
    item({ productId: 'mozzarella', store: 'northside', qty: 8, expiryDay: 2 }),
    item({ productId: 'baguette', store: 'northside', qty: 9, expiryDay: 0 }),
    item({ productId: 'zucchini', store: 'northside', qty: 10, expiryDay: 2, flagged: true }),
    item({ productId: 'udon', store: 'northside', qty: 14, expiryDay: 5 }),
  ];
}

export function freshState(pairings: Record<string, string> = {}): AppState {
  return {
    v: 5,
    baseDate: todayISO(),
    day: 0,
    mode: 'shopper',
    onboarded: false,
    onboardStep: 'welcome',
    profile: { likes: [], diets: [], maxMinutes: 30 },
    shopperTab: 'home',
    shopperView: null,
    storeTab: 'inventory',
    storeView: null,
    inventory: seedInventory(),
    rules: structuredClone(DEFAULT_RULES),
    newlyListed: [],
    autoListed: [],
    justDonated: [],
    basket: [],
    fridge: [
      { id: 'f-rice', productId: 'rice', qty: 1, expiryDay: 200, from: 'pantry' },
      { id: 'f-pasta', productId: 'pasta', qty: 1, expiryDay: 300, from: 'pantry' },
      { id: 'f-soy', productId: 'soy', qty: 1, expiryDay: 300, from: 'pantry' },
      { id: 'f-garlic', productId: 'garlic', qty: 1, expiryDay: 20, from: 'pantry' },
      { id: 'f-onion', productId: 'onion', qty: 2, expiryDay: 20, from: 'pantry' },
      { id: 'f-spinach', productId: 'spinach', qty: 1, expiryDay: 1, from: 'manual' },
      { id: 'f-eggs', productId: 'eggs', qty: 1, expiryDay: 9, from: 'manual' },
      { id: 'f-cheese', productId: 'cheese', qty: 1, expiryDay: 3, from: 'manual' },
      { id: 'f-tomatoes', productId: 'tomatoes', qty: 1, expiryDay: 2, from: 'manual' },
    ],
    cooked: [],
    pickupSlot: null,
    orders: [],
    // This week at Telegraph Fresh Market, before today's activity.
    report: { recovered: 1184.6, fullPriceItems: 173, lbsSaved: 388, lbsDonated: 52, week: [142, 188, 161, 205, 176, 231, 81.6] },
    highlightItem: null,
    toast: null,
    pairings,
  };
}
