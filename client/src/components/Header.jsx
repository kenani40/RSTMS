import { useContext } from 'react';
import { StationContext } from '../context/StationContext';

export default function Header({ onMenuToggle }) {
  const { activeData } = useContext(StationContext);

  // Defensive guard: App.jsx already gates rendering until activeData
  // exists, but Header shouldn't assume that and crash if ever rendered
  // standalone, mid-transition, or before the gate runs.
  if (!activeData) {
    return (
      <header className="h-20 border-b border-sub-border bg-card-bg/20 px-4 sm:px-6 md:px-10 flex items-center backdrop-blur-md sticky top-0 z-30">
        <span className="text-xs text-slate-500 font-mono">Loading station data...</span>
      </header>
    );
  }

  return (
    <header className="h-20 border-b border-sub-border bg-card-bg/20 px-4 sm:px-6 md:px-10 flex items-center justify-between backdrop-blur-md sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button 
          onClick={onMenuToggle}
          className="p-2 -ml-2 rounded-lg border border-sub-border bg-card-bg text-slate-400 hover:text-white md:hidden cursor-pointer"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div>
          <h2 className="text-base sm:text-lg font-bold tracking-tight text-white transition-colors duration-300">
            {activeData.metadata?.name ?? "Unknown Station"}
          </h2>
          <p className="text-[10px] sm:text-xs text-slate-400 font-mono">
            Live Edge Node Latency Stream via GPRS
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right hidden sm:block">
          <span className="text-[10px] block font-mono text-slate-500 uppercase">RSSI Signal Strength</span>
          <span className="text-xs font-mono font-bold text-accent transition-colors duration-300">
            {activeData.network?.rssi ?? "--"} dBm ({activeData.network?.quality ?? "n/a"})
          </span>
        </div>
      </div>
    </header>
  );
}