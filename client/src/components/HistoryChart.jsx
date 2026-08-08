import { useState, useContext } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { StationContext } from '../context/StationContext';

export default function HistoryChart() {
  const { activeData } = useContext(StationContext);
  const [activeTab, setActiveTab] = useState('power');

  if (!activeData?.history) return null;

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs w-full shrink-0">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-slate-100 pb-3">
        <div>
          <h3 className="text-xs font-extrabold tracking-wider uppercase text-slate-800 font-mono">
            Historical Parameter Trends
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Multi-curve telemetry analyzed via edge sensor array
          </p>
        </div>

        <div className="flex bg-slate-100 border border-slate-200/80 p-1 rounded-xl self-start sm:self-center font-mono text-xs">
          <button
            onClick={() => setActiveTab('power')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'power'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Power Quality (V/A)
          </button>
          <button
            onClick={() => setActiveTab('fuel')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'fuel'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Fuel Analytics (L/hr)
          </button>
        </div>
      </div>

      <div className="h-[320px] w-full text-xs font-mono">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={activeData.history}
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

            {activeTab === 'power' && [
              <YAxis
                key="v-axis"
                yAxisId="left"
                width={36}
                stroke="#059669"
                tick={{ fill: '#059669' }}
                tickLine={false}
                axisLine={false}
                domain={['auto', 'auto']}
              />,
              <YAxis
                key="a-axis"
                yAxisId="right"
                orientation="right"
                width={30}
                stroke="#0284c7"
                tick={{ fill: '#0284c7' }}
                tickLine={false}
                axisLine={false}
                domain={[0, 'auto']}
              />,
              <Line
                key="v-line"
                yAxisId="left"
                type="monotone"
                dataKey="voltage"
                name="Voltage (V)"
                stroke="#059669"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#059669' }}
                activeDot={{ r: 5 }}
                animationDuration={300}
              />,
              <Line
                key="a-line"
                yAxisId="right"
                type="monotone"
                dataKey="current"
                name="Current (A)"
                stroke="#0284c7"
                strokeWidth={2}
                dot={{ r: 3, fill: '#0284c7' }}
                activeDot={{ r: 5 }}
                animationDuration={300}
              />
            ]}

            {activeTab === 'fuel' && [
              <YAxis
                key="f-axis"
                yAxisId="left"
                width={36}
                stroke="#059669"
                tick={{ fill: '#059669' }}
                tickLine={false}
                axisLine={false}
                domain={[0, 100]}
              />,
              <YAxis
                key="c-axis"
                yAxisId="right"
                orientation="right"
                width={30}
                stroke="#e11d48"
                tick={{ fill: '#e11d48' }}
                tickLine={false}
                axisLine={false}
                domain={[0, 'auto']}
              />,
              <Line
                key="f-line"
                yAxisId="left"
                type="monotone"
                dataKey="fuel"
                name="Fuel Capacity (%)"
                stroke="#059669"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#059669' }}
                activeDot={{ r: 5 }}
                animationDuration={300}
              />,
              <Line
                key="c-line"
                yAxisId="right"
                type="monotone"
                dataKey="consumption"
                name="Rate (L/hr)"
                stroke="#e11d48"
                strokeWidth={2}
                dot={{ r: 3, fill: '#e11d48' }}
                activeDot={{ r: 5 }}
                animationDuration={300}
              />
            ]}

          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}