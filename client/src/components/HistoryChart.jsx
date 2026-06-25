import  { useState, useContext } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { StationContext } from '../context/StationContext';

export default function HistoryChart() {
  const { activeData } = useContext(StationContext);
  const [activeTab, setActiveTab] = useState('power');
  return (
    <div className="rounded-2xl border border-sub-border bg-card-bg p-4 sm:p-6 shadow-xl w-full">
      
      {/* HEADER CONTROL BLOCK */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-sub-border/40 pb-4">
        <div>
          <h3 className="text-sm font-bold tracking-wider uppercase text-white font-mono">
            Historical Parameter Trends
          </h3>
          <p className="text-xs text-slate-400">
            Multi-curve metrics analyzed via edge sensors
          </p>
        </div>
        
        {/* Metric Selection Toggles */}
        <div className="flex bg-main-bg border border-sub-border p-1 rounded-xl self-start sm:self-center font-mono text-xs">
          <button
            onClick={() => setActiveTab('power')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
              activeTab === 'power' ? 'bg-card-hover text-accent shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Power Quality (V/A)
          </button>
          <button
            onClick={() => setActiveTab('fuel')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
              activeTab === 'fuel' ? 'bg-card-hover text-accent shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Fuel Analytics (L/hr)
          </button>
        </div>
      </div>

      {/* GRAPH CANVAS STAGE */}
      <div className="h-72 w-full text-xs font-mono">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={activeData.history}
            margin={{ top: 10, right: -5, left: -20, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="time" stroke="#64748b" tickLine={false} dy={10} />
            
            {/* Custom Tooltip Frame */}
            <Tooltip
              contentStyle={{
                backgroundColor: '#131c2e',
                borderColor: '#22314d',
                borderRadius: '12px',
                color: '#f8fafc',
                fontFamily: 'monospace'
              }}
            />
            <Legend verticalAlign="top" height={36} wrapperStyle={{ fontFamily: 'monospace', fontSize: '11px' }} />
            {activeTab === 'power' && [
              <YAxis key="v-axis" yAxisId="left" stroke="var(--color-accent)" tickLine={false} domain={['auto', 'auto']} dx={-5} />,
              <YAxis key="a-axis" yAxisId="right" orientation="right" stroke="#38bdf8" tickLine={false} domain={[0, 'auto']} dx={5} />,
              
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
                stroke="#38bdf8" // Premium Electrical Sky Blue Curve
                strokeWidth={2} 
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
                animationDuration={300}
              />
            ]}

            {/* CONDITION 2: FUEL LOGISTICS RENDERING (TANK LEVEL + RATE) */}
            {activeTab === 'fuel' && [
              <YAxis key="f-axis" yAxisId="left" stroke="var(--color-accent)" tickLine={false} domain={[0, 100]} dx={-5} />,
              <YAxis key="c-axis" yAxisId="right" orientation="right" stroke="#a855f7" tickLine={false} domain={[0, 'auto']} dx={5} />,
              
              <Line 
                key="f-line"
                yAxisId="left" 
                type="monotone" 
                dataKey="fuel" 
                name="Fuel Capacity (%)" 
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
                stroke="#a855f7" // Modern Diagnostics Purple Curve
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