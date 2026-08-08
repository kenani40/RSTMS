
export default function GaugeCard({ title, value, unit, min, max, icon, statusText, subText, color = 'emerald' }) {
  // Calculate percentage bounded between 0 and 100
  const normalizedValue = Math.min(Math.max(value ?? min, min), max);
  const percentage = (normalizedValue - min) / (max - min);
  
  // Math for 180-degree semi-circle arc gauge (Radius = 60, Arc length = PI * 60 ≈ 188.5)
  const arcLength = 188.5;
  const strokeDashoffset = arcLength - percentage * arcLength;

  const colorMap = {
    emerald: { stroke: '#10b981', bg: 'bg-emerald-50', text: 'text-emerald-700', badge: 'bg-emerald-100 text-emerald-800' },
    amber: { stroke: '#f59e0b', bg: 'bg-amber-50', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-800' },
    sky: { stroke: '#0284c7', bg: 'bg-sky-50', text: 'text-sky-700', badge: 'bg-sky-100 text-sky-800' },
    rose: { stroke: '#f43f5e', bg: 'bg-rose-50', text: 'text-rose-700', badge: 'bg-rose-100 text-rose-800' },
  };

  const theme = colorMap[color] || colorMap.emerald;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all">
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 font-mono flex items-center gap-1.5">
          {title}
        </span>
        <span className={`p-1.5 rounded-lg ${theme.bg} ${theme.text}`}>
          {icon}
        </span>
      </div>

      <div className="relative flex flex-col items-center justify-center my-2">
        <svg className="w-36 h-20" viewBox="0 0 140 75">
          {/* Gauge Background Track */}
          <path
            d="M 10 70 A 60 60 0 0 1 130 70"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Active Gauge Fill */}
          <path
            d="M 10 70 A 60 60 0 0 1 130 70"
            fill="none"
            stroke={theme.stroke}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={arcLength}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-700 ease-out"
          />
        </svg>

        {/* Center Digital Display */}
        <div className="absolute bottom-0 text-center">
          <span className="text-2xl font-black tracking-tight text-slate-900 font-mono">
            {value !== undefined && value !== null ? value : '--'}
          </span>
          <span className="text-xs font-bold text-slate-500 ml-1 font-mono">{unit}</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono border-t border-slate-100 pt-2.5 mt-1">
        <span className="text-slate-500 truncate">{subText || `${min} - ${max} ${unit}`}</span>
        {statusText && (
          <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] uppercase tracking-wider ${theme.badge}`}>
            {statusText}
          </span>
        )}
      </div>
    </div>
  );
}