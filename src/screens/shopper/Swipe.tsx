import { useRef, useState } from 'react';
import { TASTE_CARDS } from '../../data/recipes';
import { useApp } from '../../state/store';

export function Swipe() {
  const { s, d } = useApp();
  const [i, setI] = useState(0);
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const [leaving, setLeaving] = useState<null | 'yes' | 'no'>(null);
  const start = useRef({ x: 0, y: 0 });

  const card = TASTE_CARDS[i];
  const next = TASTE_CARDS[i + 1];

  function decide(yes: boolean) {
    if (leaving || !card) return;
    setLeaving(yes ? 'yes' : 'no');
    if (yes && !s.profile.likes.includes(card.cuisine)) d({ type: 'profile', profile: { likes: [...s.profile.likes, card.cuisine] } });
    setTimeout(() => {
      setLeaving(null);
      setDrag({ x: 0, y: 0, active: false });
      if (i + 1 >= TASTE_CARDS.length) d({ type: 'onboardStep', step: 'picks' });
      else setI(i + 1);
    }, 280);
  }

  const x = leaving === 'yes' ? 520 : leaving === 'no' ? -520 : drag.x;
  const y = leaving ? drag.y + 40 : drag.y;
  const rot = x / 14;
  const yesOpacity = Math.min(1, Math.max(0, x / 90));
  const noOpacity = Math.min(1, Math.max(0, -x / 90));

  return (
    <div className="swipe-wrap">
      <div className="progress-dots">{[0, 1, 2].map((k) => <span key={k} className={k === 0 ? 'on' : ''} />)}</div>
      <div className="h2 center">What sounds good?</div>
      <p className="small center mt8">{Math.min(i + 1, TASTE_CARDS.length)} of {TASTE_CARDS.length}</p>
      <div className="deck">
        {next && (
          <div className="swipe-card" style={{ transform: 'scale(.94) translateY(14px)', opacity: 0.9 }}>
            <div className="art" style={{ background: next.bg }}>{next.emoji}</div>
            <div className="info"><div className="name">{next.name}</div><div className="small">{next.cuisine}</div></div>
          </div>
        )}
        {card && (
          <div
            key={i}
            className="swipe-card"
            style={{
              transform: `translate(${x}px, ${y}px) rotate(${rot}deg)`,
              transition: drag.active ? 'none' : 'transform .28s ease-out',
            }}
            onPointerDown={(e) => {
              (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
              start.current = { x: e.clientX, y: e.clientY };
              setDrag({ x: 0, y: 0, active: true });
            }}
            onPointerMove={(e) => {
              if (!drag.active) return;
              setDrag({ x: e.clientX - start.current.x, y: (e.clientY - start.current.y) * 0.4, active: true });
            }}
            onPointerUp={() => {
              if (drag.x > 90) decide(true);
              else if (drag.x < -90) decide(false);
              else setDrag({ x: 0, y: 0, active: false });
              setDrag((p) => ({ ...p, active: false }));
            }}
            onPointerCancel={() => setDrag({ x: 0, y: 0, active: false })}
          >
            <div className="art" style={{ background: card.bg }}>{card.emoji}</div>
            <div className="info"><div className="name">{card.name}</div><div className="small">{card.cuisine}</div></div>
            <div className="stamp yes" style={{ opacity: leaving === 'yes' ? 1 : yesOpacity }}>YUM</div>
            <div className="stamp no" style={{ opacity: leaving === 'no' ? 1 : noOpacity }}>NOPE</div>
          </div>
        )}
      </div>
      <div className="swipe-btns">
        <button className="round no" aria-label="Skip" onClick={() => decide(false)}>✕</button>
        <button className="round yes" aria-label="Like" onClick={() => decide(true)}>♥</button>
      </div>
    </div>
  );
}
