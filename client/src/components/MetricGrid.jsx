import { useContext } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { StationContext } from '../context/StationContext';

// Fixed hardware value -- the SI4703 module's tuned frequency is set in
// firmware (TEST_FREQUENCY) and never sent as telemetry, so this is a
// static label, not something read from the database.
const RADIO1_FREQUENCY = '95.40 MHz';

// Small reusable trend indicator. Returns null (renders nothing) when we
// don't have two readings yet to compare -- see StationContext.trendOf.
function TrendArrow({ direction }) {
  if (!direction || direction === 'flat') return null;

  const isUp = direction === 'up';
  return (
    <svg
      className={`h-3.5 w-3.5 ${isUp ? 'text-emerald-500' : 'text-rose-500'}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d={isUp ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'}
      />
    </svg>
  );
}

export default function MetricGrid() {
  const { activeData } = useContext(StationContext);

  const env = activeData?.environment || {};
  const trends = activeData?.trends || {};
  const radio1 = activeData?.channels?.radio1 || {};
  const history = activeData?.history || [];
  const hasEnoughHistory = activeData?.hasEnoughHistory;

  const temp = env.temperature;
  const humidity = env.humidity;
  const rssi = radio1.rssi;
  const isOptimal = typeof rssi === 'number' && rssi >= 15;

  return (
    <div className="space-y-6">
      {/* 1. Environmental Gauges */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Temperature Circular Gauge */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Chamber Temp</span>
            <span className="flex items-center gap-1 text-xs font-mono font-bold text-emerald-600">
              <TrendArrow direction={trends.temperature} />
              {temp === null ? 'No data' : 'Live'}
            </span>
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
                  strokeDashoffset={238 - (238 * Math.min(Math.max(temp ?? 0, 0), 50)) / 50}
                  strokeLinecap="round"
                  className="text-emerald-500 transition-all duration-500"
                  fill="transparent"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-xl font-extrabold text-slate-900">
                  {temp !== null && temp !== undefined ? `${temp}°C` : '--'}
                </span>
              </div>
            </div>
          </div>
          <p className="text-[11px] font-mono text-slate-400 text-center">Safe range: 0°C – 45°C</p>
        </div>

        {/* Humidity Circular Gauge */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Relative Humidity</span>
            <span className="flex items-center gap-1 text-xs font-mono font-bold text-sky-600">
              <TrendArrow direction={trends.humidity} />
              {humidity === null ? 'No data' : 'Live'}
            </span>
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
                  strokeDashoffset={238 - (238 * (humidity ?? 0)) / 100}
                  strokeLinecap="round"
                  className="text-sky-500 transition-all duration-500"
                  fill="transparent"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-xl font-extrabold text-slate-900">
                  {humidity !== null && humidity !== undefined ? `${humidity}%` : '--'}
                </span>
              </div>
            </div>
          </div>
          <p className="text-[11px] font-mono text-slate-400 text-center">Target range: 30% – 70%</p>
        </div>
      </div>

      {/* 2. Power Source & Fuel -- only real fields. No voltage/current/
          frequency cards: the firmware never sends those, so showing them
          would mean displaying fabricated numbers. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Power Source</span>
          <div className="text-2xl font-black text-slate-900 mt-1">
            {env.power || '--'}
          </div>
          <span className={`text-[11px] font-mono mt-2 block ${
            env.power === 'NO POWER' ? 'text-rose-600' : 'text-emerald-600'
          }`}>
            ● {env.power === 'NO POWER' ? 'Main Grid Down' : 'Supply Active'}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Generator Fuel</span>
            <TrendArrow direction={trends.fuel} />
          </div>
          <div className="text-2xl font-black text-slate-900 mt-1">
            {env.fuel !== null && env.fuel !== undefined ? `${env.fuel}%` : '--'}
          </div>
          <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${env.fuel ?? 0}%` }}
            />
          </div>
        </div>
      </div>

      {/* 3. RF Carrier RSSI -- current value + real history line chart
          (replacing the old hardcoded bar array). */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between mb-1">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400">RF Carrier RSSI</span>
            <h3 className="text-sm font-bold text-slate-900">{radio1.name || 'MBC Radio 1'}</h3>
          </div>
          <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider ${
            isOptimal ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
          }`}>
            {radio1.status || 'UNKNOWN'}
          </span>
        </div>

        <div className="flex items-baseline gap-2 mt-3">
          <span className="text-3xl font-black text-slate-900">
            {rssi !== null && rssi !== undefined ? rssi : '--'}
          </span>
          <span className="text-sm font-mono text-slate-500">RSSI</span>
          <TrendArrow direction={trends.rssi} />
          <span className="text-xs font-mono text-slate-400 ml-auto">
            Frequency: <strong className="text-slate-600">{RADIO1_FREQUENCY}</strong>
          </span>
        </div>

        <div className="h-40 w-full mt-4">
          {hasEnoughHistory ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="time" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 10 }} tickLine={false} />
                <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 10 }} tickLine={false} axisLine={false} domain={['auto', 'auto']} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#cbd5e1',
                    borderRadius: '12px',
                    fontSize: '11px',
                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="rssi"
                  name="RSSI"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: '#10b981' }}
                  activeDot={{ r: 5 }}
                  connectNulls
                  animationDuration={300}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center">
              <p className="text-xs font-mono text-slate-400">Waiting for a second reading to plot a trend…</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}