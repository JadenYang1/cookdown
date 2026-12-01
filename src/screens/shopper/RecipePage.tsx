import { RECIPES } from '../../data/recipes';
import { STORES } from '../../data/stores';
import { fmtDate, money, priceRecipe, relDay, type PricedIngredient } from '../../state/logic';
import { useApp } from '../../state/store';

export function RecipePage({ id }: { id: string }) {
  const { s, d } = useApp();
  const recipe = RECIPES.find((r) => r.id === id)!;
  const p = priceRecipe(s, recipe);
  const store = STORES[recipe.store];
  const inBasket = s.basket.includes(id);
  return (
    <div className="screen">
      <button className="back" onClick={() => d({ type: 'view', view: null })}>‹ Back</button>
      <div className="recipe-hero">
        {p.isNew && <span className="pill new">✨ New</span>}
        {recipe.emoji}
      </div>
      <div className="h1 mt16">{recipe.name}</div>
      <p className="sub mt8">{recipe.cuisine} · {recipe.minutes} min · serves {recipe.serves} · {store.name}</p>
      {p.why && <div className="why-box"><span>🔥</span><span>Cheap because {p.why[0].toLowerCase() + p.why.slice(1)}</span></div>}

      <div className="section-label">On markdown</div>
      <div className="group md">
        {p.markdown.map((i) => <Ing key={i.productId} i={i} md />)}
      </div>

      <div className="section-label">Full price from the same store</div>
      <div className="group">
        {p.fullPrice.map((i) => <Ing key={i.productId} i={i} />)}
      </div>

      <div className="kit-total">
        <div>
          <div className="small">Full kit · incl. bundle deal</div>
          <div className="big">{money(p.kit)}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="small">normally <s>{money(p.normal)}</s></div>
          <div className="pill green mt8">You save {money(p.savings)}</div>
        </div>
      </div>

      <div className="sticky-cta">
        {inBasket ? (
          <button className="btn ghost" onClick={() => d({ type: 'shopperTab', tab: 'basket' })}>✓ In your basket · View</button>
        ) : (
          <button className="btn" onClick={() => d({ type: 'addKit', recipeId: id })}>Add full kit · {money(p.kit)}</button>
        )}
      </div>
    </div>
  );

  function Ing({ i, md }: { i: PricedIngredient; md?: boolean }) {
    const left = i.expiryDay !== undefined ? i.expiryDay - s.day : null;
    return (
      <div className="ing">
        <div className="e">{i.emoji}</div>
        <div className="n">
          <b>{i.name}</b>
          <span>{i.qty}{md && left !== null ? ` · ${left === 0 ? 'last day' : `expires ${relDay(left)}`} (${fmtDate(s, i.expiryDay!)})` : ''}</span>
        </div>
        <div className="pr">
          {md ? <><s>{money(i.full)}</s>{money(i.price)}<span className="off">−{i.discount}%</span></> : money(i.full)}
        </div>
      </div>
    );
  }
}
