interface Item<T extends string> { id: T; label: string; icon: string; badge?: number }

export function BottomNav<T extends string>({ items, active, onChange }: { items: Item<T>[]; active: T; onChange: (id: T) => void }) {
  return (
    <nav className="bottomnav">
      {items.map((it) => (
        <button key={it.id} className={active === it.id ? 'on' : ''} onClick={() => onChange(it.id)}>
          <span className="ic">{it.icon}</span>
          {it.label}
          {!!it.badge && <span className="badge">{it.badge}</span>}
        </button>
      ))}
    </nav>
  );
}
