export type Category = 'meat' | 'dairy' | 'bakery' | 'packaged' | 'produce';

export interface Rule {
  /** List this many days before the date (0 = on the last day). Ignored for produce. */
  daysBefore: number;
  /** Discount % from listing until the last day. */
  start: number;
  /** Discount % on the last day (0 days left). */
  last: number;
}

export interface Rules {
  byCategory: Record<Category, Rule>;
  minDiscount: number;
}

export const CATEGORY_INFO: Record<Category, { label: string; emoji: string; when: (r: Rule) => string }> = {
  meat: { label: 'Meat & seafood', emoji: '🍗', when: (r) => daysText(r.daysBefore) },
  dairy: { label: 'Dairy & chilled', emoji: '🥛', when: (r) => daysText(r.daysBefore) },
  bakery: { label: 'Bakery', emoji: '🥖', when: (r) => (r.daysBefore === 0 ? 'Same day, after 4 PM' : daysText(r.daysBefore)) },
  packaged: { label: 'Packaged goods', emoji: '🥫', when: (r) => daysText(r.daysBefore) },
  produce: { label: 'Produce', emoji: '🥬', when: () => 'When staff flag it' },
};

function daysText(d: number) {
  if (d === 0) return 'On the last day';
  return `${d} day${d === 1 ? '' : 's'} before date`;
}

export const DEFAULT_RULES: Rules = {
  byCategory: {
    meat: { daysBefore: 2, start: 30, last: 50 },
    dairy: { daysBefore: 3, start: 25, last: 50 },
    bakery: { daysBefore: 0, start: 40, last: 60 },
    packaged: { daysBefore: 7, start: 20, last: 40 },
    produce: { daysBefore: 0, start: 30, last: 50 },
  },
  minDiscount: 20,
};
