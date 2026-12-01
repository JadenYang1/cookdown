import { useApp } from '../../state/store';

export function Settings() {
  const { d } = useApp();
  return (
    <div className="screen">
      <button className="back" onClick={() => d({ type: 'view', view: null })}>‹ Back</button>
      <div className="h1">Settings</div>
      <div className="card mt16">
        <button className="demo-item" onClick={() => d({ type: 'restartOnboarding' })}>
          <span className="num">↺</span><span><b>Restart onboarding</b><span>Swipe your tastes again</span></span>
        </button>
        <button className="demo-item" onClick={() => { d({ type: 'mode', mode: 'store' }); d({ type: 'storeView', view: 'pair' }); }}>
          <span className="num">▦</span><span><b>Pair scan products</b><span>Teach the demo your real milk, yogurt, tofu and eggs</span></span>
        </button>
        <button className="demo-item" style={{ borderBottom: 0 }} onClick={() => d({ type: 'demo', n: 0 })}>
          <span className="num">⟲</span><span><b>Reset demo data</b><span>Fresh inventory, empty basket</span></span>
        </button>
      </div>
    </div>
  );
}
