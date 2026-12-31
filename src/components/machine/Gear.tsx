/**
 * The signature motif: a thin, faint gear drawn in SVG.
 * Same line weight across the site. Server-safe (no hooks).
 */

function gearPath(teeth: number, outer: number, root: number, cx = 100, cy = 100): string {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  const toothHalf = step * 0.22;
  const rootHalf = step * 0.32;
  for (let i = 0; i < teeth; i++) {
    const a = i * step - Math.PI / 2;
    const seq: [number, number][] = [
      [a - rootHalf, root],
      [a - toothHalf, outer],
      [a + toothHalf, outer],
      [a + rootHalf, root],
    ];
    for (const [ang, r] of seq) {
      pts.push(`${(cx + Math.cos(ang) * r).toFixed(2)} ${(cy + Math.sin(ang) * r).toFixed(2)}`);
    }
  }
  return `M${pts.join(' L')} Z`;
}

export function Gear({
  size = 120,
  teeth = 16,
  className = '',
  strokeWidth = 1.2,
  spokes = true,
  style,
}: {
  size?: number;
  teeth?: number;
  className?: string;
  strokeWidth?: number;
  spokes?: boolean;
  style?: React.CSSProperties;
}) {
  const outer = 96;
  const root = 82;
  return (
    <svg
      className={`gear ${className}`}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={style}
    >
      <path d={gearPath(teeth, outer, root)} stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
      <circle cx="100" cy="100" r="58" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.75" />
      <circle cx="100" cy="100" r="16" stroke="currentColor" strokeWidth={strokeWidth} />
      {spokes && (
        <g stroke="currentColor" strokeWidth={strokeWidth} opacity="0.65">
          <path d="M100 42V84M100 116v42M42 100h42M116 100h42" />
          <path d="M59 59l30 30M141 59l-30 30M59 141l30-30M141 141l-30-30" opacity="0.55" />
        </g>
      )}
    </svg>
  );
}

/** Two meshed gears, turning in opposite directions. */
export function GearPair({ size = 160, className = '', progress = 0 }: { size?: number; className?: string; progress?: number }) {
  return (
    <div className={`gear-pair ${className}`} aria-hidden="true" style={{ width: size * 1.7, height: size }}>
      <Gear size={size} teeth={16} className="gear-pair-a" style={{ transform: `rotate(${progress * 360}deg)` }} />
      <Gear size={size * 0.62} teeth={11} className="gear-pair-b" style={{ transform: `rotate(${-progress * 360 - 14}deg)` }} />
    </div>
  );
}
