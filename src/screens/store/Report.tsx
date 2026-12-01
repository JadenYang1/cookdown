import { BarChart } from '../../components/BarChart';
import { MY_STORE, STORES } from '../../data/stores';
import { dateFor } from '../../state/logic';
import { useApp } from '../../state/store';

export function Report() {
  const { s } = useApp();
  const r = s.report;
  const labels = r.week.map((_, i) => dateFor(s, s.day - 6 + i).toLocaleDateString('en-US', { weekday: 'short' }));
  return (
    <div className="screen">
      <p className="small">{STORES[MY_STORE].name} · last 7 days</p>
      <div className="h1">Report</div>
      <div className="stats mt16">
        <div className="stat hero">
          <div className="v">${Math.round(r.recovered).toLocaleString('en-US')}</div>
          <div className="l">Revenue recovered from expiring stock</div>
        </div>
        <div className="stat"><div className="v">+{r.fullPriceItems}</div><div className="l">Extra full-price items sold</div></div>
        <div className="stat"><div className="v">{Math.round(r.lbsSaved)} lb</div><div className="l">Food saved from waste</div></div>
        <div className="stat"><div className="v">{Math.round(r.lbsDonated)} lb</div><div className="l">Food donated · SB 1383 records ✓</div></div>
        <div className="stat"><div className="v">0 min</div><div className="l">Staff time spent listing</div></div>
      </div>
      <div className="section-label">Revenue recovered per day</div>
      <div className="card"><BarChart values={r.week} labels={labels} /></div>
    </div>
  );
}
