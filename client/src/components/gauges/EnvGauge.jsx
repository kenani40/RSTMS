import { useId } from 'react';

const THERMO_PATH = 'M10 4a2 2 0 0 1 4 0v9.2a5 5 0 1 1-4 0Z';
const DROP_PATH = 'M12 2.5c3.5 4.2 6 7.2 6 10.5a6 6 0 0 1-12 0c0-3.3 2.5-6.3 6-10.5Z';
function GaugeIcon({ kind, pct, color, hasValue, clipId }) {
  const isThermo = kind === 'thermometer';
  const path = isThermo ? THERMO_PATH : DROP_PATH;
  const top = isThermo ? 2 : 2.5;
  const bottom = isThermo ? 22.4 : 19;
  const level = hasValue ? (isThermo ? 0.2 + 0.8 * pct : 0.08 + 0.92 * pct) : 0;
  const fillY = bottom - (bottom - top) * level;

  return (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
      <defs>
        <clipPath id={clipId}>
          <path d={path} />
        </clipPath>
      </defs>
      {/* liquid level */}
      <g clipPath={`url(#${clipId})`}>
        <rect
          x="0"
          y={fillY}
          width="24"
          height={bottom - fillY + 1}
          fill={color}
          opacity="0.9"
          style={{ transition: 'y 600ms ease, height 600ms ease' }}
        />
      </g>
      {/* outline */}
      <path d={path} stroke={color} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
      {/* tick marks on the thermometer */}
      {isThermo && (
        <g stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.7">
          <path d="M16.5 6h2" />
          <path d="M16.5 9h2" />
          <path d="M16.5 12h2" />
        </g>
      )}
    </svg>
  );
}

export default function EnvGauge({
  label,
  value,
  unit,
  min = 0,
  max = 100,
  safeMin = min,
  safeMax = max,
  icon = 'thermometer', 
  color = '#10b981',
  warnColor = '#f43f5e',
  liveText = 'Live',
  subText,
  trendSlot,
}) {
  const clipId = useId().replace(/:/g, '');
  const hasValue = value !== null && value !== undefined;

  const clamped = Math.min(Math.max(hasValue ? value : min, min), max);
  const pct = (clamped - min) / (max - min);

  const isLow = hasValue && value < safeMin;
  const isHigh = hasValue && value > safeMax;
  const inRange = hasValue && !isLow && !isHigh;

  const statusColor = !hasValue ? '#94a3b8' : inRange ? color : warnColor;
  const statusText = !hasValue ? 'NO DATA' : isLow ? 'LOW' : isHigh ? 'HIGH' : 'NORMAL';

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs h-full flex flex-col min-h-0">
      {/* Header */}
      <div className="flex items-center justify-between mb-2 shrink-0">
        <span className="text-[10px] font-mono font-bold uppercase text-slate-400">{label}</span>
        <span className="flex items-center gap-1 text-xs font-mono font-bold" style={{ color: statusColor }}>
          {trendSlot}
          {hasValue ? liveText : 'No data'}
        </span>
      </div>

      {/* Body: icon tile + reading */}
      <div className="flex-1 min-h-0 flex items-center gap-4">
        <div
          className="shrink-0 flex items-center justify-center w-14 h-14 rounded-2xl"
          style={{ backgroundColor: `${statusColor}1a` }}
        >
          <GaugeIcon kind={icon} pct={pct} color={statusColor} hasValue={hasValue} clipId={clipId} />
        </div>

        <div className="min-w-0 flex-1 flex flex-col justify-center gap-2">
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-none">
            {hasValue ? `${value}${unit}` : '--'}
          </div>
          <div className="flex items-center justify-between gap-x-3 gap-y-1 flex-wrap">
            <span
              className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold tracking-wider"
              style={{ color: statusColor, backgroundColor: `${statusColor}1a` }}
            >
              {statusText}
            </span>
            <span className="text-[11px] font-mono text-slate-400 leading-snug">{subText}</span>
          </div>
        </div>
      </div>
    </div>
  );
}