import { useApp } from '../state/store';
import { DemoMenu } from './DemoMenu';

export function TopBar() {
  const { s, d } = useApp();
  return (
    <header className="topbar">
      <div className="logo">
        <span className="mark">🍳</span>
        <span>Cookdown</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <DemoMenu />
      <div className="mode-toggle" role="tablist" aria-label="Mode">
        <button className={s.mode === 'shopper' ? 'on' : ''} onClick={() => d({ type: 'mode', mode: 'shopper' })}>Shopper</button>
        <button className={s.mode === 'store' ? 'on' : ''} onClick={() => d({ type: 'mode', mode: 'store' })}>Store</button>
      </div>
      </div>
    </header>
  );
}
