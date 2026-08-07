import { useContext } from 'react';
import { StationContext } from '../context/StationContext';

export default function Header({ onMenuToggle }) {
  const { activeData, activeTab } = useContext(StationContext);

  if (!activeData) {
    return (
      <header className="h-16 shrink-0 border-b border-slate-200 bg-white/80 px-4 sm:px-6 md:px-10 flex items-center backdrop-blur-md sticky top-0 z-30">
        <span className="text-xs text-slate-400 font-mono">Connecting to MBC edge telemetry node…</span>
      </header>
    );
  }

  // Retrieve active radio channel metrics based on selected tab context
  const channelKey = activeTab === 'radio2' ? 'radio2' : 'radio1';
  const activeChannel = activeData.channels?.[channelKey] || activeData.channels?.radio1;
  const currentRssi = activeChannel?.rssi ?? 18;
  const isOptimal = currentRssi >= 15;

  return (
    <header className="h-16 shrink-0 border-b border-slate-200 bg-white/80 px-4 sm:px-6 md:px-10 flex items-center justify-between gap-3 backdrop-blur-md sticky top-0 z-30 shadow-xs">

      <div className="min-w-0 flex-1 flex items-center gap-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
        <div className="min-w-0">
          <h2 className="text-sm sm:text-base font-extrabold tracking-tight text-slate-900 truncate">
            {activeData.metadata?.name ?? "MBC Station"}
          </h2>
          <p className="text-[10px] sm:text-xs text-slate-500 font-mono truncate">
            {activeChannel?.name || "MBC Radio"} • {activeChannel?.frequency || "98.0 MHz"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">

        {/* Full RSSI status badge for tablet & desktop */}
        <div className="hidden sm:flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 shrink-0">
          <span className={`h-2 w-2 rounded-full shrink-0 ${isOptimal ? 'bg-emerald-500' : 'bg-rose-500'}`} />
          <span className="text-xs font-mono font-bold text-slate-700 whitespace-nowrap">
            -{currentRssi} dBm
          </span>
          <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md ${
            isOptimal ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
          }`}>
            {activeChannel?.status ?? "OPTIMAL"}
          </span>
        </div>

        {/* Mobile screen indicator dot */}
        <span
          className={`sm:hidden h-2.5 w-2.5 rounded-full shrink-0 ${isOptimal ? 'bg-emerald-500' : 'bg-rose-500'}`}
          title={`-${currentRssi} dBm · ${activeChannel?.status}`}
        />

        <button
          onClick={onMenuToggle}
          className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 md:hidden cursor-pointer transition-colors shrink-0"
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