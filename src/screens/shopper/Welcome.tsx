import { useApp } from '../../state/store';

export function Welcome() {
  const { d } = useApp();
  return (
    <div className="welcome">
      <div className="hero">
        <div className="bigmark">🍳</div>
        <div className="h1">Cook more.<br />Spend less.<br />Waste nothing.</div>
        <p className="sub">Recipes built from groceries on markdown at stores near you.</p>
        <div className="floaters">🥬🍗🧀🍞</div>
      </div>
      <button className="btn" onClick={() => d({ type: 'onboardStep', step: 'swipe' })}>Get started</button>
    </div>
  );
}
