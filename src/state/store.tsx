import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react';
import { PRODUCTS, SHELF_DAYS } from '../data/products';
import { MY_STORE, type StoreId } from '../data/stores';
import type { Category } from '../data/rules';
import { freshState, todayISO } from './seed';
import { listing, priceBasket, round2, sum } from './logic';
import type { AppState, FridgeItem, OnboardStep, Order, ShopperTab, ShopperView, StoreTab } from './types';

const KEY = 'cookdown-state-v5';
const PAIR_KEY = 'cookdown-pairings';

export type Action =
  | { type: 'mode'; mode: AppState['mode'] }
  | { type: 'shopperTab'; tab: ShopperTab }
  | { type: 'view'; view: ShopperView }
  | { type: 'storeTab'; tab: StoreTab }
  | { type: 'storeView'; view: AppState['storeView'] }
  | { type: 'onboardStep'; step: OnboardStep }
  | { type: 'profile'; profile: Partial<AppState['profile']> }
  | { type: 'finishOnboarding' }
  | { type: 'restartOnboarding' }
  | { type: 'addKit'; recipeId: string; skip: string[] }
  | { type: 'addItem'; productId: string; store: StoreId }
  | { type: 'itemQty'; lineId: string; delta: number }
  | { type: 'removeLine'; lineId: string }
  | { type: 'addItems'; store: StoreId; productIds: string[] }
  | { type: 'fridgeAdd'; productId: string }
  | { type: 'fridgeQty'; id: string; delta: number }
  | { type: 'cookDone'; recipeId: string; key?: string; use: string[] }
  | { type: 'slot'; slot: string }
  | { type: 'pay' }
  | { type: 'receive'; productId: string; qty: number }
  | { type: 'simulateTomorrow' }
  | { type: 'rule'; category: Category; field: 'daysBefore' | 'start' | 'last'; value: number }
  | { type: 'minDiscount'; value: number }
  | { type: 'toggleFlag'; itemId: string }
  | { type: 'pair'; productId: string; code: string | null }
  | { type: 'toast'; text: string | null }
  | { type: 'clearHighlight' }
  | { type: 'demo'; n: 0 | 1 | 2 | 3 | 4 };

const DEMO_PROFILE: AppState['profile'] = { likes: ['Thai', 'Korean', 'Italian'], diets: [], maxMinutes: 30 };

let toastId = 0;
const toast = (text: string) => ({ text, id: ++toastId });

function receive(s: AppState, productId: string, qty: number): AppState {
  const prod = PRODUCTS[productId];
  const expiryDay = s.day + (prod.scanShelfDays ?? 5);
  const existing = s.inventory.find(
    (i) => i.productId === productId && i.store === MY_STORE && i.expiryDay === expiryDay && !i.donated,
  );
  let inventory;
  let id: string;
  if (existing) {
    id = existing.id;
    inventory = s.inventory.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i));
  } else {
    id = `scan-${Date.now()}`;
    inventory = [{ id, productId, store: MY_STORE, qty, expiryDay, scanned: true }, ...s.inventory];
  }
  return {
    ...s, inventory, highlightItem: id, storeTab: 'inventory',
    toast: toast("Added. We'll handle the markdown automatically."),
  };
}

