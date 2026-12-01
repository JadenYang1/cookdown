export type StoreId = 'telegraph' | 'shattuck' | 'northside';

export interface Store {
  id: StoreId;
  name: string;
  short: string;
  distance: string;
  pickup: string;
  slots: string[];
}

export const STORES: Record<StoreId, Store> = {
  telegraph: {
    id: 'telegraph',
    name: 'Telegraph Fresh Market',
    short: 'Telegraph Fresh',
    distance: '0.3 mi',
    pickup: 'Pickup 4–8 PM',
    slots: ['5:00–5:30 PM', '5:30–6:00 PM', '6:00–6:30 PM', '7:00–7:30 PM'],
  },
  shattuck: {
    id: 'shattuck',
    name: 'Shattuck Green Grocer',
    short: 'Shattuck Green',
    distance: '0.7 mi',
    pickup: 'Pickup 3–7 PM',
    slots: ['4:00–4:30 PM', '5:00–5:30 PM', '6:00–6:30 PM'],
  },
  northside: {
    id: 'northside',
    name: 'Northside Co-op',
    short: 'Northside Co-op',
    distance: '0.9 mi',
    pickup: 'Pickup 5–9 PM',
    slots: ['5:30–6:00 PM', '6:30–7:00 PM', '8:00–8:30 PM'],
  },
};

/** The store whose staff app is shown in Store mode. */
export const MY_STORE: StoreId = 'telegraph';
