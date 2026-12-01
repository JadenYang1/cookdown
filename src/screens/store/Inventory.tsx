import { useEffect, useRef } from 'react';
import { PRODUCTS } from '../../data/products';
import { RECIPES } from '../../data/recipes';
import { MY_STORE, STORES } from '../../data/stores';
import { fmtDate, fmtWeekday, listing, type ItemStatus } from '../../state/logic';
import { useApp } from '../../state/store';

const ORDER: Record<ItemStatus, number> = { live: 0, soon: 1, fresh: 2, soldout: 3, donated: 4 };
const DOT: Record<ItemStatus, string> = { live: 'var(--red)', soon: 'var(--yellow)', fresh: 'var(--green)', soldout: '#bbb', donated: '#bbb' };

export function Inventory() {
  const { s, d } = useApp();
  const hlRef = useRef<HTMLDivElement>(null);
  const items = s.inventory
    .filter((i) => i.store === MY_STORE)
    .map((i) => ({ i, l: listing(s, i) }))
    .sort((a, b) => (a.i.id === s.highlightItem ? -1 : b.i.id === s.highlightItem ? 1 : 0) || ORDER[a.l.status] - ORDER[b.l.status] || a.i.expiryDay - b.i.expiryDay);
  const mineAuto = s.autoListed.filter((id) => s.inventory.find((i) => i.id === id)?.store === MY_STORE);
  const newRecipes = RECIPES.filter((r) => r.unlockedBy && s.newlyListed.includes(r.unlockedBy));
  const liveCount = items.filter((x) => x.l.live).length;

  useEffect(() => {
    if (!s.highlightItem) return;
    hlRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const t = setTimeout(() => d({ type: 'clearHighlight' }), 6000);
    return () => clearTimeout(t);
  }, [s.highlightItem, d]);

  return (
    <div className="screen">
      <p className="small">{STORES[MY_STORE].name}</p>
      <div className="h1">Inventory</div>
      <div className="day-strip">
        <div>
          <div className="small">Today</div>
          <b>{fmtWeekday(s, s.day)}</b>
        </div>
        <button className="btn sm" style={{ width: 'auto', padding: '0 16px' }} onClick={() => d({ type: 'simulateTomorrow' })}>
          Simulate tomorrow ⏭
        </button>
      </div>

      {s.day > 0 && mineAuto.length > 0 && (
        <div className="auto-banner" key={s.day}>
          <b>⚡ {mineAuto.length} item{mineAuto.length === 1 ? '' : 's'} listed automatically</b>
          <div className="sm">0 min of staff time · discounts set by your rules</div>
          {newRecipes.length > 0 && (
            <div className="sm" style={{ opacity: 1, marginTop: 8 }}>
              Shoppers nearby now see: <b>{newRecipes.map((r) => `${r.emoji} ${r.name}`).join(', ')}</b>
            </div>
          )}
          <button className="btn" onClick={() => { d({ type: 'mode', mode: 'shopper' }); d({ type: 'shopperTab', tab: 'home' }); }}>
            See it on the shopper side →
          </button>
        </div>
      )}

      <div className="legend">
        <span style={{ ['--c' as string]: 'var(--red)' }}>Live on Cookdown ({liveCount})</span>
        <span style={{ ['--c' as string]: 'var(--yellow)' }}>Soon</span>
        <span style={{ ['--c' as string]: 'var(--green)' }}>Fresh</span>
      </div>

      {items.map(({ i, l }) => {
        const p = PRODUCTS[i.productId];
        const auto = s.autoListed.includes(i.id) && l.live;
        const hl = i.id === s.highlightItem;
        return (
          <div key={i.id} ref={hl ? hlRef : undefined} className={`inv ${l.status} ${hl ? 'flash' : ''} ${auto ? 'auto' : ''}`}>
            <span className="dot" style={{ background: DOT[l.status] }} />
            <span className="e">{p.emoji}</span>
            <div className="n">
              <b>{p.name}</b>
              <span>{l.status === 'donated' ? `${i.qty} units` : `${i.qty} units · exp ${fmtDate(s, i.expiryDay)}`}{hl ? ' · just added' : ''}</span>
            </div>
            <div className="r">
              {l.status === 'live' && <span className="pill red">Live · −{l.discount}%</span>}
              {l.status === 'soon' && (p.category === 'produce'
                ? <button className="flag-btn" onClick={() => d({ type: 'toggleFlag', itemId: i.id })}>Flag to list</button>
                : <span className="pill yellow">{l.note}</span>)}
              {l.status === 'fresh' && (p.category === 'produce'
                ? <button className="flag-btn" onClick={() => d({ type: 'toggleFlag', itemId: i.id })}>Flag to list</button>
                : <span className="pill green">Fresh</span>)}
              {l.status === 'donated' && <span className="pill gray">Donated</span>}
              {l.status === 'soldout' && <span className="pill gray">Sold out</span>}
              {l.status === 'live' && <span className="small" style={{ fontSize: 11.5 }}>{l.note}</span>}
            </div>
            {auto && <div className="auto-badge">⚡ Listed automatically · 0 min of staff time</div>}
          </div>
        );
      })}
    </div>
  );
}
