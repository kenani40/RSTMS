export default function EnvParametersView() {
  const parameters = [
    {
      title: 'Transmitter Chamber Temp',
      unit: '°C',
      optimal: '18°C – 28°C',
      warning: '29°C – 38°C (Aux Fans On)',
      critical: '> 40°C (Thermal Trip)',
      description: 'High heat accelerates RF power amplifier failure and causes MCU frequency drift.',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 13V5a3 3 0 00-6 0v8a5 5 0 106 0z" />
        </svg>
      ),
    },
    {
      title: 'Relative Humidity (RH)',
      unit: '%',
      optimal: '30% – 55%',
      warning: '56% – 70% (Condensation)',
      critical: '> 75% or < 20% (ESD Risk)',
      description: 'High moisture causes corrosion and arc-overs; excessively dry air increases ESD risk.',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 3s6 6.5 6 11a6 6 0 11-12 0c0-4.5 6-11 6-11z" />
        </svg>
      ),
    },
    {
      title: 'Main Grid AC Voltage',
      unit: 'V AC',
      optimal: '215V – 240V',
      warning: '195V – 214V / 241V – 250V',
      critical: '< 190V (Brownout) / > 255V',
      description: 'Protects switch-mode power supplies from voltage spikes and undervoltage shutdowns.',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 2L4.5 13.5H11L10 22l9-13H12l1-7z" />
        </svg>
      ),
    },
    {
      title: 'RF Carrier RSSI Threshold',
      unit: 'dBm',
      optimal: '-30 dBm to -10 dBm',
      warning: '-50 dBm to -31 dBm',
      critical: '< -70 dBm (Carrier Loss)',
      description: 'Direct measurement of transmitter output signal strength received at the monitoring node.',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 18.5a2 2 0 100-4 2 2 0 000 4zM8.5 15a5 5 0 017 0M5.5 12a9 9 0 0113 0" />
        </svg>
      ),
    },
    {
      title: 'AC Power Frequency',
      unit: 'Hz',
      optimal: '49.5 Hz – 50.5 Hz',
      warning: '48.5 Hz – 49.4 Hz',
      critical: '< 48.0 Hz or > 52.0 Hz',
      description: 'Grid frequency stability indicator for cooling fan motor lifespans and transformer load.',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12h4l2-7 4 14 2-7h6" />
        </svg>
      ),
    },
    {
      title: 'Backup Generator Fuel',
      unit: '% Reserve',
      optimal: '60% – 100%',
      warning: '25% – 59%',
      critical: '< 20% (Refill Alert)',
      description: 'Ensures immediate automated generator start during primary grid blackouts.',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 21V8a2 2 0 012-2h6a2 2 0 012 2v13M4 21h10m4-13h1a2 2 0 012 2v6a1.5 1.5 0 01-3 0v-3h-1M7 6V4h4v2" />
        </svg>
      ),
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-10">

      {/* PAGE HEADER */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white px-6 py-6 sm:px-8 sm:py-7">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{ background: 'radial-gradient(120% 140% at 100% 0%, #C81E2C 0%, transparent 60%)' }}
        />
        <div className="relative flex items-start gap-4">
          <div className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C81E2C]/20 bg-[#C81E2C]/5 text-[#C81E2C]">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m-2 6h2m14-6h2m-2 6h2M7 7h10v10H7V7z" />
            </svg>
          </div>
          <div>
            <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-[#C81E2C]">
              Technical Specifications &amp; Guidelines
            </span>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">
              Environmental &amp; Parameter Thresholds
            </h1>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed max-w-2xl">
              Standard operational baselines for MBC edge node installations and transmitter shelters.
            </p>
          </div>
        </div>
      </div>

      {/* THRESHOLD CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {parameters.map((param, idx) => (
          <div
            key={idx}
            className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5"
          >
            {/* accent edge */}
            <span className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-[#C81E2C] to-[#E2574C] opacity-0 transition-opacity group-hover:opacity-100" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#C81E2C]">
                  {param.icon}
                </span>
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                  Unit · {param.unit}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 leading-snug">{param.title}</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                {param.description}
              </p>
            </div>

            <div className="mt-5 space-y-1.5 pt-4 border-t border-slate-100 text-[11px] font-mono">
              <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200/60">
                <span className="font-bold flex items-center gap-1.5 shrink-0">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" /> Optimal
                </span>
                <span className="text-right">{param.optimal}</span>
              </div>

              <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-amber-50 text-amber-900 border border-amber-200/60">
                <span className="font-bold flex items-center gap-1.5 shrink-0">
                  <span className="h-2 w-2 rounded-full bg-amber-500" /> Warning
                </span>
                <span className="text-right">{param.warning}</span>
              </div>

              <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-rose-50 text-rose-900 border border-rose-200/60">
                <span className="font-bold flex items-center gap-1.5 shrink-0">
                  <span className="h-2 w-2 rounded-full bg-rose-500" /> Critical
                </span>
                <span className="text-right">{param.critical}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}