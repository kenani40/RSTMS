
import { useContext } from 'react';
import { StationContext } from '../context/StationContext';

export default function MetricGrid() {
  const { activeData } = useContext(StationContext);

  // Safely extract telemetry payload
  const power = activeData?.power || {};
  const env = activeData?.environment || {};
  const radio1 = activeData?.channels?.radio1 || {};

  const temp = env.temperature ?? 28.4;
  const humidity = env.humidity ?? 52.0;
  const rssi = radio1.rssi ?? -18;

  return (
    <div className="space-y-6">
      {/* 1. Environmental Gauges & RSSI Live Signal */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Temperature Circular Gauge */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Chamber Temp</span>
            <span className="text-xs font-mono font-bold text-emerald-600">Optimal</span>
          </div>
          <div className="flex items-center justify-around py-4">
            <div className="relative flex items-center justify-center">
              <svg className="w-24 h-24 transform -rotate-90">
                <circle cx="48" cy="48" r="38" stroke="currentColor" strokeWidth="8" className="text-slate-100" fill="transparent" />
                <circle
                  cx="48"
                  cy="48"
                  r="38"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeDasharray={238}
                  strokeDashoffset={238 - (238 * Math.min(temp, 50)) / 50}
                  strokeLinecap="round"
                  className="text-emerald-500 transition-all duration-500"
                  fill="transparent"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-xl font-extrabold text-slate-900">{temp}°C</span>
              </div>
            </div>
          </div>
          <p className="text-[11px] font-mono text-slate-400 text-center">Safe range: 0°C – 45°C</p>
        </div>

        {/* Humidity Circular Gauge */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Relative Humidity</span>
            <span className="text-xs font-mono font-bold text-sky-600">Nominal</span>
          </div>
          <div className="flex items-center justify-around py-4">
            <div className="relative flex items-center justify-center">
              <svg className="w-24 h-24 transform -rotate-90">
                <circle cx="48" cy="48" r="38" stroke="currentColor" strokeWidth="8" className="text-slate-100" fill="transparent" />
                <circle
                  cx="48"
                  cy="48"
                  r="38"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeDasharray={238}
                  strokeDashoffset={238 - (238 * humidity) / 100}
                  strokeLinecap="round"
                  className="text-sky-500 transition-all duration-500"
                  fill="transparent"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-xl font-extrabold text-slate-900">{humidity}%</span>
              </div>
            </div>
          </div>
          <p className="text-[11px] font-mono text-slate-400 text-center">Target range: 30% – 70%</p>
        </div>

        {/* Live RSSI Signal Gauge Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400">RF Carrier RSSI</span>
            <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold">
              {radio1.status || 'OPTIMAL'}
            </span>
          </div>
          <div className="py-3">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-900">{rssi}</span>
              <span className="text-sm font-mono text-slate-500">dBm</span>
            </div>
            <p className="text-xs font-mono text-slate-500 mt-1">
              Frequency: <strong className="text-slate-800">{radio1.frequency || '98.0 MHz'}</strong>
            </p>
            {/* RSSI Bar Level Indicator */}
            <div className="mt-4 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(0, Math.min(100, (100 + rssi)))}%` }}
              />
            </div>
          </div>
          <p className="text-[11px] font-mono text-slate-400">SNR: {radio1.snr ?? -92} dB</p>
        </div>
      </div>

      {/* 2. Power Telemetry Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Line Voltage */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Line Voltage</span>
          <div className="text-2xl font-black text-slate-900 mt-1">
            {power.voltage ? `${power.voltage} V AC` : '230 V AC'}
          </div>
          <span className="text-[11px] font-mono text-emerald-600 mt-2 block">● Main Grid Active</span>
        </div>

        {/* Current Demand */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Current Demand</span>
          <div className="text-2xl font-black text-slate-900 mt-1">
            {power.current ? `${power.current} A` : '14.2 A'}
          </div>
          <span className="text-[11px] font-mono text-slate-500 mt-2 block">
            Active Load: {power.voltage && power.current ? `${Math.round(power.voltage * power.current)} W` : '3266 W'}
          </span>
        </div>

        {/* Line Frequency */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Line Frequency</span>
          <div className="text-2xl font-black text-slate-900 mt-1">
            {power.frequency ? `${power.frequency} Hz` : '50.0 Hz'}
          </div>
          <span className="text-[11px] font-mono text-slate-500 mt-2 block">Power Factor: 0.98</span>
        </div>

        {/* Fuel Gauge */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Generator Fuel</span>
          <div className="text-2xl font-black text-slate-900 mt-1">
            {power.fuelLevel ?? 85}%
          </div>
          <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full"
              style={{ width: `${power.fuelLevel ?? 85}%` }}
            />
          </div>
        </div>
      </div>

      {/* 3. RSSI Live Stream Chart */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Live Telemetry Trend</span>
            <h3 className="text-sm font-bold text-slate-900">Carrier RSSI History (-dBm)</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">Realtime Stream</span>
        </div>

        <div className="h-32 w-full flex items-end gap-1.5 pt-4">
          {[-22, -20, -19, -21, -18, -17, -19, -18, -20, -18, -18].map((val, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
              <div
                className="w-full bg-emerald-500/80 hover:bg-emerald-600 rounded-t-md transition-all"
                style={{ height: `${Math.max(10, (100 + val) * 1.5)}px` }}
              />
              <span className="text-[9px] font-mono text-slate-400 hidden sm:block">{val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}