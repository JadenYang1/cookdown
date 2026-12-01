import { useEffect } from 'react';
import { useApp } from '../../state/store';

export function Loading() {
  const { d } = useApp();
  useEffect(() => {
    const t = setTimeout(() => d({ type: 'finishOnboarding' }), 2000);
    return () => clearTimeout(t);
  }, [d]);
  return (
    <div className="loading">
      <div className="pan">🍳</div>
      <div className="h2">Finding cheap meals near you…</div>
      <div className="bar"><span /></div>
      <p className="small">Checking 3 stores near campus</p>
    </div>
  );
}
