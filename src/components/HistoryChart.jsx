import { useContext } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { StationContext } from '../context/StationContext';

export default function HistoryChart() {
  const { activeData } = useContext(StationContext);

  return (
    <div className="rounded-2xl border border-sub-border bg-card-bg p-4 sm:p-6 shadow-xl w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h3 className="text-sm font-bold tracking-wider uppercase text-white font-mono">
            Voltage Transients & Trends
          </h3>
          <p className="text-xs text-slate-400">
            6-Hour moving history monitored via PZEM-004T sub-circuit
          </p>
        </div>
        
        {/* Simple live status dot marker */}
        <div className="flex items-center gap-2 self-start sm:self-center bg-main-bg border border-sub-border px-2.5 py-1 rounded-full">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-ping" />
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Live Logging</span>
        </div>
      </div>

      {/* Responsive Graph Canvas Frame */}
      <div className="h-64 w-full text-xs font-mono">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={activeData.history}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              {/* Dynamic Glowing Background Gradient mapping layout color properties */}
              <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.25} />
                <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            {/* Subtle Industrial Grid Matrix Line Styling */}
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            
            <XAxis 
              dataKey="time" 
              stroke="#64748b" 
              tickLine={false} 
              dy={10} 
            />
            
            <YAxis 
              stroke="#64748b" 
              tickLine={false} 
              domain={['auto', 'auto']} 
              dx={-5}
            />
            
            {/* Customized Premium Dark Mode Popup Tooltip */}
            <Tooltip
              contentStyle={{
                backgroundColor: '#131c2e',
                borderColor: '#22314d',
                borderRadius: '12px',
                color: '#f8fafc',
                fontFamily: 'monospace'
              }}
              cursor={{ stroke: '#22314d', strokeWidth: 1 }}
            />

            {/* Main Telemetry Area Line Path */}
            <Area
              type="monotone"
              dataKey="voltage"
              name="Voltage (V)"
              stroke="var(--color-accent)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#chartGlow)"
              animationDuration={400}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}