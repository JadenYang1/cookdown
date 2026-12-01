import { useEffect, useState } from 'react';
import { Scanner } from '../../components/Scanner';
import { PRODUCTS } from '../../data/products';
import { LIVE_SCAN_BARCODES } from '../../data/barcodes';
import { MY_STORE, STORES } from '../../data/stores';
import { categoryLabel, fmtDate, lookupBarcode } from '../../state/logic';
import { useApp } from '../../state/store';

type Phase = { t: 'idle' } | { t: 'camera' } | { t: 'reading'; productId: string } | { t: 'result'; productId: string } | { t: 'unknown'; code: string };

export function Scan() {
  const { s, d } = useApp();
  const [phase, setPhase] = useState<Phase>({ t: 'idle' });
  const [cases, setCases] = useState(2);
  const [perCase, setPerCase] = useState(12);
  const qty = cases * perCase;
  const resetQty = () => { setCases(2); setPerCase(12); };
  const [manual, setManual] = useState('');
  const [showShortcuts, setShowShortcuts] = useState(false);

  function handle(code: string) {
    const productId = lookupBarcode(code, s.pairings);
    if (!productId) return setPhase({ t: 'unknown', code });
    resetQty();
    setPhase({ t: 'reading', productId });
  }

  useEffect(() => {
    if (phase.t !== 'reading') return;
    const t = setTimeout(() => setPhase({ t: 'result', productId: phase.productId }), 1300);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase.t === 'idle' || phase.t === 'camera') return;
    const t = setTimeout(() => document.querySelector('.sheet-card')?.scrollIntoView({ behavior: 'smooth', block: 'end' }), 60);
    return () => clearTimeout(t);
  }, [phase.t]);

  const cameraOn = phase.t === 'camera' || phase.t === 'reading' || phase.t === 'result' || phase.t === 'unknown';

  return (
    <div className="screen">
      <p className="small">{STORES[MY_STORE].name}</p>
      <div className="h1">Receive delivery</div>
      <p className="sub mt8">Scan one item per product, then set how many came in. Cookdown reads the date and handles the markdown.</p>

      <div className={`mt16 ${phase.t === 'camera' ? '' : 'compact'}`}>
        {cameraOn ? (
          <Scanner onDetect={handle} paused={phase.t !== 'camera'} />
        ) : (
          <div className="scan-placeholder">
            <div className="big">📦</div>
            <b style={{ fontSize: 18 }}>Point the camera at a barcode</b>
            <button className="btn" style={{ width: 'auto', padding: '0 34px', marginTop: 10 }} onClick={() => setPhase({ t: 'camera' })}>
              📷 Scan
            </button>
          </div>
        )}
      </div>

      {phase.t === 'reading' && (
        <div className="sheet-card mt16">
          <div className="result-head">
            <div className="e">{PRODUCTS[phase.productId].emoji}</div>
            <div>
              <div className="h2">{PRODUCTS[phase.productId].name}</div>
              <div className="ai-reading mt8"><span className="spin" /> Reading date with AI…</div>
            </div>
          </div>
        </div>
      )}

      {phase.t === 'result' && Result({ productId: phase.productId })}

      {phase.t === 'unknown' && (
        <div className="sheet-card mt16 center">
          <div style={{ fontSize: 40 }}>🤔</div>
          <div className="h2 mt8">Not in this demo's catalog</div>
          <p className="small mt8">Barcode {phase.code}</p>
          <button className="btn ghost mt16" onClick={() => setPhase({ t: 'camera' })}>Scan again</button>
        </div>
      )}

      {(phase.t === 'idle' || phase.t === 'camera') && (
        <>
          <form className="manual" onSubmit={(e) => { e.preventDefault(); if (manual.trim()) { handle(manual); setManual(''); } }}>
            <input inputMode="numeric" placeholder="Or type the barcode" value={manual} onChange={(e) => setManual(e.target.value)} />
            <button className="btn sm" style={{ width: 80 }} type="submit">Go</button>
          </form>
          <button className="small mt16" style={{ display: 'block', margin: '16px auto 0' }} onClick={() => setShowShortcuts(!showShortcuts)}>
            {showShortcuts ? 'Hide' : 'No barcode handy?'}
          </button>
          {showShortcuts && (
            <div className="chips mt12" style={{ justifyContent: 'center' }}>
              {(Object.keys(LIVE_SCAN_BARCODES) as (keyof typeof LIVE_SCAN_BARCODES)[]).map((id) => (
                <button key={id} className="chip" onClick={() => { resetQty(); setPhase({ t: 'reading', productId: id }); }}>
                  {PRODUCTS[id].emoji} {PRODUCTS[id].name}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );

  function Result({ productId }: { productId: string }) {
    const p = PRODUCTS[productId];
    const expiryDay = s.day + (p.scanShelfDays ?? 5);
    return (
      <div className="sheet-card mt16">
        <div className="result-head">
          <div className="e">{p.emoji}</div>
          <div>
            <div className="h2">{p.name}</div>
            <div className="small mt8">{p.size} · {categoryLabel(productId)}</div>
          </div>
        </div>
        <div className="kv mt16">
          <span>Best by</span>
          <b>{fmtDate(s, expiryDay)} <span className="pill ai" style={{ marginLeft: 6 }}>✨ read by AI</span></b>
        </div>
        <div className="qty-box">
          <div className="row">
            <span className="small">Units in this delivery</span>
            <span className="total">{qty}</span>
          </div>
          <div className="qty-row">
            <span>Cases</span>
            <div className="stepper">
              <button onClick={() => setCases(Math.max(1, cases - 1))}>−</button>
              <b>{cases}</b>
              <button onClick={() => setCases(cases + 1)}>+</button>
            </div>
          </div>
          <div className="qty-row">
            <span>Units per case</span>
            <div className="mini-chips">
              {[1, 6, 12, 24].map((n) => (
                <button key={n} className={perCase === n ? 'on' : ''} onClick={() => setPerCase(n)}>{n}</button>
              ))}
            </div>
          </div>
        </div>
        <button className="btn mt8" onClick={() => d({ type: 'receive', productId, qty })}>Add {qty} to inventory</button>
        <button className="link" style={{ display: 'block', margin: '14px auto 0' }} onClick={() => setPhase({ t: 'camera' })}>Scan again</button>
      </div>
    );
  }
}
