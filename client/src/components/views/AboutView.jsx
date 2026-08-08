import { useContext } from 'react';
import { StationContext } from '../../context/StationContext';

export default function AboutView() {
  const { activeData } = useContext(StationContext);
  const metadata = activeData?.metadata || {};
  
  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-8">
      {/* 1. Header Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-xl shadow-xs">
            MBC
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">MBC Remote Station Telemetry</h1>
            <p className="text-xs font-mono text-slate-500 mt-0.5">
              Malawi Broadcast Corporation • Operational Edge Monitoring
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-mono font-bold border border-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            System Active
          </span>
        </div>
      </div>

      {/* 2. System Purpose Statement */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-2">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
          System Purpose & Objective
        </span>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
          The <strong>MBC Remote Station Telemetry System (RSTMS)</strong> provides continuous, real-time oversight 
          and remote edge control for MBC broadcast transmitters deployed across Malawi's hill stations. 
          It bridges micro-controller hardware telemetry (ESP32-S3) with real-time cloud data streams to detect power 
          drops, monitor chamber temperatures, track carrier RSSI health, and allow remote power relay cycling without requiring immediate physical site dispatches.
        </p>
      </div>

      {/* 3. Hardware Specs & Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-3">
            Active Edge Hardware Specs
          </span>
          <dl className="space-y-2.5 text-xs font-mono">
            <div className="flex justify-between border-b border-slate-100 pb-1.5">
              <dt className="text-slate-500">Transmitter Node:</dt>
              <dd className="font-bold text-slate-900">{metadata.name || 'NSANJE_01'}</dd>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1.5">
              <dt className="text-slate-500">Physical Location:</dt>
              <dd className="font-bold text-slate-900">{metadata.location || 'Nsanje Hill, Malawi'}</dd>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1.5">
              <dt className="text-slate-500">Microcontroller (MCU):</dt>
              <dd className="font-bold text-slate-800">{metadata.mcu || 'ESP32-S3-WROOM-1'}</dd>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-1.5">
              <dt className="text-slate-500">Firmware Build:</dt>
              <dd className="font-bold text-emerald-600">{metadata.firmwareVersion || 'v2.4.1-edge'}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Data Uplink Protocol:</dt>
              <dd className="font-bold text-slate-900">Firebase Realtime DB (WebSocket)</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-3">
            Telemetry Operational Parameters
          </span>
          <ul className="space-y-2.5 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 mt-1 shrink-0" />
              <span><strong>RF Carrier RSSI & SNR:</strong> Signal strength monitoring for Radio 1 (98.0 MHz) & Radio 2 (91.5 MHz).</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="h-2 w-2 rounded-full bg-sky-500 mt-1 shrink-0" />
              <span><strong>Environmental Safeguards:</strong> Real-time temperature & relative humidity logging inside transmitter huts.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-500 mt-1 shrink-0" />
              <span><strong>Power Grid Telemetry:</strong> Line voltage, AC current load, line frequency, and generator fuel reserve.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* 4. Engineer Standard Operating Procedures (SOP) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
          Standard Operating Procedures (SOP) for Site Engineers
        </span>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 space-y-1.5">
            <div className="font-bold text-slate-900 font-mono">1. Daily Inspection Routine</div>
            <p className="text-slate-600 leading-relaxed">
              Verify chamber temperature remains between 0°C – 35°C. Check generator fuel reserve weekly to guarantee automatic failover during main grid outages.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 space-y-1.5">
            <div className="font-bold text-slate-900 font-mono">2. Relay Control Directives</div>
            <p className="text-slate-600 leading-relaxed">
              Auxiliary cooling fans engage when chamber temp exceeds 30°C. Microcontroller resets (`sys_override`) should only be executed during unresponsive carrier streams.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 space-y-1.5">
            <div className="font-bold text-slate-900 font-mono">3. Fault Escalation Thresholds</div>
            <p className="text-slate-600 leading-relaxed">
              If carrier RSSI drops below -35 dBm or line voltage drops below 190V AC, dispatch site technicians immediately to inspect physical antenna feeds and transformers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}