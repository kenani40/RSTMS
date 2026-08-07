import { useContext } from 'react';
import { StationContext } from '../context/StationContext';

export default function ControlRack() {
  const { activeStationId, activeData, toggleRelay } = useContext(StationContext);
  const { control } = activeData;

  return (
    <div className="rounded-2xl border border-sub-border bg-card-bg p-4 sm:p-5 shadow-card w-full shrink-0">
      <div>
        <h3 className="text-sm font-bold tracking-wider uppercase text-text-primary font-mono">
          Hardware control rack
        </h3>
      </div>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">

        <div className="rounded-xl bg-main-bg border border-sub-border p-3.5 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-text-secondary">RELAY_CH_1</span>
              <span className={`h-2 w-2 rounded-full transition-all duration-300 ${
                control.relay1 ? 'bg-accent shadow-accentGlow' : 'bg-sub-border'
              }`} />
            </div>
            <p className="text-sm font-bold text-text-primary mt-2">Main transmitter array</p>
            <p className="text-[11px] text-text-muted">Controls high-voltage RF power grid line</p>
          </div>

          <button
            onClick={() => toggleRelay(activeStationId, 'relay1')}
            className={`w-full py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
              control.relay1
                ? 'bg-accent/10 border-accent text-accent shadow-accentGlow'
                : 'bg-card-bg border-sub-border text-text-secondary hover:text-text-primary'
            }`}
          >
            {control.relay1 ? 'Disconnect power' : 'Connect power'}
          </button>
        </div>

        <div className="rounded-xl bg-main-bg border border-sub-border p-3.5 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-text-secondary">RELAY_CH_2</span>
              <span className={`h-2 w-2 rounded-full transition-all duration-300 ${
                control.relay2 ? 'bg-accent shadow-accentGlow' : 'bg-sub-border'
              }`} />
            </div>
            <p className="text-sm font-bold text-text-primary mt-2">Auxiliary cooling fans</p>
            <p className="text-[11px] text-text-muted">Handles secondary exhaust flow</p>
          </div>

          <button
            onClick={() => toggleRelay(activeStationId, 'relay2')}
            className={`w-full py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
              control.relay2
                ? 'bg-accent/10 border-accent text-accent shadow-accentGlow'
                : 'bg-card-bg border-sub-border text-text-secondary hover:text-text-primary'
            }`}
          >
            {control.relay2 ? 'Kill cooling' : 'Engage cooling'}
          </button>
        </div>

        <div className="rounded-xl bg-main-bg border border-sub-border p-3.5 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-station-zodiac">SYS_OVERRIDE</span>
              <span className={`h-2 w-2 rounded-full transition-all duration-300 ${
                control.safeReset ? 'bg-station-zodiac animate-pulse shadow-[0_0_8px_var(--color-station-zodiac)]' : 'bg-sub-border'
              }`} />
            </div>
            <p className="text-sm font-bold text-text-primary mt-2">Microcontroller safe reset</p>
            <p className="text-[11px] text-text-muted">Forces complete hardware soft-boot cycle</p>
          </div>

          <button
            onClick={() => toggleRelay(activeStationId, 'safeReset')}
            className={`w-full py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
              control.safeReset
                ? 'bg-station-zodiac/10 border-station-zodiac text-station-zodiac shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                : 'bg-card-bg border-sub-border text-text-muted hover:text-station-zodiac hover:border-station-zodiac/50'
            }`}
          >
            {control.safeReset ? 'Reset latched' : 'Trigger safe reset'}
          </button>
        </div>

      </div>
    </div>
  );
}