import { STORES } from '../../data/stores';
import { money, perServing, priceBasket } from '../../state/logic';
import { useApp } from '../../state/store';

export function Basket() {
  const { s, d } = useApp();
  if (!s.basket.length) {
    return (
      <div className="screen">
        <div className="h1">Basket</div>
        <div className="empty"><div className="e">🧺</div>Your basket is empty.<br />Pick a recipe kit from Home, or single items from Deals.</div>
      </div>
    );
  }
  const b = priceBasket(s);
  const store = STORES[b.stores[0]];
  const slot = s.pickupSlot ?? store.slots[0];

  return (
    <div className="screen">
      <div className="h1">Basket</div>
      {b.lines.map((l) => (
        <div key={l.line.id} className="card mt12 row">
          <div style={{ fontSize: 36 }}>{l.emoji}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <b>{l.title}</b>
            <div className="small">{l.sub}</div>
            <div className="mt8"><b>{money(l.price)}</b> {l.normal > l.price && <s className="small">{money(l.normal)}</s>}</div>
            {l.serves > 0 && <div className="serving">🍴 Serves {l.serves} · <b>{perServing(l.price, l.serves)}</b> a serving</div>}
          </div>
          {l.line.kind === 'item' ? (
            <div className="stepper">
              <button onClick={() => d({ type: 'itemQty', lineId: l.line.id, delta: -1 })}>−</button>
              <b>{l.line.qty}</b>
              <button onClick={() => d({ type: 'itemQty', lineId: l.line.id, delta: 1 })}>+</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
              <button className="link" style={{ fontSize: 13 }} onClick={() => l.line.kind === 'kit' && d({ type: 'view', view: { type: 'recipe', id: l.line.recipeId } })}>Edit</button>
              <button className="small" onClick={() => d({ type: 'removeLine', lineId: l.line.id })}>Remove</button>
            </div>
          )}
        </div>
      ))}
      <button className="link mt12" style={{ display: 'block' }} onClick={() => d({ type: 'shopperTab', tab: 'deals' })}>+ Add single items from Deals</button>

      <div className="section-label">Pickup today at {store.short}{b.stores.length > 1 ? ` + ${b.stores.length - 1} more` : ''}</div>
      <div className="chips">
        {store.slots.map((t) => (
          <button key={t} className={`chip ${slot === t ? 'on' : ''}`} onClick={() => d({ type: 'slot', slot: t })}>{t}</button>
        ))}
      </div>

      <div className="card mt24">
        <div className="line"><span>Markdown items</span><span>{money(b.mdTotal)}</span></div>
        {b.fullTotal > 0 && <div className="line"><span>Full-price items</span><span>{money(b.fullTotal)}</span></div>}
        {b.bundle > 0 && <div className="line green"><span>Kit bundle discount (10% off full-price)</span><span>−{money(b.bundle)}</span></div>}
        <div className="line total"><span>Total</span><span>{money(b.total)}</span></div>
        {b.servings > 0 && (
          <div className="line green"><span>🍴 {b.servings} servings of dinner</span><span><b>{perServing(b.kitTotal, b.servings)}</b> a serving</span></div>
        )}
      </div>
      <div className="save-banner">🎉 You save {money(b.saved)}</div>
      <p className="small center mt8">Normally {money(b.normal)}</p>

      <div className="sticky-cta">
        <button className="btn dark" onClick={() => { if (!s.pickupSlot) d({ type: 'slot', slot }); d({ type: 'pay' }); }}>
          Pay {money(b.total)}
        </button>
      </div>
    </div>
  );
}
