import { useContext } from 'react';
import { StationContext } from '../context/StationContext';


const RADIO1_FREQUENCY = '95.40 MHz';

export default function Header({ onMenuToggle }) {
  const { activeData } = useContext(StationContext);

  if (!activeData) {
    return (
      <header className="h-16 shrink-0 border-b border-[#26344A] bg-gradient-to-r from-[#09182C] via-[#5A1420] to-[#C81E2C] px-4 sm:px-6 md:px-10 flex items-center backdrop-blur-md sticky top-0 z-30">
        <span className="text-xs text-white/70 font-mono">Almost there…</span>
      </header>
    );
  }

  const activeChannel = activeData.channels?.radio1 || {};
  const currentRssi = activeChannel.rssi;
  const hasRssi = currentRssi !== null && currentRssi !== undefined;
  const isOptimal = hasRssi && currentRssi >= 15;

  return (
    <header className="h-16 shrink-0 border-b border-[#26344A] bg-gradient-to-r from-[#09182C] via-[#5A1420] to-[#C81E2C] px-4 sm:px-6 md:px-10 flex items-center justify-between gap-3 backdrop-blur-md sticky top-0 z-30 shadow-md">

      <div className="min-w-0 flex-1 flex items-center gap-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
        <div className="min-w-0">
          <h2 className="text-sm sm:text-base font-extrabold tracking-tight text-white truncate">
            {activeData.metadata?.name ?? "unknown station"}
          </h2>
          <p className="text-[10px] sm:text-xs text-white/70 font-mono truncate">
            {activeChannel.name || "MBC Radio 1"} • {RADIO1_FREQUENCY}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">

        {/* Full RSSI status badge for tablet & desktop */}
        <div className="hidden sm:flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 shrink-0 backdrop-blur-sm">
          <span className={`h-2 w-2 rounded-full shrink-0 ${
            !hasRssi ? 'bg-white/40' : isOptimal ? 'bg-emerald-400' : 'bg-white'
          }`} />
          <span className="text-xs font-mono font-bold text-white whitespace-nowrap">
            {hasRssi ? `RSSI ${currentRssi}` : 'No signal data'}
          </span>
          {hasRssi && (
            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md ${
              isOptimal ? 'bg-emerald-400/20 text-emerald-200' : 'bg-white text-[#C81E2C]'
            }`}>
              {activeChannel.status ?? "UNKNOWN"}
            </span>
          )}
        </div>

        {/* Mobile screen indicator dot */}
        <span
          className={`sm:hidden h-2.5 w-2.5 rounded-full shrink-0 ${
            !hasRssi ? 'bg-white/40' : isOptimal ? 'bg-emerald-400' : 'bg-white'
          }`}
          title={hasRssi ? `RSSI ${currentRssi} · ${activeChannel.status}` : 'No signal data'}
        />

        <button
          onClick={onMenuToggle}
          className="p-2 rounded-xl border border-white/15 bg-white/10 text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 md:hidden cursor-pointer transition-colors shrink-0"
          title="Open station menu"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

      </div>
    </header>
  );
}