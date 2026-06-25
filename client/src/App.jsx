import { useState, useContext } from 'react';
import { StationContext } from './context/StationContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MetricGrid from './components/MetricGrid';
import ControlRack from './components/ControlRack'; // Import our new control switches
import HistoryChart from './components/HistoryChart';

function App() {
  const { activeData, loading, error } = useContext(StationContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Don't render the dashboard until we actually have a real snapshot
  // from Firebase. This is the single gate that protects Header,
  // MetricGrid, ControlRack, etc. from ever seeing activeData === null.
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-main-bg px-6">
        <div className="flex flex-col items-center gap-5 text-center">

          {/* Signal acquisition rings — echoes the broadcast-tower subject */}
          <div className="relative h-16 w-16 flex items-center justify-center">
            <span className="absolute h-16 w-16 rounded-full border border-accent/30 animate-ping [animation-duration:1.8s]" />
            <span className="absolute h-10 w-10 rounded-full border border-accent/50 animate-ping [animation-duration:1.8s] [animation-delay:0.3s]" />
            <span className="relative h-3 w-3 rounded-full bg-accent shadow-[0_0_12px_var(--station-accent-glow,rgba(16,185,129,0.5))]" />
          </div>

          <div className="space-y-1.5">
            <p className="text-sm font-mono font-semibold tracking-wide text-slate-200">
              Initializing<span className="inline-block w-[1.5ch] text-left">
                <span className="animate-pulse">...</span>
              </span>
            </p>
            <p className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">
              Syncing live Data
            </p>
          </div>

          {/* Scanning bar */}
          <div className="h-1 w-40 overflow-hidden rounded-full bg-sub-border">
            <div className="h-full w-1/3 rounded-full bg-accent animate-[scan_1.4s_ease-in-out_infinite]" />
          </div>

        </div>

        <style>{`
          @keyframes scan {
            0% { transform: translateX(-100%); }
            50% { transform: translateX(150%); }
            100% { transform: translateX(-100%); }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-main-bg px-6">
        <div className="flex flex-col items-center gap-3 text-center max-w-sm">
          <div className="h-12 w-12 rounded-full border border-red-500/40 bg-red-500/10 flex items-center justify-center">
            <svg className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3.75m-9.303 3.376C1.83 17.806 2.974 20 4.928 20h14.144c1.954 0 3.098-2.194 2.231-3.874L13.972 4.126c-.967-1.872-3.696-1.872-4.663 0L1.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <p className="text-sm font-mono font-semibold text-red-400">Uplink lost</p>
          <p className="text-xs font-mono text-slate-500">
            Couldn't reach the telemetry database. Check your connection and refresh.
          </p>
        </div>
      </div>
    );
  }

  if (!activeData) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-main-bg px-6">
        <div className="flex flex-col items-center gap-3 text-center max-w-sm">
          <div className="h-12 w-12 rounded-full border border-sub-border bg-card-bg flex items-center justify-center">
            <svg className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M12 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-sm font-mono font-semibold text-slate-300">No signal</p>
          <p className="text-xs font-mono text-slate-500">
            No telemetry data found for this station in the database.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-main-bg font-sans text-slate-200 antialiased selection:bg-accent selection:text-black">
      
      {/* 1. SIDEBAR NAVIGATION */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* MAIN LAYOUT STAGE */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* 2. TOP HEADER */}
        <Header onMenuToggle={() => setSidebarOpen(true)} />

        {/* 3. CORE RUNTIME DISPLAY HUB */}
        <main className="flex-1 p-4 sm:p-6 md:p-10 overflow-y-auto flex flex-col gap-6 max-w-5xl w-full mx-auto">
          
          {/* LEVEL 1: Real-time telemetry numerical values */}
          <MetricGrid />

          {/* LEVEL 2: Downlink interactive switch relays */}
          <ControlRack />

          {/* LEVEL 3: Historical tracking analysis grids */}
          <div className="w-full">
            <HistoryChart />
          </div>

          {/* LEVEL 4: Debug raw pipeline buffer data */}
          <div className="rounded-2xl border border-sub-border bg-card-bg p-4 sm:p-6 shadow-md transition-all">
            <h3 className="text-xs sm:text-sm font-bold tracking-wider uppercase text-accent font-mono">
              Raw Telemetry Active Pipeline Buffer
            </h3>
            <pre className="mt-4 bg-main-bg p-3 sm:p-4 rounded-xl border border-sub-border text-[11px] sm:text-xs text-emerald-400 font-mono overflow-x-auto">
              {JSON.stringify(activeData, null, 2)}
            </pre>
          </div>

        </main>
      </div>

    </div>
  );
}

export default App;