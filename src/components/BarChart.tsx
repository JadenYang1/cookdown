interface Props {
  values: number[];
  labels: string[];
  highlightLast?: boolean;
  prefix?: string;
  height?: number;
}

/** Tiny dependency-free bar chart. */
export function BarChart({ values, labels, highlightLast = true, prefix = '$', height = 150 }: Props) {
  const max = Math.max(1, ...values);
  const w = 320, h = height, pad = 22, gap = 10;
  const bw = (w - gap * (values.length - 1)) / values.length;
  return (
    <div className="chart">
      <svg viewBox={`0 0 ${w} ${h + pad}`} role="img">
        {values.map((v, i) => {
          const bh = Math.max(3, (v / max) * (h - 22));
          const x = i * (bw + gap);
          const last = highlightLast && i === values.length - 1;
          return (
            <g key={i}>
              <rect x={x} y={h - bh} width={bw} height={bh} rx={7} fill={last ? '#16a34a' : '#bbf7d0'} style={{ transition: 'all .5s' }} />
              {last && (
                <text x={x + bw / 2} y={h - bh - 6} textAnchor="middle" fontSize="12" fontWeight="700" fill="#14532d">
                  {prefix}{Math.round(v)}
                </text>
              )}
              <text x={x + bw / 2} y={h + 16} textAnchor="middle" fontSize="11" fill="#8a978f" fontWeight={last ? 700 : 500}>{labels[i]}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
