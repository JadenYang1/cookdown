import { useState } from 'react';
import { Scanner } from '../../components/Scanner';
import { LIVE_SCAN_BARCODES } from '../../data/barcodes';
import { PRODUCTS } from '../../data/products';
import { useApp } from '../../state/store';

type Key = keyof typeof LIVE_SCAN_BARCODES;
const KEYS = Object.keys(LIVE_SCAN_BARCODES) as Key[];

export function PairProducts() {
  const { s, d } = useApp();
  const [active, setActive] = useState<Key | null>(null);
  const [typed, setTyped] = useState('');

  function pair(code: string) {
    if (!active) return;
    d({ type: 'pair', productId: active, code: code.replace(/\s/g, '') });
    d({ type: 'toast', text: `Paired ${PRODUCTS[active].name}` });
    setActive(null);
    setTyped('');
  }

  return (
    <div className="screen">
      <button className="back" onClick={() => d({ type: 'storeView', view: null })}>‹ Back</button>
      <div className="h1">Pair scan products</div>
      <p className="sub mt8">Scan the real products you'll bring to the pitch. Pairings stay on this phone, even after a demo reset.</p>

      {active && (
        <div className="mt16">
          <div className="h2 mb8">Scan the {PRODUCTS[active].name.toLowerCase()}</div>
          <div className="mt12"><Scanner onDetect={pair} /></div>
          <form className="manual" onSubmit={(e) => { e.preventDefault(); if (typed.trim()) pair(typed); }}>
            <input inputMode="numeric" placeholder="Or type its barcode" value={typed} onChange={(e) => setTyped(e.target.value)} />
            <button className="btn sm" style={{ width: 80 }} type="submit">Save</button>
          </form>
          <button className="link" style={{ display: 'block', margin: '14px auto' }} onClick={() => setActive(null)}>Cancel</button>
        </div>
      )}

      {!active && (
        <div className="card mt16" style={{ padding: '4px 16px' }}>
          {KEYS.map((k) => {
            const paired = s.pairings[k];
            return (
              <div key={k} className="ing">
                <div className="e">{PRODUCTS[k].emoji}</div>
                <div className="n">
                  <b>{PRODUCTS[k].name}</b>
                  <span>{paired ? `Paired · ${paired}` : `Built-in · ${LIVE_SCAN_BARCODES[k].join(', ')}`}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}>
                  <button className="flag-btn" onClick={() => setActive(k)}>{paired ? 'Re-scan' : 'Scan to pair'}</button>
                  {paired && <button className="small" onClick={() => d({ type: 'pair', productId: k, code: null })}>Clear</button>}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
