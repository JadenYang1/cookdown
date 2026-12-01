import { PRODUCTS } from '../data/products';
import { RECIPES, type Recipe, type Cuisine, type Diet } from '../data/recipes';
import { STORES, type StoreId } from '../data/stores';
import { CATEGORY_INFO, type Rules } from '../data/rules';
import { LIVE_SCAN_BARCODES } from '../data/barcodes';
import type { AppState, InventoryItem } from './types';

const DAY_MS = 86_400_000;

export function dateFor(state: AppState, dayOffset: number): Date {
  const [y, m, d] = state.baseDate.split('-').map(Number);
  return new Date(new Date(y, m - 1, d).getTime() + dayOffset * DAY_MS);
}
export function fmtDate(state: AppState, dayOffset: number) {
  return dateFor(state, dayOffset).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
export function fmtWeekday(state: AppState, dayOffset: number) {
  return dateFor(state, dayOffset).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}
export const money = (n: number) => `$${n.toFixed(2)}`;

export function daysLeft(state: AppState, item: InventoryItem) {
  return item.expiryDay - state.day;
}

export function relDay(n: number) {
  if (n < 0) return 'expired';
  if (n === 0) return 'today';
  if (n === 1) return 'tomorrow';
  return `in ${n} days`;
}

export type ItemStatus = 'fresh' | 'soon' | 'live' | 'soldout' | 'donated';

export interface Listing {
  live: boolean;
  discount: number; // percent
  status: ItemStatus;
  note: string;
}

export function listing(state: AppState, item: InventoryItem, rules: Rules = state.rules): Listing {
  const prod = PRODUCTS[item.productId];
  const rule = rules.byCategory[prod.category];
  const left = daysLeft(state, item);
  if (item.donated) return { live: false, discount: 0, status: 'donated', note: 'Donated · logged for SB 1383' };
  if (item.qty <= 0) return { live: false, discount: 0, status: 'soldout', note: 'Sold out' };
  const live = left >= 0 && (prod.category === 'produce' ? !!item.flagged : left <= rule.daysBefore);
  const discount = Math.max(rules.minDiscount, left === 0 ? rule.last : rule.start);
  if (live) return { live, discount, status: 'live', note: left === 0 ? 'Last day' : `Expires ${relDay(left)}` };
  const soon = prod.category === 'produce' ? left <= 2 : left - rule.daysBefore <= 1;
  if (soon) {
    const when = prod.category === 'produce' ? 'Flag to list' : `Lists ${relDay(left - rule.daysBefore)}`;
    return { live: false, discount: 0, status: 'soon', note: when };
  }
  return { live: false, discount: 0, status: 'fresh', note: `Expires ${fmtDate(state, item.expiryDay)}` };
}

/** Live listing for a product at a store, if any (best discount wins). */
export function liveListing(state: AppState, productId: string, store: StoreId) {
  let best: { item: InventoryItem; l: Listing } | null = null;
  for (const item of state.inventory) {
    if (item.productId !== productId || item.store !== store) continue;
    const l = listing(state, item);
    if (l.live && (!best || l.discount > best.l.discount)) best = { item, l };
  }
  return best;
}

export interface PricedIngredient {
  productId: string;
  name: string;
  emoji: string;
  qty: string;
  full: number;
  price: number;
  discount: number;
  markdown: boolean;
  expiryDay?: number;
  itemId?: string;
}

export interface PricedRecipe {
  recipe: Recipe;
  ingredients: PricedIngredient[];
  markdown: PricedIngredient[];
  fullPrice: PricedIngredient[];
  normal: number;
  kit: number;
  savings: number;
  why: string;
  isNew: boolean;
}

export function priceRecipe(state: AppState, recipe: Recipe): PricedRecipe {
  const ingredients = recipe.ingredients.map((ing): PricedIngredient => {
    const prod = PRODUCTS[ing.p];
    const full = ing.price ?? prod.price;
    const ll = liveListing(state, ing.p, recipe.store);
    const discount = ll ? ll.l.discount : 0;
    return {
      productId: ing.p, name: prod.name, emoji: prod.emoji, qty: ing.qty, full,
      price: round2(full * (1 - discount / 100)), discount, markdown: !!ll,
      expiryDay: ll?.item.expiryDay, itemId: ll?.item.id,
    };
  });
  const markdown = ingredients.filter((i) => i.markdown).sort((a, b) => (a.expiryDay ?? 99) - (b.expiryDay ?? 99));
  const fullPrice = ingredients.filter((i) => !i.markdown);
  const normal = round2(sum(ingredients.map((i) => i.full)));
  // Kit price includes the 10% bundle discount on the full-price items.
  const kit = round2(sum(markdownPrices(ingredients)) + sum(ingredients.filter((i) => !i.markdown).map((i) => i.full)) * 0.9);
  const store = STORES[recipe.store];
  const lead = recipe.unlockedBy ? markdown.find((m) => m.productId === recipe.unlockedBy) ?? markdown[0] : markdown[0];
  let why = '';
  if (lead) {
    const left = (lead.expiryDay ?? state.day) - state.day;
    why =
      left <= 0
        ? `${lead.name} is on its last day at ${store.short}`
        : `${lead.name} ${left === 1 ? 'expires tomorrow' : `expires in ${left} days`} at ${store.short}`;
  }
  const isNew = !!recipe.unlockedBy && state.newlyListed.includes(recipe.unlockedBy);
  return { recipe, ingredients, markdown, fullPrice, normal, kit, savings: round2(normal - kit), why, isNew };
}

function markdownPrices(ings: PricedIngredient[]) {
  return ings.filter((i) => i.markdown).map((i) => i.price);
}

export interface FeedResult {
  recipes: PricedRecipe[];
  basedOn: Cuisine[];
}

export function feed(state: AppState): FeedResult {
  const { likes, diets, maxMinutes } = state.profile;
  const visible = RECIPES.filter((r) => !r.unlockedBy || liveListing(state, r.unlockedBy, r.store))
    .map((r) => priceRecipe(state, r))
    .filter((p) => p.markdown.length > 0);
  const dietOk = (r: Recipe) => diets.every((d: Diet) => r.diet.includes(d));
  const filtered = visible.filter((p) => dietOk(p.recipe) && (maxMinutes >= 45 || p.recipe.minutes <= maxMinutes));
  // Prefer liked cuisines, but never show a thin or empty feed.
  const bySavings = (a: PricedRecipe, b: PricedRecipe) => b.savings - a.savings;
  const liked = filtered.filter((p) => likes.includes(p.recipe.cuisine)).sort(bySavings);
  const others = filtered.filter((p) => !likes.includes(p.recipe.cuisine)).sort(bySavings);
  let list = [...liked, ...(liked.length >= 4 ? [] : others)];
  if (list.length === 0) list = [...visible].sort(bySavings);
  // New recipes (from automatic listings) always go to the top, even outside the filters.
  const fresh = visible.filter((p) => p.isNew);
  list = [...fresh, ...list.filter((p) => !p.isNew)];
  return { recipes: list, basedOn: likes };
}

export function normalizeBarcode(code: string) {
  return code.replace(/\D/g, '').replace(/^0+/, '');
}

export function lookupBarcode(code: string, pairings: Record<string, string>): string | null {
  const n = normalizeBarcode(code);
  if (!n) return null;
  for (const [productId, c] of Object.entries(pairings)) {
    if (normalizeBarcode(c) === n) return productId;
  }
  for (const [productId, codes] of Object.entries(LIVE_SCAN_BARCODES)) {
    if (codes.some((c) => normalizeBarcode(c) === n)) return productId;
  }
  return null;
}

export function categoryLabel(productId: string) {
  return CATEGORY_INFO[PRODUCTS[productId].category].label;
}

export const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
export const round2 = (n: number) => Math.round(n * 100) / 100;
