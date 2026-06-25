import { useContext } from 'react';
import { StationContext } from '../context/StationContext';

export default function ControlRack() {
  const { activeStationId, activeData, toggleRelay } = useContext(StationContext);
  const { control } = activeData;

  return (
    <div className="rounded-2xl border border-sub-border bg-card-bg p-4 sm:p-6 shadow-xl w-full">
      <div>
        <h3 className="text-sm font-bold tracking-wider uppercase text-white font-mono">
          Hardware Control Rack
        </h3>
        <p className="text-xs text-slate-400">
          Direct downlink interface to the 2-Channel Relay sub-circuit
        </p>
      </div>

      {/* RACK SWITCH GRID */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* RELAY CHANNEL 1 TOGGLE */}
        <div className="rounded-xl bg-main-bg border border-sub-border p-4 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-300">RELAY_CH_1</span>
              <span className={`h-2 w-2 rounded-full transition-all duration-300 ${
                control.relay1 ? 'bg-accent shadow-[0_0_8px_var(--color-accent)]' : 'bg-slate-700'
              }`} />
            </div>
            <p className="text-sm font-bold text-white mt-2">Main Transmitter Array</p>
            <p className="text-[11px] text-slate-500">Controls high-voltage RF power grid line</p>
          </div>

          <button
            onClick={() => toggleRelay(activeStationId, 'relay1')}
            className={`w-full py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
              control.relay1 
                ? 'bg-accent/10 border-accent text-accent shadow-accentGlow' 
                : 'bg-card-bg border-sub-border text-slate-400 hover:text-slate-200'
            }`}
          >
            {control.relay1 ? 'DISCONNECT POWER' : 'CONNECT POWER'}
          </button>
        </div>

        {/* RELAY CHANNEL 2 TOGGLE */}
        <div className="rounded-xl bg-main-bg border border-sub-border p-4 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-300">RELAY_CH_2</span>
              <span className={`h-2 w-2 rounded-full transition-all duration-300 ${
                control.relay2 ? 'bg-accent shadow-[0_0_8px_var(--color-accent)]' : 'bg-slate-700'
              }`} />
            </div>
            <p className="text-sm font-bold text-white mt-2">Auxiliary Cooling Fans</p>
            <p className="text-[11px] text-slate-500">Handles secondary exhaust exhaust flow</p>
          </div>

          <button
            onClick={() => toggleRelay(activeStationId, 'relay2')}
            className={`w-full py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
              control.relay2 
                ? 'bg-accent/10 border-accent text-accent shadow-accentGlow' 
                : 'bg-card-bg border-sub-border text-slate-400 hover:text-slate-200'
            }`}
          >
            {control.relay2 ? 'KILL COOLING' : 'ENGAGE COOLING'}
          </button>
        </div>

        {/* CONTROLLER SAFE RESET (CRITICAL OVERRIDE) */}
        <div className="rounded-xl bg-main-bg border border-sub-border p-4 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-rose-500">SYS_OVERRIDE</span>
              <span className={`h-2 w-2 rounded-full transition-all duration-300 ${
                control.safeReset ? 'bg-rose-500 animate-pulse shadow-[0_0_8px_#ef4444]' : 'bg-slate-700'
              }`} />
            </div>
            <p className="text-sm font-bold text-white mt-2">Microcontroller Safe Reset</p>
            <p className="text-[11px] text-slate-500">Forces complete hardware soft-boot cycle</p>
          </div>

          <button
            onClick={() => toggleRelay(activeStationId, 'safeReset')}
            className={`w-full py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
              control.safeReset 
                ? 'bg-rose-950/40 border-rose-500 text-rose-400 shadow-[0_0_15px_rgba(239,68,68,0.1)]' 
                : 'bg-card-bg border-sub-border text-slate-500 hover:text-rose-400 hover:border-rose-500/50'
            }`}
          >
            {control.safeReset ? 'RESET LATCHED' : 'TRIGGER SAFE RESET'}
          </button>
        </div>

      </div>
    </div>
  );
}