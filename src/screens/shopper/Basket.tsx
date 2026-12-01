import { RECIPES } from '../../data/recipes';
import { STORES } from '../../data/stores';
import { money, priceRecipe, round2, sum } from '../../state/logic';
import { useApp } from '../../state/store';

export function Basket() {
  const { s, d } = useApp();
  if (!s.basket.length) {
    return (
      <div className="screen">
        <div className="h1">Basket</div>
        <div className="empty"><div className="e">🧺</div>Your basket is empty.<br />Pick a recipe kit from Home.</div>
      </div>
    );
  }
  const kits = s.basket.map((id) => priceRecipe(s, RECIPES.find((r) => r.id === id)!));
  const mdTotal = round2(sum(kits.flatMap((k) => k.markdown.map((i) => i.price))));
  const fullTotal = round2(sum(kits.flatMap((k) => k.fullPrice.map((i) => i.full))));
  const bundle = round2(fullTotal * 0.1);
  const total = round2(mdTotal + fullTotal - bundle);
  const normal = round2(sum(kits.map((k) => k.normal)));
  const store = STORES[kits[0].recipe.store];
  const slot = s.pickupSlot ?? store.slots[0];

  return (
    <div className="screen">
      <div className="h1">Basket</div>
      {kits.map((k) => (
        <div key={k.recipe.id} className="card mt16 row">
          <div style={{ fontSize: 40 }}>{k.recipe.emoji}</div>
          <div style={{ flex: 1 }}>
            <b>{k.recipe.name} kit</b>
            <div className="small">{k.ingredients.length} items · {STORES[k.recipe.store].short}</div>
          </div>
          <button className="small" onClick={() => d({ type: 'removeKit', recipeId: k.recipe.id })}>Remove</button>
        </div>
      ))}

      <div className="section-label">Pickup today at {store.short}</div>
      <div className="chips">
        {store.slots.map((t) => (
          <button key={t} className={`chip ${slot === t ? 'on' : ''}`} onClick={() => d({ type: 'slot', slot: t })}>{t}</button>
        ))}
      </div>

      <div className="card mt24">
        <div className="line"><span>Markdown items</span><span>{money(mdTotal)}</span></div>
        <div className="line"><span>Full-price items</span><span>{money(fullTotal)}</span></div>
        <div className="line green"><span>Bundle discount (10% off full-price)</span><span>−{money(bundle)}</span></div>
        <div className="line total"><span>Total</span><span>{money(total)}</span></div>
      </div>
      <div className="save-banner">🎉 You save {money(normal - total)}</div>
      <p className="small center mt8">Normally {money(normal)} at this store</p>

      <div className="sticky-cta">
        <button className="btn dark" onClick={() => { if (!s.pickupSlot) d({ type: 'slot', slot }); d({ type: 'pay' }); }}>
          Pay {money(total)}
        </button>
      </div>
    </div>
  );
}
