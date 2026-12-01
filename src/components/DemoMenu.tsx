import { useState } from 'react';
import { useApp } from '../state/store';

const DEMOS = [
  { n: 1, title: 'Shopper setup', sub: 'Welcome, swipe, quick picks, feed' },
  { n: 2, title: 'Buy a recipe kit', sub: 'Recipe, full kit, basket, pickup code' },
  { n: 3, title: 'Live scan a delivery', sub: 'Store mode, camera ready' },
  { n: 4, title: 'Automatic listing', sub: 'Milk already received; tap Simulate tomorrow' },
] as const;

export function DemoMenu() {
  const { d } = useApp();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="demo-fab" aria-label="Demo menu" onClick={() => setOpen(true)}>▶</button>
      {open && (
        <div className="overlay" onClick={() => setOpen(false)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <div className="grab" />
            <div className="h2">Jump to a demo</div>
            <p className="small mt8">Each one resets the mock data so it starts fresh.</p>
            <div className="mt12">
              {DEMOS.map((x) => (
                <button key={x.n} className="demo-item" onClick={() => { d({ type: 'demo', n: x.n }); setOpen(false); }}>
                  <span className="num">{x.n}</span>
                  <span><b>{x.title}</b><span>{x.sub}</span></span>
                </button>
              ))}
            </div>
            <button className="btn ghost mt16" onClick={() => { d({ type: 'demo', n: 0 }); setOpen(false); }}>↺ Reset everything</button>
          </div>
        </div>
      )}
    </>
  );
}
