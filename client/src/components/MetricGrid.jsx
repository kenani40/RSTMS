import { useContext } from 'react';
import { StationContext } from '../context/StationContext';

export default function MetricGrid() {
  const { activeData } = useContext(StationContext);
  const { power, fuel } = activeData;

  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4 w-full shrink-0">

      <div className="min-w-0 rounded-2xl border border-sub-border bg-card-bg p-3 sm:p-4 shadow-card hover:border-sub-border/80 hover:bg-card-hover transition-all">
        <div className="flex items-center justify-between text-text-muted gap-2">
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider font-mono truncate">Line voltage</span>
          <svg className="h-4 w-4 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div className="mt-3 flex items-baseline gap-1 flex-wrap">
          <span className="text-xl sm:text-2xl font-black font-mono text-text-primary tracking-tight">
            {power.voltage.toFixed(1)}
          </span>
          <span className="text-xs font-bold text-text-muted font-mono">V AC</span>
        </div>
        <div className="mt-2 text-[11px] text-text-secondary flex items-center gap-1.5 min-w-0">
          <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${power.gridState === 'stable' ? 'bg-accent' : 'bg-station-radio2'}`} />
          <span className="capitalize truncate">Grid state: {power.gridState}</span>
        </div>
      </div>

      <div className="min-w-0 rounded-2xl border border-sub-border bg-card-bg p-3 sm:p-4 shadow-card hover:border-sub-border/80 hover:bg-card-hover transition-all">
        <div className="flex items-center justify-between text-text-muted gap-2">
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider font-mono truncate">Current demand</span>
          <svg className="h-4 w-4 text-text-secondary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
          </svg>
        </div>
        <div className="mt-3 flex items-baseline gap-1 flex-wrap">
          <span className="text-xl sm:text-2xl font-black font-mono text-text-primary tracking-tight">
            {power.current.toFixed(1)}
          </span>
          <span className="text-xs font-bold text-text-muted font-mono">Amps</span>
        </div>
        <p className="mt-2 text-[11px] text-text-secondary font-mono truncate">
          Active load: {power.activePower.toLocaleString()} watts
        </p>
      </div>

      <div className="min-w-0 rounded-2xl border border-sub-border bg-card-bg p-3 sm:p-4 shadow-card hover:border-sub-border/80 hover:bg-card-hover transition-all">
        <div className="flex items-center justify-between text-text-muted gap-2">
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider font-mono truncate">Line frequency</span>
          <svg className="h-4 w-4 text-text-secondary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="mt-3 flex items-baseline gap-1 flex-wrap">
          <span className="text-xl sm:text-2xl font-black font-mono text-text-primary tracking-tight">
            {power.frequency.toFixed(1)}
          </span>
          <span className="text-xs font-bold text-text-muted font-mono">Hz</span>
        </div>
        <p className="mt-2 text-[11px] text-text-secondary font-mono truncate">
          Power factor: {power.powerFactor.toFixed(2)}
        </p>
      </div>

      <div className="min-w-0 rounded-2xl border border-sub-border bg-card-bg p-3 sm:p-4 shadow-card hover:border-sub-border/80 hover:bg-card-hover transition-all">
        <div className="flex items-center justify-between text-text-muted gap-2">
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider font-mono truncate">Generator fuel</span>
          <svg className="h-4 w-4 text-station-zodiac shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        </div>
        <div className="mt-3 flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-1">
            <span className="text-xl sm:text-2xl font-black font-mono text-text-primary tracking-tight">
              {fuel.percentage.toFixed(0)}
            </span>
            <span className="text-xs font-bold text-text-muted font-mono">%</span>
          </div>
          <span className="text-xs font-mono text-text-secondary truncate">{fuel.levelLiters.toFixed(1)}L left</span>
        </div>
        <div className="mt-3 w-full bg-main-bg h-1.5 rounded-full overflow-hidden border border-sub-border/40">
          <div
            className="h-full bg-accent shadow-accentGlow transition-all duration-500"
            style={{ width: `${fuel.percentage}%` }}
          />
        </div>
      </div>

    </div>
  );
}