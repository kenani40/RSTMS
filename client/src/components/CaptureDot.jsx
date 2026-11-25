import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const DOT_R = 4;
const HIT_R = 12;
const POPOVER_W = 248;
const POPOVER_ROOM = 290;
const CLOSE_DELAY_MS = 180;
const THUMB_WIDTH = 360;
const LARGE_WIDTH = 1600;
const sized = (url, width) =>
  url.includes('/image/upload/')
    ? url.replace('/image/upload/', `/image/upload/w_${width},q_auto,f_auto/`)
    : url;
const clock = (ms) => new Date(ms).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const eventLabel = (c) => String(c.event || 'Capture').replace(/_/g, ' ');
function Preview({ anchor, capture, more, onEnter, onLeave, onOpen }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const left = Math.min(Math.max(anchor.x - POPOVER_W / 2, 8), window.innerWidth - POPOVER_W - 8);
  const above = anchor.top > POPOVER_ROOM;
  const position = above ? { bottom: window.innerHeight - anchor.top } : { top: anchor.bottom };
  return createPortal(
    <div
      style={{ position: 'fixed', left, width: POPOVER_W, ...position }}
      className={`z-60 ${above ? 'pb-2' : 'pt-2'}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onMouseMove={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="rounded-xl border border-slate-300 bg-white p-3 font-mono text-xs text-slate-900 shadow-xl">
        <div className="mb-1.5 flex items-center justify-between gap-3 text-[10px] font-bold uppercase tracking-wider">
          <span className="text-rose-600">{eventLabel(capture)}</span>
          <span className="text-slate-500">{clock(capture.receivedAt)}</span>
        </div>

        <button
          type="button"
          onClick={onOpen}
          aria-label="Open larger view"
          className="group relative block aspect-4/3 w-full cursor-zoom-in overflow-hidden rounded-lg bg-slate-100"
        >
          {failed ? (
            <span className="absolute inset-0 flex items-center justify-center text-[10px] text-slate-400">
              Image unavailable
            </span>
          ) : (
            <img
              src={sized(capture.imageUrl, THUMB_WIDTH)}
              alt={`${eventLabel(capture)} at ${clock(capture.receivedAt)}`}
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              className={`h-full w-full object-contain transition-opacity duration-200 ${loaded ? 'opacity-100' : 'opacity-0'}`}
            />
          )}
          <span className="absolute bottom-1.5 right-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100">
            Click to enlarge
          </span>
        </button>

        {(capture.power || more > 0) && (
          <div className="mt-1.5 flex items-center justify-between gap-3 text-[10px] text-slate-500">
            <span>{capture.power}</span>
            {more > 0 && <span>+{more} more here</span>}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
function Lightbox({ captures, index, setIndex, onClose }) {
  const capture = captures[index];
  const many = captures.length > 1;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') setIndex((i) => Math.max(i - 1, 0));
      if (e.key === 'ArrowRight') setIndex((i) => Math.min(i + 1, captures.length - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [captures.length, onClose, setIndex]);

  const stop = (e) => e.stopPropagation();
  const navButton = 'rounded-full bg-white/10 px-3 py-2 text-xl text-white hover:bg-white/20 disabled:opacity-30';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Capture image"
      className="fixed inset-0 z-70 flex flex-col items-center justify-center gap-3 bg-black/85 p-4"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        autoFocus
        className="absolute right-4 top-4 rounded-full bg-white/10 px-3 py-1.5 text-xl leading-none text-white hover:bg-white/20"
      >
        ×
      </button>

      <div className="flex items-center gap-3" onClick={stop}>
        {many && (
          <button type="button" aria-label="Previous image" disabled={index === 0} onClick={() => setIndex(index - 1)} className={navButton}>
            ‹
          </button>
        )}
        <img
          src={sized(capture.imageUrl, LARGE_WIDTH)}
          alt={`${eventLabel(capture)} at ${clock(capture.receivedAt)}`}
          className="max-h-[80vh] max-w-[80vw] rounded-lg object-contain shadow-2xl"
        />
        {many && (
          <button type="button" aria-label="Next image" disabled={index === captures.length - 1} onClick={() => setIndex(index + 1)} className={navButton}>
            ›
          </button>
        )}
      </div>

      <p className="font-mono text-xs text-white/80" onClick={stop}>
        {eventLabel(capture)} · {new Date(capture.receivedAt).toLocaleString()}
        {capture.power ? ` · ${capture.power}` : ''}
        {many ? ` · ${index + 1} of ${captures.length}` : ''}
      </p>
    </div>,
    document.body
  );
}
export default function CaptureDot({ cx, cy, payload, stroke }) {
  const captures = payload?.captures ?? [];
  const hitRef = useRef(null);
  const timer = useRef(null);
  const [anchor, setAnchor] = useState(null);
  const [zoomIndex, setZoomIndex] = useState(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!anchor) return undefined;
    const close = () => setAnchor(null);
    window.addEventListener('scroll', close, true);
    return () => window.removeEventListener('scroll', close, true);
  }, [anchor]);

  if (cx == null || cy == null) return null;

  const fill = stroke || '#10b981';
  if (captures.length === 0) return <circle cx={cx} cy={cy} r={DOT_R} fill={fill} />;

  const latest = captures[captures.length - 1];

  const show = () => {
    clearTimeout(timer.current);
    const r = hitRef.current?.getBoundingClientRect();
    if (r) setAnchor({ x: r.left + r.width / 2, top: r.top, bottom: r.bottom });
  };
  const hideSoon = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAnchor(null), CLOSE_DELAY_MS);
  };
  const keepOpen = () => clearTimeout(timer.current);
  const openZoom = () => {
    clearTimeout(timer.current);
    setAnchor(null);
    setZoomIndex(captures.length - 1);
  };

  return (
    <g>
      <circle cx={cx} cy={cy} r={HIT_R - 3} fill="#ffe4e6" stroke="#e11d48" strokeWidth={2} pointerEvents="none" />
      <circle cx={cx} cy={cy} r={DOT_R} fill={fill} pointerEvents="none" />
      <circle
        ref={hitRef}
        cx={cx}
        cy={cy}
        r={HIT_R}
        fill="transparent"
        role="button"
        tabIndex={0}
        aria-label={`Show ${eventLabel(latest)} image from ${clock(latest.receivedAt)}`}
        style={{ cursor: 'pointer' }}
        onMouseEnter={show}
        onMouseLeave={hideSoon}
        onFocus={show}
        onBlur={hideSoon}
        onClick={(e) => {
          e.stopPropagation();
          openZoom();
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openZoom();
          }
        }}
      />

      {anchor && (
        <Preview
          anchor={anchor}
          capture={latest}
          more={captures.length - 1}
          onEnter={keepOpen}
          onLeave={hideSoon}
          onOpen={openZoom}
        />
      )}
      {zoomIndex !== null && (
        <Lightbox
          captures={captures}
          index={zoomIndex}
          setIndex={setZoomIndex}
          onClose={() => setZoomIndex(null)}
        />
      )}
    </g>
  );
}