import { useState } from 'react';
import { Scanner } from '../../components/Scanner';
import { PRODUCTS } from '../../data/products';
import { RECIPES } from '../../data/recipes';
import { STORES } from '../../data/stores';
import { fmtDate, fridgeSuggestions, lookupBarcode, money } from '../../state/logic';
import { useApp } from '../../state/store';

const QUICK_ADD = ['milk', 'eggs', 'yogurt', 'tofu', 'chicken', 'spinach', 'cheese', 'tomatoes', 'bellpepper', 'carrot', 'mushrooms', 'butter', 'lemon', 'avocado', 'broccoli', 'potato'];

export function Fridge() {
  const { s, d } = useApp();
  const [adding, setAdding] = useState<null | 'pick' | 'scan'>(null);
  const [q, setQ] = useState('');

  const ready = s.orders.flatMap((o) =>
    o.recipeIds.filter((rid) => !s.cooked.includes(`${o.id}:${rid}`)).map((rid) => ({ key: `${o.id}:${rid}`, recipe: RECIPES.find((r) => r.id === rid)! })),
  );
  const picks = fridgeSuggestions(s);
  const items = [...s.fridge].sort((a, b) => a.expiryDay - b.expiryDay);
  const expiring = items.filter((f) => f.from !== 'pantry' && f.expiryDay - s.day <= 1);
  const matches = q.trim()
    ? Object.values(PRODUCTS).filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 12)
    : QUICK_ADD.map((id) => PRODUCTS[id]);

  function badge(left: number) {
    if (left < 0) return <span className="pill gray">Expired</span>;
    if (left === 0) return <span className="pill red">Use today</span>;
    if (left === 1) return <span className="pill red">Expires tomorrow</span>;
    if (left <= 3) return <span className="pill yellow">{left} days left</span>;
    return <span className="pill green">{left > 60 ? 'Pantry' : `${left} days`}</span>;
  }

  return (
    <div className="screen">
      <div className="h1">My fridge</div>
      <p className="sub mt8">What you have, what to cook, and what to use first.</p>

      {expiring.length > 0 && (
        <div className="why-box">
          <span>⏰</span>
          <span>Use soon: {expiring.map((f) => PRODUCTS[f.productId].name).join(', ')}</span>
        </div>
      )}

      {ready.length > 0 && (
        <>
          <div className="section-label">Ready to cook · from your orders</div>
          {ready.map(({ key, recipe }) => (
            <div key={key} className="card mt8 row">
              <div style={{ fontSize: 38 }}>{recipe.emoji}</div>
              <div style={{ flex: 1 }}><b>{recipe.name}</b><div className="small">{recipe.minutes} min · all ingredients bought</div></div>
              <button className="btn sm" style={{ width: 'auto', padding: '0 14px' }} onClick={() => d({ type: 'view', view: { type: 'cook', id: recipe.id, key, from: 'fridge' } })}>Cook</button>
            </div>
          ))}
        </>
      )}

      <div className="section-label">✨ AI picks · cook from your fridge</div>
      {picks.length === 0 && <p className="small">Add a few things to your fridge and we'll suggest meals.</p>}
      {picks.map((p) => (
        <div key={p.recipe.id} className="card mt8">
          <div className="row" style={{ alignItems: 'flex-start' }}>
            <button style={{ fontSize: 38, textAlign: 'left' }} onClick={() => d({ type: 'view', view: { type: 'recipe', id: p.recipe.id } })}>{p.recipe.emoji}</button>
            <div style={{ flex: 1 }}>
              <b>{p.recipe.name}</b>
              <div className="small">{p.recipe.cuisine} · {p.recipe.minutes} min</div>
              <div className="have-bar mt8"><span style={{ width: `${(p.have.length / (p.have.length + p.missing.length)) * 100}%` }} /></div>
              <div className="small mt8">
                You have {p.have.length}/{p.have.length + p.missing.length}
                {p.missing.length > 0 && <> · need {p.missing.map((m) => PRODUCTS[m].name.toLowerCase()).join(', ')}</>}
              </div>
              {p.rescues && <div className="ai-note">♻️ Uses your {p.rescues.toLowerCase()} before it goes off</div>}
            </div>
          </div>
          <div className="row mt12" style={{ gap: 8 }}>
            {p.missing.length > 0 ? (
              <>
                <button className="btn sm" onClick={() => d({ type: 'addItems', store: p.recipe.store, productIds: p.missing })}>
                  Add {p.missing.length} item{p.missing.length === 1 ? '' : 's'} · {money(p.missingCost)}
                </button>
                <button className="btn sm ghost" style={{ width: 'auto', padding: '0 14px' }} onClick={() => d({ type: 'view', view: { type: 'cook', id: p.recipe.id, from: 'fridge' } })}>Cook</button>
              </>
            ) : (
              <button className="btn sm" onClick={() => d({ type: 'view', view: { type: 'cook', id: p.recipe.id, from: 'fridge' } })}>👩‍🍳 Start cooking</button>
            )}
          </div>
          {p.missing.length > 0 && <div className="small mt8">Missing items from {STORES[p.recipe.store].short}, ready for pickup</div>}
        </div>
      ))}

      <div className="row" style={{ marginTop: 24 }}>
        <div className="section-label" style={{ margin: 0 }}>In your fridge ({items.length})</div>
        <button className="link" onClick={() => setAdding(adding ? null : 'pick')}>{adding ? 'Done' : '+ Add item'}</button>
      </div>

      {adding && (
        <div className="card mt8">
          <div className="row">
            <div className="search" style={{ flex: 1, margin: 0 }}>
              <span>🔍</span>
              <input type="search" placeholder="Search groceries" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <button className="btn sm ghost" style={{ width: 'auto', padding: '0 12px', flex: 'none' }} onClick={() => setAdding(adding === 'scan' ? 'pick' : 'scan')}>
              {adding === 'scan' ? 'Close' : '▦ Scan'}
            </button>
          </div>
          {adding === 'scan' && (
            <div className="mt12">
              <Scanner onDetect={(code) => {
                const pid = lookupBarcode(code, s.pairings);
                if (pid) { d({ type: 'fridgeAdd', productId: pid }); setAdding('pick'); }
                else d({ type: 'toast', text: "Not in this demo's catalog" });
              }} />
            </div>
          )}
          <div className="chips mt12">
            {matches.map((p) => (
              <button key={p.id} className="chip sm" onClick={() => d({ type: 'fridgeAdd', productId: p.id })}>{p.emoji} {p.name}</button>
            ))}
          </div>
        </div>
      )}

      {items.map((f) => {
        const p = PRODUCTS[f.productId];
        const left = f.expiryDay - s.day;
        return (
          <div key={f.id} className={`inv ${left < 0 ? 'donated' : ''}`}>
            <span className="e">{p.emoji}</span>
            <div className="n">
              <b>{p.name}{f.qty > 1 ? ` × ${f.qty}` : ''}</b>
              <span>{f.from === 'pantry' ? 'Pantry staple' : `${f.from === 'cookdown' ? 'From Cookdown' : 'Added by you'} · use by ${fmtDate(s, f.expiryDay)}`}</span>
            </div>
            <div className="r">
              {badge(left)}
              <div style={{ display: 'flex', gap: 6 }}>
                <button className="flag-btn" onClick={() => d({ type: 'fridgeQty', id: f.id, delta: -1 })}>{f.qty > 1 ? 'Use 1' : 'Used up'}</button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
