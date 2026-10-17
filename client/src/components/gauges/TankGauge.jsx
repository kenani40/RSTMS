export default function TankGauge({
  label = 'Generator Fuel',
  value,
  min = 0,
  max = 100,
  unit = '%',
  statusText,
  liveText = 'Live', subText, trendSlot,
}) {
  const hasValue = value !== null && value !== undefined;
  const normalized = Math.min(Math.max(hasValue ? value : min, min), max);
  const percentage = ((normalized - min) / (max - min)) * 100;
  const tankTop = 14;
  const tankBottom = 186;
  const tankHeight = tankBottom - tankTop;
  const liquidY = tankBottom - (percentage / 100) * tankHeight;
  const isCritical = percentage <= 15;
  const isLow = percentage > 15 && percentage <= 35;
  const liquidColor = isCritical ? '#f43f5e' : isLow ? '#f59e0b' : '#10b981';
  const liquidColorSoft = isCritical ? '#fecdd3' : isLow ? '#fde68a' : '#a7f3d0';
  const ticks = [0, 25, 50, 75, 100];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs flex flex-col h-full">
      <div className="flex items-center justify-between mb-2 shrink-0">
        <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-slate-500 font-mono">
          {label}
        </span>
        <span className="flex items-center gap-1 text-xs font-mono font-bold text-slate-500">
          {trendSlot}
          {hasValue ? liveText : 'No data'}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center gap-4 sm:gap-6">
        {/* Tank body */}
        <div className="relative shrink-0">
          <svg
            width="88"
            height="200"
            viewBox="0 0 100 200"
            className="drop-shadow-sm"
          >
            <defs>
              <clipPath id="tankClip">
                <rect x="14" y="14" width="72" height="172" rx="10" />
              </clipPath>
              <linearGradient id="liquidGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={liquidColorSoft} />
                <stop offset="100%" stopColor={liquidColor} />
              </linearGradient>
            </defs>

            {/* Tank shell / outer casing */}
            <rect
              x="10" y="10" width="80" height="180" rx="12"
              fill="#f8fafc"
              stroke="#cbd5e1"
              strokeWidth="3"
            />

            {/* Tick marks + gridlines */}
            {ticks.map((t) => {
              const y = tankBottom - (t / 100) * tankHeight;
              return (
                <g key={t}>
                  <line x1="14" y1={y} x2="22" y2={y} stroke="#94a3b8" strokeWidth="1.5" />
                  <line x1="86" y1={y} x2="78" y2={y} stroke="#94a3b8" strokeWidth="1.5" />
                </g>
              );
            })}

            {/* Liquid fill, clipped to tank interior */}
            <g clipPath="url(#tankClip)">
              <rect
                x="14"
                y={liquidY}
                width="72"
                height={tankBottom - liquidY}
                fill="url(#liquidGradient)"
                className="transition-all duration-700 ease-out"
              />
              {/* Wavy liquid surface */}
              {hasValue && percentage > 1 && (
                <path
                  d={`M14,${liquidY} Q 32,${liquidY - 4} 50,${liquidY} T 86,${liquidY} V ${liquidY + 6} H 14 Z`}
                  fill={liquidColorSoft}
                  opacity="0.7"
                  className="transition-all duration-700 ease-out"
                />
              )}
            </g>

            {/* Inner border on top of liquid for glass effect */}
            <rect
              x="14" y="14" width="72" height="172" rx="10"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="1.5"
            />
          </svg>

          {/* Empty state overlay */}
          {!hasValue && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[10px] font-mono font-bold text-slate-400 bg-white/90 px-1.5 py-0.5 rounded">
                NO DATA
              </span>
            </div>
          )}
        </div>

        {/* Numeric readout + tick labels */}
        <div className="flex flex-col justify-between h-[176px] py-0.5">
          <div>
            <span className="block text-2xl sm:text-3xl font-black text-slate-900 font-mono leading-none">
              {hasValue ? Math.round(normalized) : '--'}
              <span className="text-sm font-bold text-slate-400 ml-0.5">{unit}</span>
            </span>
          </div>
          <div className="flex flex-col gap-1 text-[10px] font-mono text-slate-400">
            {ticks.slice().reverse().map((t) => (
              <span key={t} className={t === 0 || t === 100 ? 'font-bold text-slate-500' : ''}>
                {t}{unit}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono border-t border-slate-100 pt-2.5 mt-3">
        <span className="text-slate-500 truncate">{subText || `Range: ${min}${unit} – ${max}${unit}`}</span>
        {statusText && (
          <span
            className={`px-2 py-0.5 rounded-md font-bold text-[10px] uppercase tracking-wider ${
              isCritical
                ? 'bg-rose-100 text-rose-800'
                : isLow
                ? 'bg-amber-100 text-amber-800'
                : 'bg-emerald-100 text-emerald-800'
            }`}
          >
            {statusText}
          </span>
        )}
      </div>
    </div>
  );
}