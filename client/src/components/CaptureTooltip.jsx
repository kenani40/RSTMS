import { useState } from 'react';

const THUMB_WIDTH = 360
const thumbUrl = (url) =>
  url.includes('/image/upload/')
    ? url.replace('/image/upload/', `/image/upload/w_${THUMB_WIDTH},q_auto,f_auto/`)
    : url;

const clock = (ms) => new Date(ms).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

function CaptureImage({ capture, more }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className="mt-2 border-t border-slate-100 pt-2">
      <div className="mb-1.5 flex items-center justify-between gap-3 text-[10px] font-bold uppercase tracking-wider">
        <span className="text-rose-600">{String(capture.event || 'Capture').replace(/_/g, ' ')}</span>
        <span className="text-slate-500">{clock(capture.receivedAt)}</span>
      </div>

      <div className="relative aspect-4/3 w-56 overflow-hidden rounded-lg bg-slate-100">
        {failed ? (
          <div className="absolute inset-0 flex items-center justify-center text-[10px] text-slate-400">
            Image unavailable
          </div>
        ) : (
          <img
            src={thumbUrl(capture.imageUrl)}
            alt={`${capture.event || 'Capture'} at ${clock(capture.receivedAt)}`}
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`h-full w-full object-contain transition-opacity duration-200 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
      </div>

      {(capture.power || more > 0) && (
        <div className="mt-1.5 flex items-center justify-between gap-3 text-[10px] text-slate-500">
          <span>{capture.power}</span>
          {more > 0 && <span>+{more} more here</span>}
        </div>
      )}
    </div>
  );
}
export default function CaptureTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  const captures = payload[0].payload?.captures ?? [];
  const capture = captures[captures.length - 1];

  return (
    <div className="rounded-xl border border-slate-300 bg-white p-3 font-mono text-xs text-slate-900 shadow-md">
      <p className="font-bold">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: {p.value}
        </p>
      ))}
      {capture && <CaptureImage key={capture.id} capture={capture} more={captures.length - 1} />}
    </div>
  );
}