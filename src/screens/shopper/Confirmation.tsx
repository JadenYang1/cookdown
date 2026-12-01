import { RECIPES } from '../../data/recipes';
import { STORES } from '../../data/stores';
import { money } from '../../state/logic';
import { useApp } from '../../state/store';

export function Confirmation({ orderId }: { orderId: string }) {
  const { s, d } = useApp();
  const order = s.orders.find((o) => o.id === orderId);
  if (!order) return null;
  const recipe = RECIPES.find((r) => r.id === order.recipeId)!;
  const store = STORES[order.store];
  return (
    <div className="screen">
      <div className="confirm-top">
        <div className="check">✓</div>
        <div className="h1">You're all set!</div>
        <p className="sub mt8">Paid {money(order.total)} · saved {money(order.saved)}</p>
      </div>
      <div className="code-box">
        <div className="small">Show this code at pickup</div>
        <div className="code">{order.code}</div>
        <div className="sub mt8"><b>{store.name}</b> · {order.slot}</div>
      </div>
      <div className="row">
        <div className="h2">{recipe.emoji} {recipe.name}</div>
        <span className="pill gray">{recipe.minutes} min</span>
      </div>
      <ol className="steps mt8">
        {recipe.steps.map((st, i) => <li key={i}>{st}</li>)}
      </ol>
      <button className="btn ghost mt16" onClick={() => d({ type: 'view', view: null })}>Back to deals</button>
    </div>
  );
}
