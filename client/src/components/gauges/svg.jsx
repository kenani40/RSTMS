

export default function TrendArrow({ direction }) {
  if (!direction || direction === 'flat') return null;
  const isUp = direction === 'up';
  return (
    <svg
      className={`h-3.5 w-3.5 ${isUp ? 'text-emerald-500' : 'text-rose-500'}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d={isUp ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'}
      />
    </svg>
  );
}