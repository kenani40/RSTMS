export default function BarGauge({
  label, value, unit, min = 0, max = 100, color = '#10b981',
  liveText = 'Live', subText, trendSlot,
  barCount = 5,
}) {
  const hasValue = value !== null && value !== undefined;
  const normalized = Math.min(Math.max(hasValue ? value : min, min), max);
  const percentage = (normalized - min) / (max - min);

  // How many of the bars are "active" (filled), left to right
  const activeBars = hasValue ? Math.max(1, Math.round(percentage * barCount)) : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs h-full flex flex-col min-h-0">
      <div className="flex items-center justify-between mb-2 shrink-0">
        <span className="text-[10px] font-mono font-bold uppercase text-slate-400">{label}</span>
        <span className="flex items-center gap-1 text-xs font-mono font-bold" style={{ color }}>
          {trendSlot}
          {hasValue ? liveText : 'No data'}
        </span>
      </div>

      <div className="flex-1 min-h-0 flex items-center gap-4 relative">
        {/* Bar meter, sized to roughly match the old circle's footprint */}
        <div className="flex flex-col items-center justify-center shrink-0 h-full max-h-28 max-w-28 gap-2">
          <div className="flex items-end gap-1 h-12">
            {Array.from({ length: barCount }).map((_, i) => {
              const isActive = i < activeBars;
              // increasing height left -> right, like phone signal bars
              const heightPct = 40 + (i * (60 / (barCount - 1)));
              return (
                <div
                  key={i}
                  className="w-2.5 rounded-sm transition-all duration-500"
                  style={{
                    height: `${heightPct}%`,
                    backgroundColor: isActive ? color : '#e2e8f0',
                  }}
                />
              );
            })}
          </div>
          <span className="text-lg sm:text-xl font-extrabold text-slate-900">
            {hasValue ? `${value}${unit}` : '--'}
          </span>
        </div>
        <p className="text-[11px] right-0 bottom-0.5 absolute font-mono text-slate-400 leading-snug">{subText}</p>
      </div>
    </div>
  );
}