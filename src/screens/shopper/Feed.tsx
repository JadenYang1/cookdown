import { STORES } from '../../data/stores';
import { feed, money, type PricedRecipe } from '../../state/logic';
import { useApp } from '../../state/store';

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

export function Feed() {
  const { s, d } = useApp();
  const { recipes, basedOn } = feed(s);
  return (
    <div className="screen">
      <div className="row" style={{ alignItems: 'flex-end' }}>
        <div>
          <p className="small">{greeting()} 👋</p>
          <div className="h1">Tonight's deals</div>
        </div>
        <button aria-label="Settings" style={{ fontSize: 22, padding: 6 }} onClick={() => d({ type: 'view', view: { type: 'settings' } })}>⚙️</button>
      </div>
      {basedOn.length > 0 && (
        <div className="taste-banner">✨ Based on your taste: {basedOn.join(', ')}</div>
      )}
      {recipes.map((p) => <RecipeCard key={p.recipe.id} p={p} onOpen={() => d({ type: 'view', view: { type: 'recipe', id: p.recipe.id } })} />)}
      <p className="small center mt24">Prices update as stores mark items down.</p>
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
          <span className="save">saves {money(p.savings)}</span>
        </div>
        <div className="why">🔥 {p.why}</div>
      </div>
    </button>
  );
}
