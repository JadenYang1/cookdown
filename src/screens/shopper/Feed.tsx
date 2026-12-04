import { useState } from 'react';
import { CUISINES, type Diet } from '../../data/recipes';
import { STORES } from '../../data/stores';
import { feed, money, perServing, searchRecipes, type PricedRecipe } from '../../state/logic';
import { useApp } from '../../state/store';

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

export function Feed() {
  const { s, d } = useApp();
  const { recipes, basedOn } = feed(s);
  const [q, setQ] = useState('');
  const [cuisines, setCuisines] = useState<string[]>([]);
  const [diets, setDiets] = useState<Diet[]>([]);
  const [maxMinutes, setMax] = useState<number | null>(null);
  const searching = !!q.trim() || cuisines.length > 0 || diets.length > 0 || maxMinutes !== null;
  const results = searching ? searchRecipes(s, { q, cuisines, diets, maxMinutes }) : [];
  const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const open = (id: string) => d({ type: 'view', view: { type: 'recipe', id } });
  return (
    <div className="screen">
      <div className="row" style={{ alignItems: 'flex-end' }}>
        <div>
          <p className="small">{greeting()} 👋</p>
          <div className="h1">Tonight's deals</div>
        </div>
        <button aria-label="Settings" style={{ fontSize: 22, padding: 6 }} onClick={() => d({ type: 'view', view: { type: 'settings' } })}>⚙️</button>
      </div>
      <div className="search">
        <span>🔍</span>
        <input type="search" placeholder="Search dishes or ingredients" value={q} onChange={(e) => setQ(e.target.value)} />
        {searching && <button className="small" onClick={() => { setQ(''); setCuisines([]); setDiets([]); setMax(null); }}>Clear</button>}
      </div>
      <div className="hscroll">
        {CUISINES.map((c) => (
          <button key={c} className={`chip sm ${cuisines.includes(c) ? 'on' : ''}`} onClick={() => setCuisines(toggle(cuisines, c))}>{c}</button>
        ))}
      </div>
      <div className="hscroll">
        {(['Vegetarian', 'Gluten-free', 'No pork', 'No nuts'] as Diet[]).map((x) => (
          <button key={x} className={`chip sm ${diets.includes(x) ? 'on' : ''}`} onClick={() => setDiets(toggle(diets, x))}>{x}</button>
        ))}
        {[15, 20, 30].map((m) => (
          <button key={m} className={`chip sm ${maxMinutes === m ? 'on' : ''}`} onClick={() => setMax(maxMinutes === m ? null : m)}>≤ {m} min</button>
        ))}
      </div>
      {searching ? (
        <>
          <p className="small mt12">{results.length} recipe{results.length === 1 ? '' : 's'} · deals first</p>
          {results.map((p) => <RecipeCard key={p.recipe.id} p={p} onOpen={() => open(p.recipe.id)} />)}
          {results.length === 0 && <div className="empty"><div className="e">🥄</div>Nothing matches yet. Try fewer filters.</div>}
        </>
      ) : (
        <>
          {basedOn.length > 0 && (
            <div className="taste-banner">✨ Based on your taste: {basedOn.join(', ')}</div>
          )}
          {recipes.map((p) => <RecipeCard key={p.recipe.id} p={p} onOpen={() => open(p.recipe.id)} />)}
          <p className="small center mt24">Search above for all 60+ recipes.</p>
        </>
      )}
    </div>
  );
}

export function RecipeCard({ p, onOpen }: { p: PricedRecipe; onOpen: () => void }) {
  const store = STORES[p.recipe.store];
  return (
    <button className={`recipe-card ${p.isNew ? 'is-new' : ''}`} onClick={onOpen}>
      {p.isNew && <span className="pill new new-tag">✨ New</span>}
      <div className="thumb">{p.recipe.emoji}</div>
      <div className="body">
        <div className="name">{p.recipe.name}</div>
        <div className="meta">{p.recipe.cuisine} · {p.recipe.minutes} min · {store.short} {store.distance}</div>
        <div className="price-row">
          <span className="price">{money(p.kit)}</span>
          {p.savings > 0.05 && <span className="save">saves {money(p.savings)}</span>}
        </div>
        <div className="serving">🍴 Serves {p.recipe.serves} · <b>{perServing(p.kit, p.recipe.serves)}</b> a serving</div>
        {p.why ? <div className="why">🏷️ {p.why}</div> : <div className="meta">No markdowns today · bundle price</div>}
      </div>
    </button>
  );
}
