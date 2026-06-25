import { useContext } from 'react';
import { StationContext } from '../context/StationContext';

export default function Sidebar({ isOpen, onClose }) {
  const { activeStationId, setActiveStationId, allStations } = useContext(StationContext);

  return (
    <>
      {/* Mobile Drawer Overlay Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Main Container Sidebar Frame */}
      <aside className={`
        fixed inset-y-0 left-0 w-80 border-r border-sub-border bg-card-bg p-6 flex flex-col justify-between z-50 transition-transform duration-300 ease-in-out md:sticky md:translate-x-0 md:bg-card-bg/50
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div>
          {/* System Branding Head */}
          <div className="flex items-center justify-between px-2 py-4 border-b border-sub-border/30 md:border-0">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-accent animate-pulse shadow-[0_0_10px_var(--color-accent)] transition-all duration-300" />
              <span className="font-mono text-sm tracking-widest font-black uppercase text-white">
                RSTX-SMS // OS
              </span>
            </div>
            {/* Close Button for Mobile Drawer View */}
            <button onClick={onClose} className="p-1 text-slate-500 hover:text-white md:hidden cursor-pointer">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="mt-8">
            <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Monitored Nodes
            </p>
            
            {/* Station Target Links */}
            <div className="mt-4 flex flex-col gap-2">
              {Object.keys(allStations).map((key) => {
                const station = allStations[key];
                const isSelected = activeStationId === key;
                
                const dotColorClass = 
                  key === 'radio1' ? 'bg-station-radio1' : 
                  key === 'radio2' ? 'bg-station-radio2' : 'bg-station-zodiac';

                return (
                  <button
                    key={key}
                    onClick={() => {
                      setActiveStationId(key);
                      onClose(); // Automatically close mobile drawer when clicked
                    }}
                    className={`group flex items-center justify-between rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                      isSelected 
                        ? 'bg-card-hover border-accent text-white shadow-accentGlow' 
                        : 'bg-transparent border-transparent hover:bg-card-bg text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`h-2 w-2 rounded-full ${dotColorClass}`} />
                      <div>
                        <p className="text-sm font-semibold tracking-tight">{key.toUpperCase()}</p>
                        <p className="text-xs text-slate-500">{station.metadata.location}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded-full border border-sub-border bg-main-bg ${
                      station.metadata.status === 'online' ? 'text-emerald-400' : 'text-rose-400'
                    }`}>
                      {station.metadata.status}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Authorization context tag */}
        <div className="rounded-xl bg-main-bg p-4 border border-sub-border mt-auto">
          <p className="text-xs font-semibold text-slate-300">operator_mpingwe</p>
          <p className="text-[10px] font-mono text-slate-500 mt-0.5">Role: Site Supervisor</p>
        </div>
      </aside>
    </>
  );
}