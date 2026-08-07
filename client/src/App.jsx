import { useState, useContext } from 'react';
import { StationContext } from './context/StationContext';
import { AuthContext } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MetricGrid from './components/MetricGrid';
import ControlRack from './components/ControlRack';
import HistoryChart from './components/HistoryChart';
import Login from './components/Login';

function App() {
  const { activeData, loading, error } = useContext(StationContext);
  const { isAuthenticated, authLoading } = useContext(AuthContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (authLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 px-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
          <p className="text-xs font-mono tracking-wider text-slate-500 uppercase font-semibold">
            Verifying security session…
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 px-6">
        <div className="flex flex-col items-center gap-5 text-center">
          <div className="relative h-16 w-16 flex items-center justify-center">
            <span className="absolute h-16 w-16 rounded-full border border-emerald-500/30 animate-ping [animation-duration:1.8s]" />
            <span className="absolute h-10 w-10 rounded-full border border-emerald-500/50 animate-ping [animation-duration:1.8s] [animation-delay:0.3s]" />
            <span className="relative h-3 w-3 rounded-full bg-emerald-600 shadow-sm" />
          </div>
          <div className="space-y-1.5">
            <p className="text-sm font-mono font-bold tracking-wide text-slate-800">
              Initializing MBC Telemetry
            </p>
            <p className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">
              Syncing edge node payload
            </p>
          </div>
          <div className="h-1.5 w-40 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full w-1/3 rounded-full bg-emerald-600 animate-[scan_1.4s_ease-in-out_infinite]" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 px-6">
        <div className="flex flex-col items-center gap-3 text-center max-w-sm bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="h-12 w-12 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center">
            <svg className="h-6 w-6 text-rose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3.75m-9.303 3.376C1.83 17.806 2.974 20 4.928 20h14.144c1.954 0 3.098-2.194 2.231-3.874L13.972 4.126c-.967-1.872-3.696-1.872-4.663 0L1.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <p className="text-sm font-mono font-bold text-rose-700">Uplink Lost</p>
          <p className="text-xs font-mono text-slate-500">
            Couldn't reach the telemetry database. Check network connection and refresh.
          </p>
        </div>
      </div>
    );
  }

  if (!activeData) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 px-6">
        <div className="flex flex-col items-center gap-3 text-center max-w-sm bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="h-12 w-12 rounded-full border border-slate-200 bg-slate-50 flex items-center justify-center">
            <svg className="h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M12 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-sm font-mono font-bold text-slate-700">No Telemetry Signal</p>
          <p className="text-xs font-mono text-slate-500">
            No active data stream found for this site location in the database.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden flex bg-slate-100/70 font-sans text-slate-900 antialiased selection:bg-emerald-500 selection:text-white">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 min-w-0 flex flex-col min-h-0">
        <Header onMenuToggle={() => setSidebarOpen(true)} />

        <main className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 md:p-8 flex flex-col gap-5 max-w-6xl w-full mx-auto">
          <MetricGrid />
          <ControlRack />
          <HistoryChart />
        </main>
      </div>
    </div>
  );
}

export default App;