import { BarChart } from '../../components/BarChart';
import { dateFor, money, round2, sum } from '../../state/logic';
import { useApp } from '../../state/store';

export function Impact() {
  const { s } = useApp();
  const saved = round2(sum(s.orders.map((o) => o.saved)));
  const lbs = round2(sum(s.orders.map((o) => o.lbs)));
  const days = new Set(s.orders.map((o) => o.day));
  let streak = 0;
  for (let k = s.day; days.has(k); k--) streak++;
  // Last 7 days of savings, ending today.
  const vals = Array.from({ length: 7 }, (_, i) => {
    const day = s.day - 6 + i;
    return round2(sum(s.orders.filter((o) => o.day === day).map((o) => o.saved)));
  });
  const labels = Array.from({ length: 7 }, (_, i) =>
    dateFor(s, s.day - 6 + i).toLocaleDateString('en-US', { weekday: 'narrow' }),
  );
  return (
    <div className="screen">
      <div className="h1">Your impact</div>
      <div className="stats mt16">
        <div className="stat hero"><div className="v">{money(saved)}</div><div className="l">Money saved</div></div>
        <div className="stat"><div className="v">{lbs} lb</div><div className="l">Food saved from waste</div></div>
        <div className="stat"><div className="v">🔥 {streak}</div><div className="l">Day cooking streak</div></div>
      </div>
      <div className="section-label">Saved this week</div>
      <div className="card">
        <BarChart values={vals} labels={labels} />
      </div>
      {s.orders.length === 0 && <p className="small center mt16">Buy your first kit to start your streak.</p>}
    </div>
  );
}
