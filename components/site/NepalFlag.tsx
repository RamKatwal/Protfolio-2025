/** Flag of Nepal: crimson double pennant with blue border, white moon and sun. */
export function NepalFlag({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 122" role="img" aria-label="Nepal" className={className}>
      <path d="M2 2 L94 58 H32 L94 120 H2 Z" fill="#DC143C" stroke="#003893" strokeWidth="4" strokeLinejoin="miter" />
      {/* Moon: crescent with rays */}
      <path d="M14 44 a16 16 0 0 0 32 0 a16 13 0 0 1 -32 0 Z" fill="#fff" />
      <circle cx="30" cy="48" r="6.5" fill="#fff" />
      <g fill="#fff">
        {Array.from({ length: 8 }).map((_, i) => {
          const a = Math.PI + (i + 0.5) * (Math.PI / 8);
          const x = 30 + Math.cos(a) * 9.5;
          const y = 48 + Math.sin(a) * 9.5;
          return <circle key={i} cx={x.toFixed(2)} cy={y.toFixed(2)} r="1.6" />;
        })}
      </g>
      {/* Sun: twelve-pointed star */}
      <polygon
        fill="#fff"
        points={Array.from({ length: 24 })
          .map((_, i) => {
            const r = i % 2 === 0 ? 13 : 8.5;
            const a = (i * Math.PI) / 12 - Math.PI / 2;
            return `${(30 + Math.cos(a) * r).toFixed(2)},${(94 + Math.sin(a) * r).toFixed(2)}`;
          })
          .join(" ")}
      />
    </svg>
  );
}
