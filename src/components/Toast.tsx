import { useEffect } from 'react';
import { useApp } from '../state/store';

export function Toast() {
  const { s, d } = useApp();
  useEffect(() => {
    if (!s.toast) return;
    const t = setTimeout(() => d({ type: 'toast', text: null }), 2600);
    return () => clearTimeout(t);
  }, [s.toast?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!s.toast) return null;
  return <div className="toast" key={s.toast.id}>{s.toast.text}</div>;
}
