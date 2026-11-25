import { useState, useContext } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { StationContext } from '../context/StationContext';
import { METRICS, TABS, DEFAULT_TAB, metricName } from './historyMetrics';
import HistoryPdfExport from './HistoryPdfExport';

const MONO = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

/* -------------------------------------------------------------------------- */
/* UI pieces                                                                  */
/* -------------------------------------------------------------------------- */
function CardShell({ children }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs w-full shrink-0">
      {children}
    </div>
  );
}
function CardTitle({ subtitle }) {
  return (
    <div>
      <h3 className="text-xs font-extrabold tracking-wider uppercase text-slate-800 font-mono">
        Historical Parameter Trends
      </h3>
      <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
    </div>
  );
}

// Recharts needs its axes and lines as direct children, so this returns an array.
function renderSeries({ left, right }) {
  return [
    [left, 'left'],
    [right, 'right'],
  ].flatMap(([key, side]) => {
    const m = METRICS[key];
    const isLeft = side === 'left';
    return [
      <YAxis
        key={`${key}-axis`}
        yAxisId={side}
        orientation={isLeft ? 'left' : 'right'}
        width={36}
        stroke={m.color}
        tick={{ fill: m.color }}
        tickLine={false}
        axisLine={false}
        domain={m.domain ?? ['auto', 'auto']}
      />,
      <Line
        key={`${key}-line`}
        yAxisId={side}
        type="monotone"
        dataKey={key}
        name={metricName(key)}
        stroke={m.color}
        strokeWidth={isLeft ? 2.5 : 2}
        dot={{ r: 3, fill: m.color }}
        activeDot={{ r: 5 }}
        connectNulls
        animationDuration={300}
      />,
    ];
  });
}

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

export default function HistoryChart() {
  const { activeData } = useContext(StationContext);
  const [activeTab, setActiveTab] = useState(DEFAULT_TAB);

  const history = activeData?.history || [];
  const hasEnoughHistory = activeData?.hasEnoughHistory;
  if (!hasEnoughHistory) {
    return (
      <CardShell>
        <div className="mb-4 border-b border-slate-100 pb-3">
          <CardTitle subtitle="Multi-curve telemetry analyzed via edge sensor array" />
        </div>
        <div className="h-55 flex flex-col items-center justify-center gap-2 text-center">
          <svg className="h-8 w-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14" />
          </svg>
          <p className="text-xs font-mono text-slate-400">
            Waiting for a second telemetry reading to plot a trend…
          </p>
        </div>
      </CardShell>
    );
  }

  return (
    <CardShell>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-4 border-b border-slate-100 pb-3">
        <CardTitle subtitle={`Last ${history.length} readings for this site`} />

        <div className="flex flex-wrap items-center gap-2 self-start lg:self-center font-mono text-xs">
          <div className="flex bg-slate-100 border border-slate-200/80 p-1 rounded-xl">
            {Object.entries(TABS).map(([key, tab]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                  activeTab === key
                    ? 'bg-white text-emerald-700 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <HistoryPdfExport tabKey={activeTab} />
        </div>
      </div>

      <div className="h-80 w-full text-xs font-mono">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="time" stroke="#64748b" tick={{ fill: '#64748b' }} tickLine={false} dy={8} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                borderColor: '#cbd5e1',
                borderRadius: '12px',
                color: '#0f172a',
                fontFamily: MONO,
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
              }}
            />
            <Legend
              verticalAlign="top"
              height={30}
              wrapperStyle={{ fontFamily: MONO, fontSize: '11px', color: '#475569' }}
            />
            {renderSeries(TABS[activeTab])}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </CardShell>
  );
}