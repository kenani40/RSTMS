import { useContext } from 'react';
import { StationContext } from '../../context/StationContext';

export default function ControlsView() {
  const { activeData, toggleRelay } = useContext(StationContext);
  const relays = activeData?.relays || {};

  const controls = [
    {
      id: 'relay_ch_1',
      title: 'Main Transmitter Array',
      desc: 'High-voltage RF power grid connection',
      status: relays.relay_ch_1,
      btnLabel: relays.relay_ch_1 ? 'Disconnect Power' : 'Connect Power',
      color: 'emerald'
    },
    {
      id: 'relay_ch_2',
      title: 'Auxiliary Cooling Fans',
      desc: 'Secondary thermal exhaust management',
      status: relays.relay_ch_2,
      btnLabel: relays.relay_ch_2 ? 'Disengage Cooling' : 'Engage Cooling',
      color: 'sky'
    },
    {
      id: 'sys_override',
      title: 'Microcontroller Safe Reset',
      desc: 'Forces complete MCU soft-boot cycle',
      status: relays.sys_override,
      btnLabel: 'Trigger Safe Reset',
      color: 'rose',
      isWarning: true
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Hardware Control Rack</h1>
        <p className="text-xs font-mono text-slate-500 mt-1">
          Direct edge telemetry relay override management • {activeData?.metadata?.name || 'NSANJE_01'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {controls.map((item) => (
          <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-slate-400">
                  {item.id}
                </span>
                <span className={`h-2.5 w-2.5 rounded-full ${item.status ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`} />
              </div>

              <h3 className="text-base font-bold text-slate-900 leading-snug">{item.title}</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100">
              <button
                onClick={() => toggleRelay && toggleRelay(item.id)}
                className={`w-full py-2.5 px-4 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer ${
                  item.isWarning
                    ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200'
                    : item.status
                    ? 'bg-slate-900 hover:bg-slate-800 text-white shadow-2xs'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xs'
                }`}
              >
                {item.btnLabel}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}