import { useContext } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { StationContext } from '../context/StationContext';
import EnvGauge from './gauges/EnvGauge';
import TankGauge from './gauges/TankGauge';
import TrendArrow from './gauges/svg'

const RADIO1_FREQUENCY = '95.40 MHz';

export default function MetricGrid() {
  const { activeData } = useContext(StationContext);
  const env = activeData?.environment || {};
  const trends = activeData?.trends || {};
  const radio1 = activeData?.channels?.radio1 || {};
  const history = activeData?.history || [];
  const hasEnoughHistory = activeData?.hasEnoughHistory;

  const temp = env.temperature;
  const humidity = env.humidity;
  const fuel = env.fuel;
  const rssi = radio1.rssi;
  const isOptimal = typeof rssi === 'number' && rssi >= 15;

  const fuelStatus =
    fuel === null || fuel === undefined
      ? undefined
      : fuel <= 15
      ? 'CRITICAL'
      : fuel <= 35
      ? 'LOW'
      : 'OK';

  return (
    <div className="flex flex-col gap-5 lg:h-full lg:min-h-0">

      {/* 1. Temp + Hum + Power (left) alongside Tank spanning full height (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:items-stretch shrink-0 lg:h-[46%]">

        {/* Left: Temp+Hum side by side on top, Power full width below */}
        <div className="lg:col-span-2 flex flex-col gap-5 lg:min-h-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:flex-1 lg:min-h-0">
        <EnvGauge
          label="Chamber Temp"
          icon="thermometer"
          value={temp}
          unit="°C"
          min={0}
          max={50}
          safeMin={0}
          safeMax={45}
          subText="Safe range: 0°C – 45°C"
          trendSlot={<TrendArrow direction={trends.temperature} />}
        />
        <EnvGauge
          label="Relative Humidity"
          icon="droplet"
          value={humidity}
          unit="%"
          min={0}
          max={100}
          safeMin={30}
          safeMax={70}
          subText="Target range: 30% – 70%"
          trendSlot={<TrendArrow direction={trends.humidity} />}
        />
          </div>

          <div
            className="lg:flex-1 lg:min-h-0  rounded-2xl border border-slate-200 p-5 sm:pl-10 shadow-xs flex items-center gap-15 "
            style={{ backgroundColor: 'rgba(9, 24, 44, 0.05)' }}
          >
            {(() => {
              const isNoPower = env.power === 'NO POWER';
              const isGenerator = env.power === 'GENERATOR';
              const iconColor = isNoPower ? '#f43f5e' : isGenerator ? '#f59e0b' : '#10b981';
              const iconBg = isNoPower ? 'bg-rose-50' : isGenerator ? 'bg-amber-50' : 'bg-emerald-50';
              return (
                <div className={`hidden lg:flex relative shrink-0 items-center justify-center w-20 h-20 rounded-2xl ${iconBg}`}>
                  {/* soft radiating ring behind the icon — only "alive" when power is actually flowing */}
                  {!isNoPower && (
                    <span
                      className="absolute inset-0 rounded-2xl animate-ping opacity-40"
                      style={{ backgroundColor: iconColor }}
                    />
                  )}
                  {isGenerator ? (
                    <svg viewBox="0 0 24 24" className="relative w-9 h-9 animate-spin [animation-duration:3s]" fill="none" stroke={iconColor} strokeWidth={1.75}>
                      <rect x="3" y="6" width="14" height="12" rx="1.5" strokeLinejoin="round" />
                      <path d="M17 10h2.5a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5H17" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M7 10l2.4 2.6-2.4 2.4" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12 10l1.5 2.6-1.5 2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : isNoPower ? (
                    <svg viewBox="0 0 24 24" className="relative w-9 h-9 animate-pulse" fill="none" stroke={iconColor} strokeWidth={1.75}>
                      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M3 3l18 18" strokeLinecap="round" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="relative w-9 h-9 animate-pulse" fill="none" stroke={iconColor} strokeWidth={1.75}>
                      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              );
            })()}

            <div className="min-w-0 py-1">
              <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Power Source</span>
              <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1.5">
                {env.power || '--'}
              </div>
              <span className={`text-[11px] font-mono mt-2.5 block ${
                env.power === 'NO POWER' ? 'text-rose-600' : 'text-emerald-600'
              }`}>
                ● {env.power === 'NO POWER' ? 'Main Grid Down' : 'Supply Active'}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Tank spans the full height of the block */}
        <div className="lg:min-h-0">
          <TankGauge
            label="Generator Fuel"
            value={fuel}
            unit="%"
            min={0}
            max={100}
            statusText={fuelStatus}
            subText="Capacity: 0% – 100%"
            trendSlot={<TrendArrow direction={trends.fuel} />}
          />
        </div>
      </div>

      {/* 2. RF Carrier RSSI -- unchanged */}
      <div className="lg:flex-1 lg:min-h-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col">
        <div className="flex items-center justify-between mb-1 shrink-0">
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

        <div className="flex items-baseline gap-2 mt-3 flex-wrap shrink-0">
          <span className="text-3xl font-black text-slate-900">
            {rssi !== null && rssi !== undefined ? rssi : '--'}
          </span>
          <span className="text-sm font-mono text-slate-500">RSSI</span>
          <TrendArrow direction={trends.rssi} />
          <span className="text-xs font-mono text-slate-400 ml-auto">
            Frequency: <strong className="text-slate-600">{RADIO1_FREQUENCY}</strong>
          </span>
        </div>

        <div className="h-40 lg:h-auto lg:flex-1 lg:min-h-0 w-full mt-4">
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