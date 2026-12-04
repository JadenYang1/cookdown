import { useState } from 'react';
import { RECIPES } from '../../data/recipes';
import { STEPS } from '../../data/steps';
import { STORES } from '../../data/stores';
import { fmtDate, money, perServing, priceRecipe, round2, sum, type PricedIngredient } from '../../state/logic';
import { useApp } from '../../state/store';

export function RecipePage({ id }: { id: string }) {
  const { s, d } = useApp();
  const recipe = RECIPES.find((r) => r.id === id)!;
  const p = priceRecipe(s, recipe);
  const store = STORES[recipe.store];
  const inBasket = s.basket.find((l) => l.kind === 'kit' && l.recipeId === id);
  const [skip, setSkip] = useState<string[]>(inBasket && inBasket.kind === 'kit' ? inBasket.skip : []);
  const toggle = (pid: string) => setSkip(skip.includes(pid) ? skip.filter((x) => x !== pid) : [...skip, pid]);

  const md = p.markdown.filter((i) => !skip.includes(i.productId));
  const full = p.fullPrice.filter((i) => !skip.includes(i.productId));
  const count = md.length + full.length;
  const isFull = skip.length === 0;
  const price = round2(sum(md.map((i) => i.price)) + sum(full.map((i) => i.full)) * 0.9);
  const normal = round2(sum([...md, ...full].map((i) => i.full)));
  const steps = STEPS[id] ?? recipe.steps.map((t) => ({ title: t, text: '' }));

  return (
    <div className="screen">
      <button className="back" onClick={() => d({ type: 'view', view: null })}>‹ Back</button>
      <div className="recipe-hero">
        {p.isNew && <span className="pill new">✨ New</span>}
        {recipe.emoji}
      </div>
      <div className="h1 mt16">{recipe.name}</div>
      <p className="sub mt8">{recipe.cuisine} · {recipe.minutes} min · serves {recipe.serves} · {store.name}</p>
      {p.why && <div className="why-box"><span>🏷️</span><span>Markdown deal: {p.why}. Same quality, priced to sell today.</span></div>}

      {p.markdown.length > 0 && (<>
      <div className="row" style={{ marginTop: 22 }}>
        <div className="section-label" style={{ margin: 0 }}>On markdown</div>
        <span className="small">Tap to skip what you have</span>
      </div>
      <div className="group md mt8">
        {p.markdown.map((i) => <Ing key={i.productId} i={i} md />)}
      </div>

      </>)}
      <div className="section-label">Full price from the same store</div>
      <div className="group">
        {p.fullPrice.map((i) => <Ing key={i.productId} i={i} />)}
      </div>

      <div className="kit-total">
        <div>
          <div className="small">{isFull ? 'Full kit' : `${count} of ${recipe.ingredients.length} items`} · incl. bundle deal</div>
          <div className="big">{money(price)}</div>
          <div className="serving">🍴 Serves {recipe.serves} · <b>{perServing(price, recipe.serves)}</b> a serving</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="small">normally <s>{money(normal)}</s></div>
          <div className="pill green mt8">You save {money(normal - price)}</div>
        </div>
      </div>

      <div className="mt12">
        <button className="btn" disabled={count === 0} onClick={() => d({ type: 'addKit', recipeId: id, skip })}>
          {inBasket ? 'Update basket' : isFull ? 'Add full kit' : `Add ${count} item${count === 1 ? '' : 's'}`} · {money(price)} for {recipe.serves}
        </button>
      </div>

      <div className="row" style={{ marginTop: 26 }}>
        <div className="section-label" style={{ margin: 0 }}>How to cook</div>
        <span className="small">{steps.length} steps · {recipe.minutes} min</span>
      </div>
      <ol className="steps mt8">
        {steps.map((st, k) => (
          <li key={k}><span><b>{st.title}.</b> {st.text}</span></li>
        ))}
      </ol>
      <button className="btn ghost mt12" onClick={() => d({ type: 'view', view: { type: 'cook', id } })}>👩‍🍳 Start cook mode</button>

    </div>
  );

  function Ing({ i, md: isMd }: { i: PricedIngredient; md?: boolean }) {
    const left = i.expiryDay !== undefined ? i.expiryDay - s.day : null;
    const off = skip.includes(i.productId);
    return (
      <button className={`ing pick ${off ? 'off' : ''}`} onClick={() => toggle(i.productId)}>
        <span className={`tick ${off ? '' : 'on'}`}>{off ? '' : '✓'}</span>
        <div className="e">{i.emoji}</div>
        <div className="n">
          <b>{i.name}</b>
          <span>{off ? 'Skipped · I have this' : <>{i.qty}{isMd && left !== null ? ` · best by ${fmtDate(s, i.expiryDay!)}` : ''}</>}</span>
        </div>
        <div className="pr">
          {isMd ? <><s>{money(i.full)}</s>{money(i.price)}<span className="off">−{i.discount}%</span></> : money(i.full)}
        </div>
      </button>
    );
  }
}
