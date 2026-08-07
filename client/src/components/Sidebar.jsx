import { useContext, useState } from 'react';
import { StationContext } from '../context/StationContext';
import { AuthContext } from '../context/AuthContext';

export default function Sidebar({ isOpen, onClose }) {
  const { 
    activeTab, 
    setActiveTab, 
    activeSiteId, 
    setActiveSiteId, 
    allStations 
  } = useContext(StationContext);
  
  const { user, logout } = useContext(AuthContext);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Dedicated MBC Telemetry Navigation Tabs
  const navTabs = [
    {
      id: 'overview',
      label: 'Overview',
      desc: 'Shared environment & status',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      )
    },
    {
      id: 'radio1',
      label: 'MBC Radio 1',
      desc: '98.0 MHz • Primary Channel',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: 'radio2',
      label: 'MBC Radio 2',
      desc: '91.5 MHz • FM Channel',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 000-7.072m-2.828 9.9a9 9 0 000-12.728M12 12h.01" />
        </svg>
      )
    },
    {
      id: 'history',
      label: 'RSSI History',
      desc: 'Logs & site camera images',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <>
      {/* Mobile Drawer Backdrop Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Main Light Mode Sidebar */}
      <aside className={`
        fixed inset-y-0 right-0 border-l border-slate-200 bg-white p-4 flex flex-col justify-between z-50 transition-all duration-300 ease-in-out shadow-xl md:shadow-none
        md:sticky md:left-0 md:right-auto md:border-r md:border-l-0 md:translate-x-0 md:h-screen
        ${isOpen ? 'translate-x-0 w-80' : 'translate-x-full md:translate-x-0'}
        ${isCollapsed ? 'md:w-20' : 'md:w-72'}
      `}>
        <div>
          {/* MBC Brand Header Section */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
            <div className="flex items-center gap-3 overflow-hidden">
              {/* Malawi Flag Palette Indicator Badge */}
              <div className="h-7 w-7 shrink-0 rounded-lg bg-gradient-to-br from-emerald-600 via-rose-600 to-slate-950 flex items-center justify-center text-white font-black text-xs shadow-sm">
                M
              </div>
              {(!isCollapsed || isOpen) && (
                <div className="flex flex-col">
                  <span className="font-sans text-sm tracking-tight font-extrabold uppercase text-slate-900 whitespace-nowrap">
                    MBC Telemetry
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 tracking-wider">
                    Malawi Broadcast Corp
                  </span>
                </div>
              )}
            </div>

            {/* Collapse Toggle (Desktop) / Close (Mobile) */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="hidden md:flex p-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                <svg className={`h-4 w-4 transform transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                </svg>
              </button>

              <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-800 md:hidden cursor-pointer">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* MAIN NAVIGATION TABS */}
          <div className="mt-6">
            {(!isCollapsed || isOpen) ? (
              <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-2">
                Views & Analytics
              </p>
            ) : (
              <div className="w-full border-b border-slate-200 pb-2 text-center text-[9px] font-bold text-slate-400 font-mono">
                TABS
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              {navTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      onClose();
                    }}
                    className={`flex items-center gap-3 w-full rounded-xl p-2.5 text-left transition-all duration-200 cursor-pointer border ${
                      isActive
                        ? 'bg-emerald-50/80 border-emerald-500/30 text-emerald-900 font-semibold shadow-xs'
                        : 'bg-transparent border-transparent hover:bg-slate-50 text-slate-600 hover:text-slate-900'
                    } ${isCollapsed && !isOpen ? 'justify-center p-2.5' : ''}`}
                    title={tab.label}
                  >
                    <div className={`shrink-0 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`}>
                      {tab.icon}
                    </div>

                    {(!isCollapsed || isOpen) && (
                      <div className="min-w-0">
                        <p className="text-xs font-semibold leading-tight truncate">{tab.label}</p>
                        <p className="text-[10px] text-slate-400 truncate mt-0.5">{tab.desc}</p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* MONITORED BROADCAST SITES SELECTOR */}
          <div className="mt-8 pt-4 border-t border-slate-200/60">
            {(!isCollapsed || isOpen) ? (
              <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-2">
                Active Transmitter Site
              </p>
            ) : (
              <div className="w-full border-b border-slate-200 pb-2 text-center text-[9px] font-bold text-slate-400 font-mono">
                SITE
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              {Object.keys(allStations).length > 0 ? (
                Object.keys(allStations).map((key) => {
                  const isSelected = activeSiteId === key;
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        setActiveSiteId(key);
                        onClose();
                      }}
                      className={`flex items-center justify-between rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                          : 'bg-slate-50 border-slate-200/80 text-slate-700 hover:bg-slate-100'
                      } ${isCollapsed && !isOpen ? 'justify-center p-2.5' : ''}`}
                    >
                      <div className="flex items-center gap-2.5 overflow-hidden">
                        <span className={`h-2 w-2 rounded-full shrink-0 ${isSelected ? 'bg-emerald-400 animate-pulse' : 'bg-slate-400'}`} />
                        {(!isCollapsed || isOpen) && (
                          <span className="text-xs font-bold font-mono truncate">{key}</span>
                        )}
                      </div>
                    </button>
                  );
                })
              ) : (
                /* Fallback single site button */
                <button
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs font-bold text-slate-800 font-mono w-full"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  {(!isCollapsed || isOpen) && <span>NSANJE_01</span>}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* OPERATOR USER CARD & LOGOUT */}
        <div className="flex flex-col gap-2 mt-auto pt-4 border-t border-slate-200/80">
          <div className={`rounded-xl bg-slate-50 p-3 border border-slate-200 flex items-center justify-between gap-2 overflow-hidden ${
            isCollapsed && !isOpen ? 'flex-col p-2 items-center' : ''
          }`}>
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="h-8 w-8 shrink-0 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-xs font-bold font-mono">
                {user?.username ? user.username.charAt(0).toUpperCase() : 'M'}
              </div>

              {(!isCollapsed || isOpen) && (
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">{user?.username || 'mbc_engineer'}</p>
                  <p className="text-[10px] font-mono text-emerald-700 font-semibold uppercase tracking-wider truncate">
                    {user?.role === 'site_engineer' ? 'Site Engineer' : 'MBC Operator'}
                  </p>
                </div>
              )}
            </div>

            {(!isCollapsed || isOpen) && (
              <button
                onClick={logout}
                className="p-1.5 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 text-rose-600 transition-colors cursor-pointer"
                title="Sign out session"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            )}
          </div>

          {isCollapsed && !isOpen && (
            <button
              onClick={logout}
              className="w-full py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-100 transition-colors flex items-center justify-center cursor-pointer"
              title="Sign out session"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          )}
        </div>
      </aside>
    </>
  );
}