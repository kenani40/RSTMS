import { useState, useContext } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { StationContext } from '../context/StationContext';

export default function HistoryChart() {
  const { activeData } = useContext(StationContext);
  const [activeTab, setActiveTab] = useState('environment');

  const history = activeData?.history || [];
  const hasEnoughHistory = activeData?.hasEnoughHistory;

  // Empty state: shown until at least two telemetry records exist for
  // this site. Showing a chart with one point (or a flat fabricated line)
  // would be more misleading than just saying "not enough data yet".
  if (!hasEnoughHistory) {
    return (
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs w-full shrink-0">
        <div className="mb-4 border-b border-slate-100 pb-3">
          <h3 className="text-xs font-extrabold tracking-wider uppercase text-slate-800 font-mono">
            Historical Parameter Trends
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Multi-curve telemetry analyzed via edge sensor array
          </p>
        </div>
        <div className="h-[220px] flex flex-col items-center justify-center gap-2 text-center">
          <svg className="h-8 w-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14" />
          </svg>
          <p className="text-xs font-mono text-slate-400">
            Waiting for a second telemetry reading to plot a trend…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs w-full shrink-0">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-slate-100 pb-3">
        <div>
          <h3 className="text-xs font-extrabold tracking-wider uppercase text-slate-800 font-mono">
            Historical Parameter Trends
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Last {history.length} readings for this site
          </p>
        </div>

        <div className="flex bg-slate-100 border border-slate-200/80 p-1 rounded-xl self-start sm:self-center font-mono text-xs">
          <button
            onClick={() => setActiveTab('environment')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'environment'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Environment (°C/%)
          </button>
          <button
            onClick={() => setActiveTab('fuelSignal')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'fuelSignal'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Fuel &amp; Signal
          </button>
        </div>
      </div>

      <div className="h-[320px] w-full text-xs font-mono">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={history}
            margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="time" stroke="#64748b" tick={{ fill: '#64748b' }} tickLine={false} dy={8} />

            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                borderColor: '#cbd5e1',
                borderRadius: '12px',
                color: '#0f172a',
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)'
              }}
            />
            <Legend
              verticalAlign="top"
              height={30}
              wrapperStyle={{
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                fontSize: '11px',
                color: '#475569'
              }}
            />

            {activeTab === 'environment' && [
              <YAxis
                key="temp-axis"
                yAxisId="left"
                width={36}
                stroke="#059669"
                tick={{ fill: '#059669' }}
                tickLine={false}
                axisLine={false}
                domain={['auto', 'auto']}
              />,
              <YAxis
                key="hum-axis"
                yAxisId="right"
                orientation="right"
                width={36}
                stroke="#0284c7"
                tick={{ fill: '#0284c7' }}
                tickLine={false}
                axisLine={false}
                domain={[0, 100]}
              />,
              <Line
                key="temp-line"
                yAxisId="left"
                type="monotone"
                dataKey="temperature"
                name="Temperature (°C)"
                stroke="#059669"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#059669' }}
                activeDot={{ r: 5 }}
                connectNulls
                animationDuration={300}
              />,
              <Line
                key="hum-line"
                yAxisId="right"
                type="monotone"
                dataKey="humidity"
                name="Humidity (%)"
                stroke="#0284c7"
                strokeWidth={2}
                dot={{ r: 3, fill: '#0284c7' }}
                activeDot={{ r: 5 }}
                connectNulls
                animationDuration={300}
              />
            ]}

            {activeTab === 'fuelSignal' && [
              <YAxis
                key="fuel-axis"
                yAxisId="left"
                width={36}
                stroke="#059669"
                tick={{ fill: '#059669' }}
                tickLine={false}
                axisLine={false}
                domain={[0, 100]}
              />,
              <YAxis
                key="rssi-axis"
                yAxisId="right"
                orientation="right"
                width={36}
                stroke="#e11d48"
                tick={{ fill: '#e11d48' }}
                tickLine={false}
                axisLine={false}
                domain={['auto', 'auto']}
              />,
              <Line
                key="fuel-line"
                yAxisId="left"
                type="monotone"
                dataKey="fuel"
                name="Fuel Level (%)"
                stroke="#059669"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#059669' }}
                activeDot={{ r: 5 }}
                connectNulls
                animationDuration={300}
              />,
              <Line
                key="rssi-line"
                yAxisId="right"
                type="monotone"
                dataKey="rssi"
                name="RSSI"
                stroke="#e11d48"
                strokeWidth={2}
                dot={{ r: 3, fill: '#e11d48' }}
                activeDot={{ r: 5 }}
                connectNulls
                animationDuration={300}
              />
            ]}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}