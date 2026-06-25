import { useContext } from 'react';
import { StationContext } from '../context/StationContext';

export default function MetricGrid() {
  const { activeData } = useContext(StationContext);
  const { power, fuel } = activeData;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      
      {/* CARD 1: LINE VOLTAGE (PZEM-004T) */}
      <div className="rounded-2xl border border-sub-border bg-card-bg p-5 shadow-sm hover:border-sub-border/80 transition-all">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-xs font-semibold uppercase tracking-wider font-mono">Line Voltage</span>
          <svg className="h-5 w-5 text-accent transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div className="mt-4 flex items-baseline gap-1">
          <span className="text-3xl font-black font-mono text-white tracking-tight">
            {power.voltage.toFixed(1)}
          </span>
          <span className="text-xs font-bold text-slate-500 font-mono">V AC</span>
        </div>
        <div className="mt-2 text-[11px] text-slate-400 flex items-center gap-1.5">
          <span className={`h-1.5 w-1.5 rounded-full ${power.gridState === 'stable' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
          <span className="capitalize">Grid state: {power.gridState}</span>
        </div>
      </div>

      {/* CARD 2: CURRENT DRAW & LOAD */}
      <div className="rounded-2xl border border-sub-border bg-card-bg p-5 shadow-sm hover:border-sub-border/80 transition-all">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-xs font-semibold uppercase tracking-wider font-mono">Current Demand</span>
          <svg className="h-5 w-5 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
          </svg>
        </div>
        <div className="mt-4 flex items-baseline gap-1">
          <span className="text-3xl font-black font-mono text-white tracking-tight">
            {power.current.toFixed(1)}
          </span>
          <span className="text-xs font-bold text-slate-500 font-mono">Amps</span>
        </div>
        <p className="mt-2 text-[11px] text-slate-500 font-mono">
          Active Load: {power.activePower.toLocaleString()} Watts
        </p>
      </div>

      {/* CARD 3: GRID FREQUENCY */}
      <div className="rounded-2xl border border-sub-border bg-card-bg p-5 shadow-sm hover:border-sub-border/80 transition-all">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-xs font-semibold uppercase tracking-wider font-mono">Line Frequency</span>
          <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="mt-4 flex items-baseline gap-1">
          <span className="text-3xl font-black font-mono text-white tracking-tight">
            {power.frequency.toFixed(1)}
          </span>
          <span className="text-xs font-bold text-slate-500 font-mono">Hz</span>
        </div>
        <p className="mt-2 text-[11px] text-slate-500 font-mono">
          Power Factor: {power.powerFactor.toFixed(2)}
        </p>
      </div>

      {/* CARD 4: VISUAL ULTRASONIC FUEL CONTROLLER */}
      <div className="rounded-2xl border border-sub-border bg-card-bg p-5 shadow-sm hover:border-sub-border/80 transition-all">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-xs font-semibold uppercase tracking-wider font-mono">Generator Fuel</span>
          <svg className="h-5 w-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        </div>
        
        <div className="mt-4 flex items-baseline justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black font-mono text-white tracking-tight">
              {fuel.percentage.toFixed(0)}
            </span>
            <span className="text-xs font-bold text-slate-500 font-mono">%</span>
          </div>
          <span className="text-xs font-mono text-slate-400">{fuel.levelLiters.toFixed(1)}L left</span>
        </div>

        {/* Dynamic visual progress loading bar representing tank depths */}
        <div className="mt-3 w-full bg-main-bg h-2 rounded-full overflow-hidden border border-sub-border/40">
          <div 
            className="h-full bg-accent transition-all duration-500"
            style={{ width: `${fuel.percentage}%` }}
          />
        </div>
      </div>

    </div>
  );
}