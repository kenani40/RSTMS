import { useContext } from 'react';
import { StationContext } from '../../context/StationContext';

export default function ControlRack() {
  const { activeData, toggleRelay } = useContext(StationContext);
  const relays = activeData?.relays || {};

  const controls = [
    {
      id: 'relay_ch_1',
      title: 'Main Transmitter Array',
      desc: 'High-voltage RF power grid connection',
      status: relays.relay_ch_1,
      btnLabel: relays.relay_ch_1 ? 'Request Power Off' : 'Request Power On',
    },
    {
      id: 'relay_ch_2',
      title: 'Auxiliary Cooling Fans',
      desc: 'Secondary thermal exhaust management',
      status: relays.relay_ch_2,
      btnLabel: relays.relay_ch_2 ? 'Request Cooling Off' : 'Request Cooling On',
    },
    {
      id: 'sys_override',
      title: 'Microcontroller Safe Reset',
      desc: 'Forces complete MCU soft-boot cycle',
      status: relays.sys_override,
      btnLabel: 'Request Safe Reset',
      isWarning: true,
    },
  ];

  const requested = relays.requestedAt
    ? new Date(relays.requestedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
            Hardware Control Rack
          </span>
          <h2 className="text-lg font-bold text-slate-900">Edge Telemetry Relays</h2>
        </div>
      </div>

      {/* Honest capability notice -- the firmware does not yet listen for
          these commands. Buttons below write intent to Firebase, but
          nothing on the device acts on it yet. */}
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 flex items-start gap-2 mb-6">
        <svg className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
        </svg>
        <p className="text-[11px] text-amber-800 leading-relaxed">
          <strong>Not yet wired to hardware.</strong> These controls save a requested state to the
          database only — the site controller doesn't check for or act on it yet.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {controls.map((item) => (
          <div key={item.id} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-extrabold uppercase text-slate-400">
                  {item.id}
                </span>
                <span className={`h-2.5 w-2.5 rounded-full ${item.status ? 'bg-emerald-500' : 'bg-slate-300'}`} />
              </div>
              <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
              <p className="text-xs text-slate-500 mt-1">{item.desc}</p>

              <span className="inline-flex items-center mt-2.5 px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[10px] font-mono font-bold uppercase tracking-wider">
                Last requested: {item.status ? 'ON' : 'OFF'}{requested ? ` · ${requested}` : ''}
              </span>
            </div>

            <button
              onClick={() => toggleRelay && toggleRelay(item.id)}
              className={`mt-5 w-full py-2 px-3 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${
                item.isWarning
                  ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200'
                  : 'bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 shadow-2xs'
              }`}
            >
              {item.btnLabel}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}