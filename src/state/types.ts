import type { Cuisine, Diet } from '../data/recipes';
import type { Rules } from '../data/rules';
import type { StoreId } from '../data/stores';

export interface InventoryItem {
  id: string;
  productId: string;
  store: StoreId;
  qty: number;
  /** Day offset (from baseDate) of the expiry date. */
  expiryDay: number;
  flagged?: boolean;
  donated?: boolean;
  /** True if it arrived through a scanned delivery during the demo. */
  scanned?: boolean;
}

export interface FridgeItem {
  id: string;
  productId: string;
  qty: number;
  expiryDay: number;
  from: 'cookdown' | 'manual' | 'pantry';
}

export type BasketLine =
  | { id: string; kind: 'kit'; recipeId: string; skip: string[] }
  | { id: string; kind: 'item'; productId: string; store: StoreId; qty: number };

export interface Order {
  id: string;
  code: string;
  recipeIds: string[];
  itemCount: number;
  stores: StoreId[];
  store: StoreId;
  slot: string;
  total: number;
  saved: number;
  lbs: number;
  day: number;
}

export type ShopperTab = 'home' | 'deals' | 'basket' | 'fridge' | 'impact';
export type StoreTab = 'inventory' | 'scan' | 'rules' | 'report';
export type OnboardStep = 'welcome' | 'swipe' | 'picks' | 'loading';
export type ShopperView = { type: 'recipe'; id: string } | { type: 'confirm'; orderId: string } | { type: 'settings' } | { type: 'cook'; id: string; key?: string; from?: 'fridge' | 'recipe' } | null;

export interface AppState {
  v: number;
  baseDate: string;
  day: number;
  mode: 'shopper' | 'store';
  onboarded: boolean;
  onboardStep: OnboardStep;
  profile: { likes: Cuisine[]; diets: Diet[]; maxMinutes: number };
  shopperTab: ShopperTab;
  shopperView: ShopperView;
  storeTab: StoreTab;
  storeView: 'pair' | null;
  inventory: InventoryItem[];
  rules: Rules;
  /** Product ids that went live on the most recent "Simulate tomorrow". */
  newlyListed: string[];
  /** Inventory item ids listed automatically on the most recent "Simulate tomorrow". */
  autoListed: string[];
  /** Inventory item ids donated on the most recent "Simulate tomorrow". */
  justDonated: string[];
  basket: BasketLine[];
  fridge: FridgeItem[];
  /** `${orderId}:${recipeId}` (or `free:${recipeId}`) for meals already cooked. */
  cooked: string[];
  pickupSlot: string | null;
  orders: Order[];
  report: { recovered: number; fullPriceItems: number; lbsSaved: number; lbsDonated: number; week: number[] };
  highlightItem: string | null;
  toast: { text: string; id: number } | null;
  /** Barcodes paired on the phone: productId → barcode. Survives demo resets. */
  pairings: Record<string, string>;
}
