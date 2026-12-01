import { useEffect, useState } from 'react';
import { RECIPES } from '../../data/recipes';
import { STEPS } from '../../data/steps';
import { PRODUCTS } from '../../data/products';
import { fridgeHas } from '../../state/logic';
import { useApp } from '../../state/store';

export function CookMode({ id, cookKey, from }: { id: string; cookKey?: string; from?: 'fridge' | 'recipe' }) {
  const { s, d } = useApp();
  const recipe = RECIPES.find((r) => r.id === id)!;
  const steps = STEPS[id] ?? [];
  const [i, setI] = useState(0);
  const [left, setLeft] = useState<number | null>(null);
  const step = steps[i];
  const done = i >= steps.length;
  const inFridge = [...new Set(recipe.ingredients.map((x) => x.p))].filter((p) => fridgeHas(s, p));
  const [use, setUse] = useState<string[]>(inFridge.filter((p) => PRODUCTS[p].category !== 'packaged'));
  const exit = () => (from === 'fridge' ? d({ type: 'shopperTab', tab: 'fridge' }) : d({ type: 'view', view: { type: 'recipe', id } }));

  useEffect(() => setLeft(null), [i]);
  useEffect(() => {
    if (left === null || left <= 0) return;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  // Keep the screen awake while cooking, where supported.
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let lock: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (navigator as any).wakeLock?.request('screen').then((l: any) => (lock = l)).catch(() => {});
    return () => { lock?.release?.(); };
  }, []);

  const mmss = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;

  return (
    <div className="screen cook">
      <div className="row">
        <button className="back" onClick={exit}>✕ Exit</button>
        <span className="small">{recipe.emoji} {recipe.name}</span>
      </div>
      <div className="cook-progress">
        {steps.map((_, k) => <span key={k} className={k <= i ? 'on' : ''} />)}
      </div>
      {done ? (
        <div className="cook-body center">
          <div style={{ fontSize: 90 }}>🎉</div>
          <div className="h1 mt16">Dinner's ready!</div>
          <p className="sub mt8">Enjoy your {recipe.name.toLowerCase()}. You just rescued food from the bin.</p>
          {inFridge.length > 0 && (
            <div className="card fridge-use">
              <b>What did you use up?</b>
              <div className="small mt8">We'll take these out of your fridge.</div>
              {inFridge.map((p) => (
                <button key={p} className="ing pick" onClick={() => setUse(use.includes(p) ? use.filter((x) => x !== p) : [...use, p])}>
                  <span className={`tick ${use.includes(p) ? 'on' : ''}`}>{use.includes(p) ? '✓' : ''}</span>
                  <div className="e">{PRODUCTS[p].emoji}</div>
                  <div className="n"><b>{PRODUCTS[p].name}</b></div>
                </button>
              ))}
            </div>
          )}
          <button className="btn mt16" onClick={() => d({ type: 'cookDone', recipeId: id, key: cookKey, use })}>
            {inFridge.length ? 'Update my fridge' : 'Done'}
          </button>
        </div>
      ) : (
        <div className="cook-body" key={i}>
          <div className="small">Step {i + 1} of {steps.length}</div>
          <div className="cook-title">{step.title}</div>
          <p className="cook-text">{step.text}</p>
          {step.tip && <div className="cook-tip">💡 {step.tip}</div>}
          {step.min && (
            <button className={`timer ${left === 0 ? 'ring' : ''}`} onClick={() => setLeft(left === null ? step.min! * 60 : null)}>
              ⏱ {left === null ? `Start ${step.min} min timer` : left === 0 ? "Time's up!" : mmss(left)}
            </button>
          )}
        </div>
      )}
      {!done && (
        <div className="cook-nav">
          <button className="btn ghost" disabled={i === 0} onClick={() => setI(i - 1)}>‹ Back</button>
          <button className="btn" onClick={() => setI(i + 1)}>{i === steps.length - 1 ? 'Done' : 'Next ›'}</button>
        </div>
      )}
    </div>
  );
}
