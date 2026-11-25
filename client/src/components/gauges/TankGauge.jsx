import { useId } from 'react';

const BANDS = {
  normal: { label: 'Normal', liquid: '#10b981', soft: '#a7f3d0', badge: 'bg-emerald-100 text-emerald-800' },
  watch: { label: 'Watch', liquid: '#f59e0b', soft: '#fde68a', badge: 'bg-amber-100 text-amber-800' },
  trip: { label: 'Trip', liquid: '#f43f5e', soft: '#fecdd3', badge: 'bg-rose-100 text-rose-800' },
};

const MAX_TICK_UNIT_LENGTH = 3;
const SVG_H = 180;


export default function TankGauge({
  label = 'Generator Fuel',
  value,
  min = 0,
  max = 100,
  unit = '%',
  watchBelow = 60,
  tripBelow = 20,
  statusText,
  liveText = 'Live',
  subText,
  trendSlot,
}) {
  const uid = useId().replace(/:/g, '');
  const clipId = `tank-clip-${uid}`;
  const gradId = `tank-liquid-${uid}`;
  const hasValue = value !== null && value !== undefined;
  const span = max - min;
  const normalized = Math.min(Math.max(hasValue ? value : min, min), max);
  const fraction = (normalized - min) / span;
  const tankTop = 14;
  const tankBottom = SVG_H - 14;
  const tankHeight = tankBottom - tankTop;
  const yFor = (v) => tankBottom - ((Math.min(Math.max(v, min), max) - min) / span) * tankHeight;
  const liquidY = yFor(normalized);
  const bandKey = !hasValue ? 'normal' : normalized < tripBelow ? 'trip' : normalized < watchBelow ? 'watch' : 'normal';
  const band = BANDS[bandKey];
  const badgeText = hasValue ? (statusText ?? band.label) : null;
  const unitText = String(unit ?? '').trim();
  const tickUnit = unitText.length <= MAX_TICK_UNIT_LENGTH ? unitText : '';
  const unitIsLong = unitText.length > MAX_TICK_UNIT_LENGTH;
  const ticks = [0, 25, 50, 75, 100].map((pct) => ({
    pct,
    y: yFor(min + (pct / 100) * span),
    text: `${Math.round(min + (pct / 100) * span)}${tickUnit}`,
  }));

  const maxTickChars = Math.max(...ticks.map((t) => t.text.length));
  const svgWidth = 96 + maxTickChars * 6 + 4;

  const legend = [
    { key: 'normal', text: `Normal ≥ ${watchBelow}${tickUnit}` },
    { key: 'watch', text: `Watch < ${watchBelow}${tickUnit}` },
    { key: 'trip', text: `Trip < ${tripBelow}${tickUnit}` },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs flex flex-col h-full min-w-0 overflow-hidden">
      <div className="flex items-center justify-between gap-2 mb-2 shrink-0 -mt-2 min-w-0">
        <span className="min-w-0 truncate text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-slate-500 font-mono -mt-4">
          {label}
        </span>
        <span className="flex items-center gap-1 shrink-0 text-xs font-mono font-bold text-slate-500">
          {trendSlot}
          {hasValue ? liveText : 'No data'}
        </span>
      </div>

      <div className="flex-1 min-w-0 flex items-center justify-center gap-3 sm:gap-5">
        {/* Tank with tick labels */}
        <div className="relative shrink-0">
          <svg
            width={svgWidth}
            height={SVG_H}
            viewBox={`0 0 ${svgWidth} ${SVG_H}`}
            role="img"
            aria-label={`${label}: ${hasValue ? `${Math.round(normalized)} ${unitText}, ${band.label}` : 'no data'}`}
            className="drop-shadow-sm"
          >
            <defs>
              <clipPath id={clipId}>
                <rect x="14" y="14" width="72" height={tankHeight} rx="10" />
              </clipPath>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={band.soft} />
                <stop offset="100%" stopColor={band.liquid} />
              </linearGradient>
            </defs>

            {/* Tank shell */}
            <rect x="10" y="10" width="80" height={tankHeight + 8} rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />

            {/* Liquid, clipped to the tank interior */}
            <g clipPath={`url(#${clipId})`}>
              <rect
                x="14"
                y={liquidY}
                width="72"
                height={tankBottom - liquidY}
                fill={`url(#${gradId})`}
                className="transition-all duration-700 ease-out"
              />
              {hasValue && fraction > 0.01 && (
                <path
                  d={`M14,${liquidY} Q 32,${liquidY - 4} 50,${liquidY} T 86,${liquidY} V ${liquidY + 6} H 14 Z`}
                  fill={band.soft}
                  opacity="0.7"
                  className="transition-all duration-700 ease-out"
                />
              )}
              <line
                x1="14" x2="86" y1={yFor(watchBelow)} y2={yFor(watchBelow)}
                stroke={BANDS.watch.liquid} strokeWidth="1.5" strokeDasharray="4 3"
              />
              <line
                x1="14" x2="86" y1={yFor(tripBelow)} y2={yFor(tripBelow)}
                stroke={BANDS.trip.liquid} strokeWidth="1.5" strokeDasharray="4 3"
              />
            </g>

            {/* Glass edge */}
            <rect x="14" y="14" width="72" height={tankHeight} rx="10" fill="none" stroke="#e2e8f0" strokeWidth="1.5" />

            {/* Tick marks and labels */}
            {ticks.map((t) => (
              <g key={t.pct}>
                <line x1="14" y1={t.y} x2="22" y2={t.y} stroke="#94a3b8" strokeWidth="1.5" />
                <line x1="86" y1={t.y} x2="78" y2={t.y} stroke="#94a3b8" strokeWidth="1.5" />
                <text
                  x="96"
                  y={t.y + 3.5}
                  fontSize="10"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
                  fontWeight={t.pct === 0 || t.pct === 100 ? 700 : 400}
                  fill={t.pct === 0 || t.pct === 100 ? '#64748b' : '#94a3b8'}
                >
                  {t.text}
                </text>
              </g>
            ))}
          </svg>

          {/* Empty state, centred on the tank */}
          {!hasValue && (
            <div className="absolute left-0 top-0 h-full w-25 flex items-center justify-center">
              <span className="text-[10px] font-mono font-bold text-slate-400 bg-white/90 px-1.5 py-0.5 rounded">
                NO DATA
              </span>
            </div>
          )}
        </div>

        {/* Readout and band legend */}
        <div className="flex flex-col justify-between py-2 min-w-0 flex-1" style={{ height: SVG_H }}>
          <span className="block min-w-0 font-black text-slate-900 font-mono leading-none">
            <span className="text-2xl sm:text-3xl">{hasValue ? Math.round(normalized) : '--'}</span>
            {unitText && (
              <span
                className={`font-bold text-slate-400 wrap-break-word ${
                  unitIsLong ? 'block mt-1 text-[11px] leading-tight' : 'text-sm ml-0.5'
                }`}
              >
                {unitText}
              </span>
            )}
          </span>

          <ul className="space-y-1.5 text-[10px] font-mono min-w-0">
            {legend.map((item) => {
              const active = hasValue && item.key === bandKey;
              return (
                <li
                  key={item.key}
                  className={`flex items-start gap-1.5 min-w-0 ${active ? 'font-bold text-slate-800' : 'text-slate-500'}`}
                >
                  <span
                    className="mt-0.75 h-2 w-2 shrink-0 rounded-sm"
                    style={{ background: BANDS[item.key].liquid }}
                  />
                  <span className="min-w-0 wrap-break-word">{item.text}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 text-[11px] font-mono border-t border-slate-100 pt-2.5 mt-3 min-w-0">
        <span className="min-w-0 truncate text-slate-500">
          {subText || `Range: ${min}${tickUnit} – ${max}${tickUnit}`}
        </span>
        {badgeText && (
          <span className={`shrink-0 px-2 py-0.5 rounded-md font-bold text-[10px] uppercase tracking-wider ${band.badge}`}>
            {badgeText}
          </span>
        )}
      </div>
    </div>
  );
}