import type { Diet } from '../../data/recipes';
import { useApp } from '../../state/store';

const DIETS: Diet[] = ['Vegetarian', 'No pork', 'No nuts', 'Gluten-free'];
const TIMES = [
  { v: 15, label: '15 min' },
  { v: 30, label: '30 min' },
  { v: 45, label: '45+ min' },
];

export function QuickPicks() {
  const { s, d } = useApp();
  const { diets, maxMinutes } = s.profile;
  const toggle = (x: Diet) =>
    d({ type: 'profile', profile: { diets: diets.includes(x) ? diets.filter((y) => y !== x) : [...diets, x] } });
  return (
    <div className="swipe-wrap">
      <div className="progress-dots">{[0, 1, 2].map((k) => <span key={k} className={k <= 1 ? 'on' : ''} />)}</div>
      <div className="h2 center">Quick picks</div>
      <p className="small center mt8">Optional. You can change these later.</p>
      <div className="section-label">Diet</div>
      <div className="chips">
        {DIETS.map((x) => (
          <button key={x} className={`chip ${diets.includes(x) ? 'on' : ''}`} onClick={() => toggle(x)}>
            {diets.includes(x) ? '✓ ' : ''}{x}
          </button>
        ))}
      </div>
      <div className="section-label">Time to cook</div>
      <div className="chips">
        {TIMES.map((t) => (
          <button key={t.v} className={`chip ${maxMinutes === t.v ? 'on' : ''}`} onClick={() => d({ type: 'profile', profile: { maxMinutes: t.v } })}>
            {t.label}
          </button>
        ))}
      </div>
      <div style={{ flex: 1 }} />
      <button className="btn mt24" onClick={() => d({ type: 'onboardStep', step: 'loading' })}>Show my meals</button>
    </div>
  );
}
