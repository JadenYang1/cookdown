import { RECIPES } from '../../data/recipes';
import { STEPS } from '../../data/steps';
import { STORES } from '../../data/stores';
import { money, perServing } from '../../state/logic';
import { useApp } from '../../state/store';

export function Confirmation({ orderId }: { orderId: string }) {
  const { s, d } = useApp();
  const order = s.orders.find((o) => o.id === orderId);
  if (!order) return null;
  const recipes = order.recipeIds.map((id) => RECIPES.find((r) => r.id === id)!);
  const servings = recipes.reduce((n, r) => n + r.serves, 0);
  return (
    <div className="screen">
      <div className="confirm-top">
        <div className="check">✓</div>
        <div className="h1">You're all set!</div>
        <p className="sub mt8">Paid {money(order.total)} · saved {money(order.saved)}</p>
        {servings > 0 && <p className="serving mt8" style={{ justifyContent: 'center' }}>🍴 {servings} servings · <b>{perServing(order.total, servings)}</b> a serving</p>}
      </div>
      <div className="code-box">
        <div className="small">Show this code at pickup</div>
        <div className="code">{order.code}</div>
        <div className="sub mt8">
          <b>{order.stores.map((id) => STORES[id].name).join(' + ')}</b> · {order.slot}
        </div>
        <div className="small mt8">{order.itemCount} items bagged and waiting · added to your fridge 🧊</div>
      </div>
      {recipes.map((r) => (
        <div key={r.id} className="card mt12">
          <div className="row">
            <div className="h2">{r.emoji} {r.name}</div>
            <span className="pill gray">{r.minutes} min</span>
          </div>
          <ol className="steps mt8">
            {(STEPS[r.id] ?? []).map((st, i) => <li key={i}><span><b>{st.title}.</b> {st.text}</span></li>)}
          </ol>
          <button className="btn mt8" onClick={() => d({ type: 'view', view: { type: 'cook', id: r.id, key: `${order.id}:${r.id}`, from: 'fridge' } })}>👩‍🍳 Cook now</button>
        </div>
      ))}
      <button className="btn ghost mt16" onClick={() => d({ type: 'shopperTab', tab: 'fridge' })}>Go to my fridge</button>
    </div>
  );
}
