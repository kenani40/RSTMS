import { useState, useContext } from 'react';
import { StationContext } from './context/StationContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import HistoryChart from './components/HistoryChart'; // Import the new graphing module

function App() {
  const { activeData } = useContext(StationContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-main-bg font-sans text-slate-200 antialiased selection:bg-accent selection:text-black">
      
      {/* 1. MODULAR SIDEBAR NAVIGATION FRAME */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* MAIN VIEWPORT FRAME STAGE */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* 2. MODULAR TOP CONTROL HEADER BAR */}
        <Header onMenuToggle={() => setSidebarOpen(true)} />

        {/* 3. RUNTIME DATA WORKSPACE CANVAS */}
        <main className="flex-1 p-4 sm:p-6 md:p-10 overflow-y-auto flex flex-col gap-6 max-w-5xl w-full mx-auto">
          
          {/* TOP GRID ROW: Our interactive trend graph component */}
          <div className="w-full">
            <HistoryChart />
          </div>

          {/* LOWER ROW: Telemetry Buffer Monitor info block */}
          <div className="rounded-2xl border border-accent/20 bg-card-bg p-4 sm:p-6 shadow-md transition-all duration-300">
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