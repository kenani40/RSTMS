import { useState, useContext } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { StationContext } from '../context/StationContext';

export default function HistoryChart() {
  const { activeData } = useContext(StationContext);
  const [activeTab, setActiveTab] = useState('power');

  return (
    <div className="rounded-2xl border border-sub-border bg-card-bg p-4 sm:p-5 shadow-card w-full">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 border-b border-sub-border/40 pb-3">
        <div>
          <h3 className="text-sm font-bold tracking-wider uppercase text-text-primary font-mono">
            Historical parameter trends
          </h3>
          <p className="text-xs text-text-muted">
            Multi-curve metrics analyzed via edge sensors
          </p>
        </div>

        <div className="flex bg-main-bg border border-sub-border p-1 rounded-xl self-start sm:self-center font-mono text-xs">
          <button
            onClick={() => setActiveTab('power')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
              activeTab === 'power' ? 'bg-card-hover text-accent' : 'text-text-muted hover:text-text-primary'
            }`}
          >
            Power quality (V/A)
          </button>
          <button
            onClick={() => setActiveTab('fuel')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
              activeTab === 'fuel' ? 'bg-card-hover text-accent' : 'text-text-muted hover:text-text-primary'
            }`}
          >
            Fuel analytics (L/hr)
          </button>
        </div>
      </div>

      <div className="h-[320px] w-full text-xs font-mono">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={activeData.history}
            margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-sub-border)" vertical={false} />
            <XAxis dataKey="time" stroke="var(--color-text-muted)" tickLine={false} dy={8} />

            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--color-elevated-bg)',
                borderColor: 'var(--color-sub-border)',
                borderRadius: '12px',
                color: 'var(--color-text-primary)',
                fontFamily: 'var(--font-mono)'
              }}
            />
            <Legend verticalAlign="top" height={30} wrapperStyle={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }} />

            {activeTab === 'power' && [
              <YAxis key="v-axis" yAxisId="left" width={36} stroke="var(--color-accent)" tickLine={false} axisLine={false} domain={['auto', 'auto']} />,
              <YAxis key="a-axis" yAxisId="right" orientation="right" width={30} stroke="var(--color-station-radio2)" tickLine={false} axisLine={false} domain={[0, 'auto']} />,
              <Line
                key="v-line"
                yAxisId="left"
                type="monotone"
                dataKey="voltage"
                name="Voltage (V)"
                stroke="var(--color-accent)"
                strokeWidth={2.5}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
                animationDuration={300}
              />,
              <Line
                key="a-line"
                yAxisId="right"
                type="monotone"
                dataKey="current"
                name="Current (A)"
                stroke="var(--color-station-radio2)"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
                animationDuration={300}
              />
            ]}

            {activeTab === 'fuel' && [
              <YAxis key="f-axis" yAxisId="left" width={36} stroke="var(--color-accent)" tickLine={false} axisLine={false} domain={[0, 100]} />,
              <YAxis key="c-axis" yAxisId="right" orientation="right" width={30} stroke="var(--color-station-zodiac)" tickLine={false} axisLine={false} domain={[0, 'auto']} />,
              <Line
                key="f-line"
                yAxisId="left"
                type="monotone"
                dataKey="fuel"
                name="Fuel capacity (%)"
                stroke="var(--color-accent)"
                strokeWidth={2.5}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
                animationDuration={300}
              />,
              <Line
                key="c-line"
                yAxisId="right"
                type="monotone"
                dataKey="consumption"
                name="Rate (L/hr)"
                stroke="var(--color-station-zodiac)"
                strokeWidth={2}
                dot={{ r: 3 }}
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