import { useId } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const ENV_PRESETS = {
  temperature: {
    icon: "thermometer",
    unit: "°C",
    min: 18,
    max: 50,
    targetMin: 18,
    targetMax: 45,
  },
  humidity: {
    icon: "drop",
    unit: "%",
    min: 0,
    max: 100,
    targetMin: 30,
    targetMax: 70,
  },
};
const STATUS = {
  normal: { text: "NORMAL", color: "#10b981", ink: "#047857" },
  low: { text: "LOW", color: "#eab308", ink: "#a16207" },
  high: { text: "HIGH", color: "#ef4444", ink: "#b91c1c" },
  none: { text: "NO DATA", color: "#94a3b8", ink: "#64748b" },
};

const isNum = (x) => typeof x === "number" && Number.isFinite(x);
function classify(v, min, max) {
  if (isNum(min) && v < min) return "low";
  if (isNum(max) && v > max) return "high";
  return "normal";
}
const THERMO_PATH = "M10 4a2 2 0 0 1 4 0v9.2a5 5 0 1 1-4 0Z";
const DROP_PATH =
  "M12 2.5c3.5 4.2 6 7.2 6 10.5a6 6 0 0 1-12 0c0-3.3 2.5-6.3 6-10.5Z";

function GaugeIcon({ kind, pct, color, hasValue, clipId }) {
  const isThermo = kind === "thermometer";
  const path = isThermo ? THERMO_PATH : DROP_PATH;
  const top = isThermo ? 2 : 2.5;
  const bottom = isThermo ? 22.4 : 19;
  const level = hasValue ? (isThermo ? 0.2 + 0.8 * pct : 0.08 + 0.92 * pct) : 0;
  const fillY = bottom - (bottom - top) * level;

  return (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <path d={path} />
        </clipPath>
      </defs>
      {/* liquid level */}
      <g clipPath={`url(#${clipId})`}>
        <rect
          x="0"
          y={fillY}
          width="24"
          height={bottom - fillY + 1}
          fill={color}
          opacity="0.9"
          style={{ transition: "y 600ms ease, height 600ms ease" }}
        />
      </g>
      {/* outline */}
      <path
        d={path}
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* tick marks on the thermometer */}
      {isThermo && (
        <g stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.7">
          <path d="M16.5 6h2" />
          <path d="M16.5 9h2" />
          <path d="M16.5 12h2" />
        </g>
      )}
    </svg>
  );
}

function Arrow({ dir, color }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4 shrink-0"
      fill="none"
      stroke={color}
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={dir === "up" ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"} />
    </svg>
  );
}

export default function EnvGauge({
  parameter,
  label,
  value,
  unit,
  min,
  max,
  icon,
  safeMin,
  safeMax,
  targetMin, 
  targetMax, 
  decimals = 1,
  liveText = "Live",
  subText,
}) {
  const clipId = useId().replace(/:/g, "");
  const preset = ENV_PRESETS[parameter] || {};

  const cfg = {
    icon: icon ?? preset.icon ?? "thermometer",
    unit: unit ?? preset.unit ?? "",
    min: min ?? preset.min ?? 0,
    max: max ?? preset.max ?? 100,
    targetMin: safeMin ?? targetMin ?? preset.targetMin,
    targetMax: safeMax ?? targetMax ?? preset.targetMax,
  };

  const hasValue = isNum(value);

  const clamped = Math.min(
    Math.max(hasValue ? value : cfg.min, cfg.min),
    cfg.max,
  );
  const pct = (clamped - cfg.min) / (cfg.max - cfg.min);

  const statusKey = hasValue
    ? classify(value, cfg.targetMin, cfg.targetMax)
    : "none";
  const status = STATUS[statusKey];

  const defaultSub =
    isNum(cfg.targetMin) && isNum(cfg.targetMax)
      ? `Target range: ${cfg.targetMin}${cfg.unit} – ${cfg.targetMax}${cfg.unit}`
      : `Range ${cfg.min} – ${cfg.max}${cfg.unit}`;

  let indicator;
  if (!hasValue) {
    indicator = <span className="text-slate-400">No data</span>;
  } else if (statusKey === "low") {
    indicator = (
      <>
        <Arrow dir="down" color={STATUS.low.color} />
        <span className="text-black">{liveText}</span>
      </>
    );
  } else if (statusKey === "high") {
    indicator = (
      <>
        <Arrow dir="up" color={STATUS.high.color} />
        <span className="text-black">{liveText}</span>
      </>
    );
  } else {
    indicator = <span style={{ color: STATUS.normal.color }}>{liveText}</span>;
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs h-full flex flex-col min-h-0">
      {/* Header */}
      <div className="flex items-center justify-between mb-2 shrink-0 -mt-2">
        <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-slate-500 font-mono -mt-4">
          {label}
        </span>
        <span className="flex items-center gap-1 text-xs font-mono font-bold">
          {indicator}
        </span>
      </div>

      {/* Body: icon tile + reading */}
      <div className="flex-1 min-h-0 flex items-center gap-4">
        <div
          className="shrink-0 flex items-center justify-center w-14 h-14 rounded-2xl"
          style={{ backgroundColor: `${status.color}1a` }}
        >
          <GaugeIcon
            kind={cfg.icon}
            pct={pct}
            color={status.color}
            hasValue={hasValue}
            clipId={clipId}
          />
        </div>

        <div className="min-w-0 flex-1 flex flex-col justify-center gap-2">
          <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono leading-none">
            {hasValue ? value.toFixed(decimals) : "--"}
            {hasValue && (
              <span className="text-sm font-bold text-slate-400 ml-0.5">
                {cfg.unit}
              </span>
            )}
          </div>
          <div className="flex items-center justify-between gap-x-3 gap-y-1 flex-wrap">
            <span
              className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold tracking-wider"
              style={{
                color: status.ink,
                backgroundColor: `${status.color}1a`,
              }}
            >
              {status.text}
            </span>
            <span className="text-[11px] font-mono text-slate-400 leading-snug">
              {subText ?? defaultSub}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
