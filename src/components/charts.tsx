import type { CSSProperties } from "react";

/* ------------------------------------------------------------------ */
/*  Vertical bar chart (animated)                                      */
/* ------------------------------------------------------------------ */
export function BarChart({
  data,
  height = 160,
  barClass = "fill-verda-500",
  highlightIndex = -1,
  highlightClass = "fill-amber-400",
  showTarget = false,
}: {
  data: { label: string; value: number }[];
  height?: number;
  barClass?: string;
  highlightIndex?: number;
  highlightClass?: string;
  showTarget?: boolean;
}) {
  const max = Math.max(...data.map((d) => d.value), 100);
  const w = 320;
  const h = height;
  const padTop = 14;
  const padBottom = 22;
  const chartH = h - padTop - padBottom;
  const gap = 10;
  const barW = (w - gap * (data.length - 1)) / data.length;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="Monthly progress bar chart">
      {showTarget && (
        <line
          x1="0"
          x2={w}
          y1={padTop + chartH * (1 - 80 / max)}
          y2={padTop + chartH * (1 - 80 / max)}
          stroke="#f59e0b"
          strokeWidth="1.5"
          strokeDasharray="5 5"
          opacity="0.7"
        />
      )}
      {data.map((d, i) => {
        const bh = Math.max((d.value / max) * chartH, 4);
        const x = i * (barW + gap);
        const y = padTop + chartH - bh;
        return (
          <g key={d.label}>
            <rect
              x={x}
              y={y}
              width={barW}
              height={bh}
              rx={Math.min(6, barW / 2)}
              className={`bar-grow ${i === highlightIndex ? highlightClass : barClass}`}
              style={{ "--bar-delay": `${i * 70}ms` } as CSSProperties}
            />
            <text
              x={x + barW / 2}
              y={h - 6}
              textAnchor="middle"
              className="fill-slate-400"
              fontSize="10"
              fontWeight="600"
            >
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Area / line chart (animated draw)                                  */
/* ------------------------------------------------------------------ */
export function AreaChart({
  data,
  height = 150,
  stroke = "#279a78",
  fill = "rgba(39,154,120,0.12)",
  showDots = true,
}: {
  data: number[];
  height?: number;
  stroke?: string;
  fill?: string;
  showDots?: boolean;
}) {
  const w = 340;
  const h = height;
  const pad = 8;
  const max = Math.max(...data) * 1.15;
  const min = Math.min(...data) * 0.85;
  const range = max - min || 1;
  const stepX = (w - pad * 2) / (data.length - 1);

  const points = data.map((v, i) => ({
    x: pad + i * stepX,
    y: pad + (1 - (v - min) / range) * (h - pad * 2),
  }));

  const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const area = `${line} L${points[points.length - 1].x.toFixed(1)},${h - pad} L${points[0].x.toFixed(1)},${h - pad} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="Progress trend line chart">
      <defs>
        <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.22" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <line
          key={f}
          x1={pad}
          x2={w - pad}
          y1={pad + (h - pad * 2) * f}
          y2={pad + (h - pad * 2) * f}
          stroke="#e4eaf2"
          strokeWidth="1"
        />
      ))}
      <path d={area} fill={fill} className="fade-late" style={{ "--fade-delay": "0.9s" } as CSSProperties} />
      <path d={line} fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" className="line-draw" />
      {showDots &&
        points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="3.5"
            fill="#fff"
            stroke={stroke}
            strokeWidth="2"
            className="fade-late"
            style={{ "--fade-delay": `${0.5 + i * 0.12}s` } as CSSProperties}
          />
        ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Donut chart (animated ring)                                        */
/* ------------------------------------------------------------------ */
export function DonutChart({
  value,
  size = 120,
  strokeWidth = 11,
  color = "#279a78",
  track = "#e8eef5",
  centerLabel,
  centerSub,
}: {
  value: number; // 0-100
  size?: number;
  strokeWidth?: number;
  color?: string;
  track?: string;
  centerLabel?: string;
  centerSub?: string;
}) {
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={strokeWidth} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={c}
          className="ring-grow"
          style={{ "--ring-target": c, "--ring-final": offset } as CSSProperties}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-2xl font-extrabold text-navy-950">{centerLabel ?? `${value}%`}</span>
        {centerSub && <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">{centerSub}</span>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Horizontal progress bar                                            */
/* ------------------------------------------------------------------ */
export function ProgressBar({
  value,
  tone = "verda",
  height = "h-2",
}: {
  value: number;
  tone?: "verda" | "navy" | "amber" | "sky";
  height?: string;
}) {
  const tones = {
    verda: "bg-gradient-to-r from-verda-500 to-verda-400",
    navy: "bg-gradient-to-r from-navy-700 to-navy-500",
    amber: "bg-gradient-to-r from-amber-500 to-amber-400",
    sky: "bg-gradient-to-r from-sky-600 to-sky-400",
  } as const;
  return (
    <div className={`w-full overflow-hidden rounded-full bg-slate-100 ${height}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div
        className={`bar-grow-x h-full rounded-full ${tones[tone]}`}
        style={{ width: `${value}%`, "--bar-delay": "0.2s" } as CSSProperties}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Sparkline                                                          */
/* ------------------------------------------------------------------ */
export function Sparkline({ data, stroke = "#5b8ac2" }: { data: number[]; stroke?: string }) {
  const w = 120;
  const h = 36;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const stepX = w / (data.length - 1);
  const points = data.map((v, i) => `${i === 0 ? "M" : "L"}${(i * stepX).toFixed(1)},${(h - 4 - ((v - min) / range) * (h - 8)).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-9 w-full" preserveAspectRatio="none" aria-hidden="true">
      <path d={points} fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
