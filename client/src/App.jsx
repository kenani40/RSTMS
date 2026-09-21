import { useState, useContext } from 'react';
import { StationContext } from './context/StationContext';
import EnvParametersView from './components/views/EnvParametersView';
import { AuthContext } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MetricGrid from './components/MetricGrid';
import ControlRack from './components/views/ControlRack';
import HistoryChart from './components/HistoryChart';
import AboutView from './components/views/AboutView';
import Login from './components/Login';

function App() {
  const { activeData, loading, error, activeTab } = useContext(StationContext);
  const { isAuthenticated, authLoading } = useContext(AuthContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  if (authLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 px-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#C81E2C] border-t-transparent" />
          <p className="text-xs font-mono tracking-wider text-slate-500 uppercase font-semibold">
            Verifying...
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
            <span className="absolute h-16 w-16 rounded-full border border-[#C81E2C]/30 animate-ping [animation-duration:1.8s]" />
            <span className="absolute h-10 w-10 rounded-full border border-[#C81E2C]/50 animate-ping [animation-duration:1.8s] [animation-delay:0.3s]" />
            <span className="relative h-3 w-3 rounded-full bg-[#C81E2C] shadow-sm" />
          </div>
          <div className="space-y-1.5">
            <p className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">
            Almost there...
            </p>
          </div>
        </div>
      </div>
    );
  }
  if (error || !activeData) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 px-6">
        <div className="flex flex-col items-center gap-3 text-center max-w-sm bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-sm font-mono font-bold text-[#C81E2C]">OOPS! I have a problem</p>
          <p className="text-xs font-mono text-slate-500">
            Try Checking your network connection or refreshing the page. 
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="h-screen overflow-hidden flex bg-slate-100/70 font-sans text-slate-900 antialiased selection:bg-[#C81E2C] selection:text-white">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col min-h-0">
        <Header onMenuToggle={() => setSidebarOpen(true)} />
        <main className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 md:p-8 max-w-6xl w-full mx-auto">
          {(activeTab === 'overview' || activeTab === 'radio1') && <MetricGrid />}
          {activeTab === 'controls' && <ControlRack />}
          {activeTab === 'history' && <HistoryChart />}
          {activeTab === 'env-params' && <EnvParametersView />}
          {activeTab === 'about' && <AboutView />}
        </main>
      </div>
    </div>
  );
}

export default App;