function reducer(s: AppState, a: Action): AppState {
  switch (a.type) {
    case 'mode':
      return { ...s, mode: a.mode, toast: null };
    case 'shopperTab':
      return { ...s, shopperTab: a.tab, shopperView: null };
    case 'view':
      return { ...s, shopperView: a.view };
    case 'storeTab':
      return { ...s, storeTab: a.tab, storeView: null };
    case 'storeView':
      return { ...s, storeView: a.view };
    case 'onboardStep':
      return { ...s, onboardStep: a.step };
    case 'profile':
      return { ...s, profile: { ...s.profile, ...a.profile } };
    case 'finishOnboarding':
      return { ...s, onboarded: true, onboardStep: 'welcome', shopperTab: 'home', shopperView: null };
    case 'restartOnboarding':
      return { ...s, onboarded: false, onboardStep: 'welcome', profile: { likes: [], diets: [], maxMinutes: 30 }, shopperView: null, mode: 'shopper' };
    case 'addKit': {
      const others = s.basket.filter((l) => !(l.kind === 'kit' && l.recipeId === a.recipeId));
      return {
        ...s, basket: [...others, { id: `kit-${a.recipeId}`, kind: 'kit', recipeId: a.recipeId, skip: a.skip }],
        shopperTab: 'basket', shopperView: null,
      };
    }
    case 'addItem': {
      const existing = s.basket.find((l) => l.kind === 'item' && l.productId === a.productId && l.store === a.store);
      const basket = existing
        ? s.basket.map((l) => (l === existing && l.kind === 'item' ? { ...l, qty: l.qty + 1 } : l))
        : [...s.basket, { id: `item-${a.productId}-${a.store}`, kind: 'item' as const, productId: a.productId, store: a.store, qty: 1 }];
      return { ...s, basket, toast: toast(`Added ${PRODUCTS[a.productId].name}`) };
    }
    case 'itemQty':
      return {
        ...s,
        basket: s.basket
          .map((l) => (l.id === a.lineId && l.kind === 'item' ? { ...l, qty: l.qty + a.delta } : l))
          .filter((l) => l.kind !== 'item' || l.qty > 0),
      };
    case 'addItems': {
      let basket = s.basket;
      for (const productId of a.productIds) {
        if (basket.some((l) => l.kind === 'item' && l.productId === productId && l.store === a.store)) continue;
        basket = [...basket, { id: `item-${productId}-${a.store}`, kind: 'item', productId, store: a.store, qty: 1 }];
      }
      return { ...s, basket, toast: toast(`Added ${a.productIds.length} item${a.productIds.length === 1 ? '' : 's'} to basket`) };
    }
    case 'fridgeAdd': {
      const prod = PRODUCTS[a.productId];
      const item: FridgeItem = { id: `f-${Date.now()}`, productId: a.productId, qty: 1, expiryDay: s.day + (SHELF_DAYS[prod.category] ?? 5), from: 'manual' };
      return { ...s, fridge: [...s.fridge, item], toast: toast(`${prod.emoji} ${prod.name} added to your fridge`) };
    }
    case 'fridgeQty':
      return { ...s, fridge: s.fridge.map((f) => (f.id === a.id ? { ...f, qty: f.qty + a.delta } : f)).filter((f) => f.qty > 0) };
    case 'cookDone': {
      let fridge = s.fridge;
      for (const pid of a.use) {
        // Use the one that expires first.
        const f = fridge.filter((x) => x.productId === pid).sort((x, y) => x.expiryDay - y.expiryDay)[0];
        if (f) fridge = fridge.map((x) => (x.id === f.id ? { ...x, qty: x.qty - 1 } : x)).filter((x) => x.qty > 0);
      }
      return {
        ...s, fridge, cooked: [...s.cooked, a.key ?? `free:${a.recipeId}:${Date.now()}`],
        shopperTab: 'fridge', shopperView: null, toast: toast('Fridge updated. Nice cooking!'),
      };
    }
    case 'removeLine':
      return { ...s, basket: s.basket.filter((l) => l.id !== a.lineId) };
    case 'slot':
      return { ...s, pickupSlot: a.slot };
    case 'pay': {
      if (!s.basket.length) return s;
      const pb = priceBasket(s);
      const report = { ...s.report, week: [...s.report.week] };
      let inventory = s.inventory;
      for (const l of pb.lines) {
        const units = l.line.kind === 'item' ? l.line.qty : 1;
        inventory = inventory.map((it) => (l.markdown.some((m) => m.itemId === it.id) ? { ...it, qty: Math.max(0, it.qty - units) } : it));
        if (l.store === MY_STORE) {
          const md = sum(l.markdown.map((i) => i.price));
          report.recovered = round2(report.recovered + md);
          report.week[6] = round2(report.week[6] + md);
          report.fullPriceItems += l.fullPrice.length;
          report.lbsSaved = round2(report.lbsSaved + sum(l.markdown.map((i) => PRODUCTS[i.productId].lbs * units)));
        }
      }
      let fridge = [...s.fridge];
      for (const l of pb.lines) {
        const units = l.line.kind === 'item' ? l.line.qty : 1;
        for (const i of [...l.markdown, ...l.fullPrice]) {
          const expiryDay = i.expiryDay ?? s.day + (SHELF_DAYS[PRODUCTS[i.productId].category] ?? 5);
          const same = fridge.find((f) => f.productId === i.productId && f.expiryDay === expiryDay);
          fridge = same
            ? fridge.map((f) => (f === same ? { ...f, qty: f.qty + units } : f))
            : [...fridge, { id: `f-${i.productId}-${Date.now()}-${fridge.length}`, productId: i.productId, qty: units, expiryDay, from: 'cookdown' }];
        }
      }
      const lbs = round2(sum(pb.lines.flatMap((l) => l.markdown.map((i) => PRODUCTS[i.productId].lbs * (l.line.kind === 'item' ? l.line.qty : 1)))));
      const order: Order = {
        id: `ord-${Date.now()}`,
        code: `CD-${Math.floor(1000 + Math.random() * 9000)}`,
        recipeIds: s.basket.flatMap((l) => (l.kind === 'kit' ? [l.recipeId] : [])),
        itemCount: sum(pb.lines.map((l) => l.markdown.length + l.fullPrice.length)),
        stores: pb.stores, store: pb.stores[0],
        slot: s.pickupSlot ?? 'Today', total: pb.total, saved: pb.saved, lbs, day: s.day,
      };
      return {
        ...s, inventory, report, fridge, orders: [...s.orders, order], basket: [], pickupSlot: null,
        shopperTab: 'home', shopperView: { type: 'confirm', orderId: order.id },
      };
    }
    case 'receive':
      return receive(s, a.productId, a.qty);
    case 'simulateTomorrow': {
      const liveBefore = new Set(s.inventory.filter((i) => listing(s, i).live).map((i) => i.id));
      const next: AppState = { ...s, day: s.day + 1 };
      const justDonated: string[] = [];
      let donatedLbs = 0;
      next.inventory = s.inventory.map((i) => {
        if (!i.donated && i.qty > 0 && i.expiryDay < next.day) {
          justDonated.push(i.id);
          donatedLbs += i.qty * PRODUCTS[i.productId].lbs * (i.store === MY_STORE ? 1 : 0);
          return { ...i, donated: true };
        }
        return i;
      });
      const autoListed = next.inventory.filter((i) => listing(next, i).live && !liveBefore.has(i.id)).map((i) => i.id);
      const newlyListed = [...new Set(next.inventory.filter((i) => autoListed.includes(i.id)).map((i) => i.productId))];
      const yesterday = s.report.week[6];
      const today = round2(118 + (yesterday % 37));
      return {
        ...next, autoListed, newlyListed, justDonated, highlightItem: null,
        report: {
          ...s.report,
          week: [...s.report.week.slice(1), today],
          recovered: round2(s.report.recovered + today),
          lbsSaved: round2(s.report.lbsSaved + 41),
          fullPriceItems: s.report.fullPriceItems + 23,
          lbsDonated: round2(s.report.lbsDonated + donatedLbs),
        },
        toast: toast(autoListed.length ? `${autoListed.length} item${autoListed.length === 1 ? '' : 's'} listed automatically` : 'New day. Nothing new to list.'),
      };
    }
    case 'rule':
      return {
        ...s,
        rules: {
          ...s.rules,
          byCategory: { ...s.rules.byCategory, [a.category]: { ...s.rules.byCategory[a.category], [a.field]: a.value } },
        },
      };
    case 'minDiscount':
      return { ...s, rules: { ...s.rules, minDiscount: a.value } };
    case 'toggleFlag':
      return { ...s, inventory: s.inventory.map((i) => (i.id === a.itemId ? { ...i, flagged: !i.flagged } : i)) };
    case 'pair': {
      const pairings = { ...s.pairings };
      if (a.code) pairings[a.productId] = a.code;
      else delete pairings[a.productId];
      return { ...s, pairings };
    }
    case 'toast':
      return { ...s, toast: a.text ? toast(a.text) : null };
    case 'clearHighlight':
      return { ...s, highlightItem: null };
    case 'demo': {
      const base = freshState(s.pairings);
      if (a.n === 0 || a.n === 1) return { ...base, toast: toast(a.n === 0 ? 'Demo data reset' : 'Demo 1 · Shopper setup') };
      const onboarded = { ...base, onboarded: true, profile: DEMO_PROFILE };
      if (a.n === 2) return { ...onboarded, toast: toast('Demo 2 · Buy a kit') };
      if (a.n === 3) return { ...onboarded, mode: 'store', storeTab: 'scan', toast: toast('Demo 3 · Live scan') };
      const withMilk = receive({ ...onboarded, mode: 'store' }, 'milk', 12);
      return { ...withMilk, toast: toast('Demo 4 · Auto-listing') };
    }
  }
}

function load(): AppState {
  let pairings: Record<string, string> = {};
  try {
    pairings = JSON.parse(localStorage.getItem(PAIR_KEY) || '{}');
  } catch { /* ignore */ }
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw) as AppState;
      // A saved session from an earlier day would show stale dates, so start fresh.
      if (s.v === 5 && s.baseDate === todayISO()) return { ...s, toast: null, pairings };
    }
  } catch { /* ignore */ }
  return freshState(pairings);
}

const Ctx = createContext<{ s: AppState; d: React.Dispatch<Action> } | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [s, d] = useReducer(reducer, undefined, load);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...s, toast: null }));
      localStorage.setItem(PAIR_KEY, JSON.stringify(s.pairings));
    } catch { /* private mode */ }
  }, [s]);
  return <Ctx.Provider value={{ s, d }}>{children}</Ctx.Provider>;
}

export function useApp() {
  const c = useContext(Ctx);
  if (!c) throw new Error('no store');
  return c;
}
