import { useContext, useState } from "react";
import { StationContext } from "../context/StationContext";
import { AuthContext } from "../context/AuthContext";

export default function Sidebar({ isOpen, onClose }) {
  const {
    activeTab,
    setActiveTab,
    activeSiteId,
    setActiveSiteId,
    allStations,
  } = useContext(StationContext);

  const { user, logout } = useContext(AuthContext);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const mainTabs = [
    {
      id: "overview",
      label: "Overview",
      desc: "Shared environment & gauges",
      icon: (
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
          />
        </svg>
      ),
    },
    {
      id: "radio1",
      label: "MBC Radio 1",
      desc: "95.40 MHz • Primary Channel",
      icon: (
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      id: "radio2",
      label: "MBC Radio 2",
      desc: "Not installed",
      disabled: true,
      icon: (
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 000-7.072m-2.828 9.9a9 9 0 000-12.728M12 12h.01"
          />
        </svg>
      ),
    },
    {
      id: "controls",
      label: "Hardware Controls",
      desc: "Relays & site overrides",
      icon: (
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
          />
        </svg>
      ),
    },
    {
      id: "history",
      label: "RSSI History",
      desc: "Logs & site camera images",
      icon: (
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      id: "env-params",
      label: "Env Parameters",
      desc: "Operating ranges & specs",
      icon: (
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m-2 6h2m14-6h2m-2 6h2M7 7h10v10H7V7z"
          />
        </svg>
      ),
    },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
        fixed inset-y-0 left-0 border-r border-slate-200 bg-white p-4 flex flex-col justify-between z-50 transition-all duration-300 shadow-2xl md:shadow-none
        md:sticky md:translate-x-0 md:h-screen
        ${isOpen ? "translate-x-0 w-80" : "-translate-x-full md:translate-x-0"}
        ${isCollapsed ? "md:w-20" : "md:w-72"}
      `}
      >
        <div className="flex flex-col min-h-0 flex-1">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-200/80 shrink-0">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="h-8 w-8 shrink-0 rounded-xl bg-gradient-to-br from-emerald-600 via-rose-600 to-slate-950 flex items-center justify-center text-white font-black text-xs">
                M
              </div>
              {(!isCollapsed || isOpen) && (
                <div className="flex flex-col min-w-0">
                  <span className="font-sans text-xs sm:text-sm font-extrabold uppercase text-slate-900 truncate">
                    MBC Telemetry
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 truncate">
                    Malawi Broadcast Corp
                  </span>
                </div>
              )}
            </div>

            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden md:flex p-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 cursor-pointer"
            >
              <svg
                className={`h-4 w-4 transform transition-transform ${isCollapsed ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
                />
              </svg>
            </button>
          </div>

          {/* Navigation Items */}
          <div className="mt-5 overflow-y-auto flex-1 pr-0.5 space-y-6">
            <div>
              {(!isCollapsed || isOpen) && (
                <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-2">
                  Views & Control
                </p>
              )}

              <div className="flex flex-col gap-1">
                {mainTabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      disabled={tab.disabled}
                      onClick={() => {
                        if (tab.disabled) return;
                        setActiveTab(tab.id);
                        onClose();
                      }}
                      title={tab.disabled ? "Hardware not installed" : undefined}
                      className={`flex items-center gap-3 w-full rounded-xl p-2.5 text-left border transition-all ${
                        tab.disabled
                          ? "cursor-not-allowed opacity-50 border-transparent text-slate-400"
                          : isActive
                          ? "bg-emerald-50 border-emerald-500/30 text-emerald-950 font-semibold cursor-pointer"
                          : "border-transparent text-slate-600 hover:bg-slate-50 cursor-pointer"
                      } ${isCollapsed && !isOpen ? "justify-center" : ""}`}
                    >
                      <div
                        className={
                          tab.disabled
                            ? "text-slate-300"
                            : isActive
                            ? "text-emerald-600"
                            : "text-slate-400"
                        }
                      >
                        {tab.icon}
                      </div>
                      {(!isCollapsed || isOpen) && (
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold leading-tight truncate">
                            {tab.label}
                          </p>
                          <p className="text-[10px] text-slate-400 truncate mt-0.5">
                            {tab.desc}
                          </p>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Site Picker */}
            <div className="pt-4 border-t border-slate-200/80">
              {(!isCollapsed || isOpen) && (
                <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono mb-2">
                  Transmitter Site
                </p>
              )}
              <div className="flex flex-col gap-1">
                {Object.keys(allStations || { NSANJE_01: {} }).map((key) => {
                  const isSelected = activeSiteId === key;
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        setActiveSiteId(key);
                        onClose();
                      }}
                      className={`flex items-center gap-2.5 rounded-xl border p-2 text-xs font-mono font-bold cursor-pointer ${
                        isSelected
                          ? "bg-slate-900 border-slate-900 text-white"
                          : "bg-slate-50 border-slate-200 text-slate-700"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${isSelected ? "bg-emerald-400 animate-pulse" : "bg-slate-400"}`}
                      />
                      {(!isCollapsed || isOpen) && <span>{key}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer with Dedicated About Tab */}
        <div className="pt-4 border-t border-slate-200/80 space-y-2 shrink-0">
          <button
            onClick={() => {
              setActiveTab("about");
              onClose();
            }}
            className={`flex items-center gap-2.5 w-full rounded-xl p-2 text-xs font-bold font-mono transition-colors cursor-pointer ${
              activeTab === "about"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            } ${isCollapsed && !isOpen ? "justify-center" : ""}`}
          >
            <svg
              className="h-4 w-4 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {(!isCollapsed || isOpen) && <span>About System</span>}
          </button>

          {/* User Profile */}
          <div className="rounded-xl bg-slate-50 p-2.5 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="h-7 w-7 shrink-0 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">
                {user?.username?.charAt(0).toUpperCase() || "M"}
              </div>
              {(!isCollapsed || isOpen) && (
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {user?.username || "mkenani"}
                  </p>
                  <p className="text-[9px] font-mono text-emerald-700 font-bold uppercase">
                    {user?.role || "SITE ENGINEER"}
                  </p>
                </div>
              )}
            </div>

            {(!isCollapsed || isOpen) && (
              <button
                onClick={logout}
                className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                title="Sign Out"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}