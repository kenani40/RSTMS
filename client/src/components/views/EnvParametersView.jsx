const INK = '#131A1F';
const PAPER = '#EFF1F2';
const NORMAL = '#0F6F6C';   // instrument teal
const WATCH = '#B07A1E';    // brass
const TRIP = '#C81E2C';     // MBC red

export default function EnvParametersView() {
  const parameters = [
    {
      title: 'Transmitter chamber temperature',
      unit: '°C',
      normal: '18 – 28',
      watch: '29 – 38, auxiliary fans run',
      trip: 'Above 40, thermal cut-out',
      description:
        'Heat shortens the life of the RF power amplifier and pulls the MCU clock off frequency.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5">
          <path strokeLinecap="round" strokeWidth={1.6} d="M15 13V5a3 3 0 00-6 0v8a5 5 0 106 0z" />
        </svg>
      ),
    },
    {
      title: 'Relative humidity',
      unit: '%',
      normal: '30 – 55',
      watch: '56 – 70, condensation likely',
      trip: 'Above 75 or below 20, arcing and static risk',
      description:
        'Damp air corrodes contacts and invites arc-over. Air that is too dry lets static build on the boards.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M12 3s6 6.5 6 11a6 6 0 11-12 0c0-4.5 6-11 6-11z" />
        </svg>
      ),
    },
    {
      title: 'Mains supply voltage',
      unit: 'V AC',
      normal: '215 – 240',
      watch: '195 – 214, or 241 – 250',
      trip: 'Below 190 or above 255',
      description:
        'Keeps the switch-mode supplies inside tolerance so spikes and brownouts do not reach the rack.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M13 2L4.5 13.5H11L10 22l9-13H12l1-7z" />
        </svg>
      ),
    },
    {
      title: 'Carrier signal strength',
      unit: 'dBm',
      normal: '−30 to −10',
      watch: '−50 to −31',
      trip: 'Below −70, carrier lost',
      description:
        'What the monitoring node actually hears from the transmitter. The first number to check when a site goes quiet.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5">
          <path strokeLinecap="round" strokeWidth={1.6} d="M12 18.5a2 2 0 100-4 2 2 0 000 4zM8.5 15a5 5 0 017 0M5.5 12a9 9 0 0113 0" />
        </svg>
      ),
    },
    {
      title: 'Mains frequency',
      unit: 'Hz',
      normal: '49.5 – 50.5',
      watch: '48.5 – 49.4',
      trip: 'Below 48.0 or above 52.0',
      description:
        'Grid stability. Sagging frequency shortens cooling-fan motor life and loads the transformers.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M3 12h4l2-7 4 14 2-7h6" />
        </svg>
      ),
    },
    {
      title: 'Generator fuel reserve',
      unit: '% of tank',
      normal: '60 – 100',
      watch: '25 – 59, schedule a refill',
      trip: 'Below 20, refill now',
      description:
        'Enough fuel for the generator to pick up the load and hold it through a long blackout.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M4 21V8a2 2 0 012-2h6a2 2 0 012 2v13M4 21h10m4-13h1a2 2 0 012 2v6a1.5 1.5 0 01-3 0v-3h-1M7 6V4h4v2" />
        </svg>
      ),
    },
  ];

  const bands = [
    { key: 'normal', label: 'Normal', color: NORMAL },
    { key: 'watch', label: 'Watch', color: WATCH },
    { key: 'trip', label: 'Trip', color: TRIP },
  ];

  return (
    <div className="mx-auto max-w-6xl pb-12" style={{ color: INK }}>

      {/* Header */}
      <header className="border-b pb-6 mb-8" style={{ borderColor: '#D7DBDE' }}>
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div className="max-w-xl">
            <h1 className="text-[28px] sm:text-[34px] font-semibold leading-tight tracking-tight">
              Environmental and parameter thresholds
            </h1>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: '#5A666E' }}>
              Operating baselines for MBC edge nodes and transmitter shelters. Anything in the
              watch band needs a site visit booked; anything in the trip band needs one today.
            </p>
          </div>
          <div className="flex items-center gap-5 text-xs" style={{ color: '#5A666E' }}>
            {bands.map((b) => (
              <span key={b.key} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: b.color }} />
                {b.label}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {parameters.map((p) => (
          <article
            key={p.title}
            className="flex flex-col rounded-md border bg-white overflow-hidden"
            style={{ borderColor: '#D7DBDE' }}
          >
            <div className="p-5 flex-1">
              <div className="flex items-start gap-3">
                <span
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded"
                  style={{ background: PAPER, color: NORMAL }}
                >
                  {p.icon}
                </span>
                <div className="min-w-0">
                  <h2 className="text-[15px] font-semibold leading-snug">{p.title}</h2>
                  <p className="text-xs mt-0.5" style={{ color: '#7C878E' }}>
                    Measured in {p.unit}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-[13px] leading-relaxed" style={{ color: '#4C585F' }}>
                {p.description}
              </p>
            </div>

            {/* Ranges */}
            <dl className="px-5 pb-5 pt-1 text-[13px]">
              {bands.map((b) => (
                <div key={b.key} className="flex gap-3 py-1">
                  <dt
                    className="w-14 shrink-0 font-medium tabular-nums"
                    style={{ color: b.color }}
                  >
                    {b.label}
                  </dt>
                  <dd className="tabular-nums" style={{ color: '#2C363C' }}>
                    {p[b.key]}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}