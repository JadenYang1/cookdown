import { CATEGORY_INFO, DEFAULT_RULES, type Category } from '../../data/rules';
import { MY_STORE } from '../../data/stores';
import { listing } from '../../state/logic';
import { useApp } from '../../state/store';

const CATS: Category[] = ['meat', 'dairy', 'bakery', 'packaged', 'produce'];

export function Rules() {
  const { s, d } = useApp();
  const live = s.inventory.filter((i) => i.store === MY_STORE && listing(s, i).live).length;
  const isDefault = JSON.stringify(s.rules) === JSON.stringify(DEFAULT_RULES);
  return (
    <div className="screen">
      <div className="h1">Discount rules</div>
      <p className="sub mt8">Set once. Cookdown lists and discounts items for you. <b>{live} items</b> are live right now.</p>

      <div className="card mt16" style={{ padding: '4px 16px' }}>
        {CATS.map((c) => {
          const r = s.rules.byCategory[c];
          const info = CATEGORY_INFO[c];
          return (
            <div key={c} className="rule">
              <div className="rule-head">
                <b>{info.emoji} {info.label}</b>
                <span className="small">{info.when(r)}</span>
              </div>
              {c !== 'produce' && (
                <div className="slider-row">
                  <label>Days before</label>
                  <input type="range" min={0} max={10} value={r.daysBefore}
                    onChange={(e) => d({ type: 'rule', category: c, field: 'daysBefore', value: +e.target.value })} />
                  <output>{r.daysBefore}d</output>
                </div>
              )}
              <div className="slider-row">
                <label>Discount</label>
                <input type="range" min={s.rules.minDiscount} max={80} step={5} value={Math.max(r.start, s.rules.minDiscount)}
                  onChange={(e) => d({ type: 'rule', category: c, field: 'start', value: +e.target.value })} />
                <output>{Math.max(r.start, s.rules.minDiscount)}%</output>
              </div>
              <div className="slider-row">
                <label>Last day</label>
                <input type="range" min={s.rules.minDiscount} max={90} step={5} value={Math.max(r.last, s.rules.minDiscount)}
                  onChange={(e) => d({ type: 'rule', category: c, field: 'last', value: +e.target.value })} />
                <output>{Math.max(r.last, s.rules.minDiscount)}%</output>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card mt16">
        <div className="rule-head"><b>Minimum discount</b><span className="small">Never list for less off</span></div>
        <div className="slider-row">
          <label>Minimum</label>
          <input type="range" min={0} max={50} step={5} value={s.rules.minDiscount}
            onChange={(e) => d({ type: 'minDiscount', value: +e.target.value })} />
          <output>{s.rules.minDiscount}%</output>
        </div>
      </div>
      {!isDefault && (
        <button className="btn ghost mt16" onClick={() => {
          (Object.keys(DEFAULT_RULES.byCategory) as Category[]).forEach((c) =>
            (['daysBefore', 'start', 'last'] as const).forEach((f) => d({ type: 'rule', category: c, field: f, value: DEFAULT_RULES.byCategory[c][f] })));
          d({ type: 'minDiscount', value: DEFAULT_RULES.minDiscount });
        }}>Reset to defaults</button>
      )}
    </div>
  );
}
