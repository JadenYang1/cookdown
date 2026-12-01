import { STORES, type StoreId } from '../../data/stores';
import { allDeals, money, relDay } from '../../state/logic';
import { useApp } from '../../state/store';

export function Deals() {
  const { s, d } = useApp();
  const deals = allDeals(s);
  const byStore = (Object.keys(STORES) as StoreId[])
    .map((id) => ({ store: STORES[id], items: deals.filter((x) => x.item.store === id) }))
    .filter((g) => g.items.length);
  return (
    <div className="screen">
      <div className="h1">Deals near you</div>
      <p className="sub mt8">Everything on markdown right now. Grab single items, no recipe needed.</p>
      {byStore.map((g) => (
        <div key={g.store.id}>
          <div className="section-label">{g.store.name} · {g.store.distance}</div>
          <div className="deal-grid">
            {g.items.map(({ item, l, p }) => {
              const inBasket = s.basket.find((b) => b.kind === 'item' && b.productId === item.productId && b.store === item.store);
              const left = item.expiryDay - s.day;
              return (
                <div key={item.id} className="deal">
                  <span className="pill red deal-off">−{l.discount}%</span>
                  <div className="e">{p.emoji}</div>
                  <b>{p.name}</b>
                  <span className="small">{left === 0 ? 'Last day' : `Expires ${relDay(left)}`}</span>
                  <div className="row mt8" style={{ alignItems: 'flex-end' }}>
                    <div><s className="small">{money(p.full)}</s><div className="dp">{money(p.price)}</div></div>
                    <button className="add" onClick={() => d({ type: 'addItem', productId: item.productId, store: item.store })}>
                      {inBasket && inBasket.kind === 'item' ? inBasket.qty : '+'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
