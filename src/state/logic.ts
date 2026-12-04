import { PRODUCTS } from '../data/products';
import { RECIPES, type Recipe, type Cuisine, type Diet } from '../data/recipes';
import { STORES, type StoreId } from '../data/stores';
import { CATEGORY_INFO, type Rules } from '../data/rules';
import { LIVE_SCAN_BARCODES } from '../data/barcodes';
import type { AppState, BasketLine, InventoryItem } from './types';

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
  // Shopper copy leads with the discount, never with "expiring".
  const best = [...markdown].sort((x, y) => y.discount - x.discount)[0];
  const lead = recipe.unlockedBy ? markdown.find((m) => m.productId === recipe.unlockedBy) ?? best : best;
  const why = lead ? `${lead.name} ${lead.discount}% off at ${store.short}` : '';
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

// ── Basket ──

export interface PricedLine {
  line: BasketLine;
  title: string;
  emoji: string;
  sub: string;
  store: StoreId;
  price: number;
  normal: number;
  /** Servings for a recipe kit; 0 for single items. */
  serves: number;
  markdown: PricedIngredient[];
  fullPrice: PricedIngredient[];
}

export function priceItem(state: AppState, productId: string, store: StoreId, qty = 1): PricedIngredient {
  const prod = PRODUCTS[productId];
  const ll = liveListing(state, productId, store);
  const discount = ll ? ll.l.discount : 0;
  return {
    productId, name: prod.name, emoji: prod.emoji, qty: qty > 1 ? `${qty} × ${prod.size ?? 'unit'}` : prod.size ?? '1 unit',
    full: round2(prod.price * qty), price: round2(prod.price * qty * (1 - discount / 100)), discount, markdown: !!ll,
    expiryDay: ll?.item.expiryDay, itemId: ll?.item.id,
  };
}

export function priceBasket(state: AppState) {
  const lines: PricedLine[] = state.basket.map((line) => {
    if (line.kind === 'kit') {
      const recipe = RECIPES.find((r) => r.id === line.recipeId)!;
      const pr = priceRecipe(state, recipe);
      const markdown = pr.markdown.filter((i) => !line.skip.includes(i.productId));
      const fullPrice = pr.fullPrice.filter((i) => !line.skip.includes(i.productId));
      const n = markdown.length + fullPrice.length;
      return {
        line, title: `${recipe.name} kit`, emoji: recipe.emoji, store: recipe.store,
        sub: `${n} of ${recipe.ingredients.length} items · ${STORES[recipe.store].short}`,
        // Kit line price includes the 10% bundle discount on its full-price items, so lines add up to the total.
        price: round2(sum(markdown.map((i) => i.price)) + sum(fullPrice.map((i) => i.full)) * 0.9),
        serves: recipe.serves,
        normal: round2(sum([...markdown, ...fullPrice].map((i) => i.full))),
        markdown, fullPrice,
      };
    }
    const it = priceItem(state, line.productId, line.store, line.qty);
    return {
      line, title: it.name, emoji: it.emoji, store: line.store,
      sub: `${it.markdown ? `−${it.discount}% · ` : ''}${STORES[line.store].short}`,
      price: it.price, normal: it.full, serves: 0,
      markdown: it.markdown ? [it] : [], fullPrice: it.markdown ? [] : [it],
    };
  });
  const mdTotal = round2(sum(lines.flatMap((l) => l.markdown.map((i) => i.price))));
  const kitFull = round2(sum(lines.filter((l) => l.line.kind === 'kit').flatMap((l) => l.fullPrice.map((i) => i.full))));
  const otherFull = round2(sum(lines.filter((l) => l.line.kind === 'item').flatMap((l) => l.fullPrice.map((i) => i.full))));
  const bundle = round2(kitFull * 0.1);
  const total = round2(mdTotal + kitFull + otherFull - bundle);
  const normal = round2(sum(lines.map((l) => l.normal)));
  const stores = [...new Set(lines.map((l) => l.store))];
  const servings = sum(lines.map((l) => l.serves));
  const kitTotal = round2(sum(lines.filter((l) => l.serves > 0).map((l) => l.price)));
  return { lines, servings, kitTotal, mdTotal, fullTotal: round2(kitFull + otherFull), kitFull, bundle, total, normal, saved: round2(normal - total), stores };
}

/** All live discounted items, best deals first. */
export function allDeals(state: AppState) {
  return state.inventory
    .map((item) => ({ item, l: listing(state, item) }))
    .filter((x) => x.l.live)
    .map((x) => ({ ...x, p: priceItem(state, x.item.productId, x.item.store) }))
    .sort((a, b) => a.item.expiryDay - b.item.expiryDay || b.l.discount - a.l.discount);
}

// ── Search ──
export interface SearchQuery { q: string; cuisines: string[]; diets: Diet[]; maxMinutes: number | null }

export function visibleRecipes(state: AppState) {
  return RECIPES.filter((r) => !r.unlockedBy || liveListing(state, r.unlockedBy, r.store));
}

export function searchRecipes(state: AppState, query: SearchQuery): PricedRecipe[] {
  const q = query.q.trim().toLowerCase();
  return visibleRecipes(state)
    .filter((r) => !query.cuisines.length || query.cuisines.includes(r.cuisine))
    .filter((r) => query.diets.every((d) => r.diet.includes(d)))
    .filter((r) => !query.maxMinutes || r.minutes <= query.maxMinutes)
    .filter((r) => {
      if (!q) return true;
      const hay = [r.name, r.cuisine, ...r.ingredients.map((i) => PRODUCTS[i.p].name)].join(' ').toLowerCase();
      return q.split(/\s+/).every((w) => hay.includes(w));
    })
    .map((r) => priceRecipe(state, r))
    .sort((a, b) => b.savings - a.savings);
}

// ── Fridge ──
export function fridgeHas(state: AppState, productId: string) {
  return state.fridge.some((f) => f.productId === productId && f.qty > 0 && f.expiryDay >= state.day);
}

export interface FridgeSuggestion {
  recipe: Recipe;
  have: string[];
  missing: string[];
  missingCost: number;
  rescues: string | null;
}

/** "AI" picks: recipes you can cook with what's in your fridge, favoring food that expires soon. */
export function fridgeSuggestions(state: AppState, limit = 6): FridgeSuggestion[] {
  const soon = state.fridge
    .filter((f) => f.expiryDay - state.day <= 2 && f.expiryDay >= state.day && f.from !== 'pantry')
    .map((f) => f.productId);
  return visibleRecipes(state)
    .map((recipe) => {
      const ids = recipe.ingredients.map((i) => i.p);
      const have = ids.filter((p) => fridgeHas(state, p));
      const missing = ids.filter((p) => !fridgeHas(state, p));
      const missingCost = round2(sum(missing.map((p) => priceItem(state, p, recipe.store).price)));
      const rescue = have.find((p) => soon.includes(p));
      return { recipe, have, missing, missingCost, rescues: rescue ? PRODUCTS[rescue].name : null };
    })
    .filter((s) => s.have.length >= 2 && s.missing.length <= 3)
    .sort((a, b) => a.missing.length - b.missing.length || (b.rescues ? 1 : 0) - (a.rescues ? 1 : 0) || b.have.length - a.have.length)
    .slice(0, limit);
}

/** "$7.76/serving" helper. */
export const perServing = (price: number, serves: number) => money(serves > 0 ? price / serves : price);
