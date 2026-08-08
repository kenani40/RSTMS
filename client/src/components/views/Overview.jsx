import { useContext } from 'react'; // Add useContext here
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
      btnLabel: relays.relay_ch_1 ? 'Disconnect Power' : 'Connect Power',
    },
    {
      id: 'relay_ch_2',
      title: 'Auxiliary Cooling Fans',
      desc: 'Secondary thermal exhaust management',
      status: relays.relay_ch_2,
      btnLabel: relays.relay_ch_2 ? 'Disengage Cooling' : 'Engage Cooling',
    },
    {
      id: 'sys_override',
      title: 'Microcontroller Safe Reset',
      desc: 'Forces complete MCU soft-boot cycle',
      status: relays.sys_override,
      btnLabel: 'Trigger Safe Reset',
      isWarning: true,
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
            Hardware Control Rack
          </span>
          <h2 className="text-lg font-bold text-slate-900">Edge Telemetry Relays</h2>
        </div>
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