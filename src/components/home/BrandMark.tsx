import { initials } from './brand';

/** A mark made from the visitor's initials. `construct` shows the drawing lines behind it. */
export function BrandMark({ name, construct = false }: { name: string; construct?: boolean }) {
  const text = initials(name);
  return (
    <svg className="brand-mark" viewBox="0 0 200 200" aria-hidden="true">
      {construct && (
        <g fill="none" stroke="currentColor" strokeWidth="0.8">
          {['M10 40H190', 'M10 160H190', 'M40 10V190', 'M160 10V190', 'M14 14L186 186', 'M186 14L14 186'].map((d) => (
            <path key={d} d={d} className="draw" pathLength={1} />
          ))}
          <circle cx="100" cy="100" r="85" className="draw" pathLength={1} />
          <circle cx="100" cy="100" r="60" className="draw" pathLength={1} />
        </g>
      )}
      <path className="mark-body" d="M40 40H160V132L132 160H40Z" />
      <path className="mark-fold" d="M160 132L132 160V132Z" />
      <text x="97" y="101" textAnchor="middle" dominantBaseline="central" className="mark-text" fontSize={text.length > 1 ? 88 : 108}>
        {text}
      </text>
    </svg>
  );
}

/** Shop carrier bag printed with the mark. */
export function CarrierBag({ name }: { name: string }) {
  return (
    <svg className="carrier-bag" viewBox="0 0 160 200" aria-hidden="true">
      <path d="M52 52V34a28 28 0 0 1 56 0v18" fill="none" stroke="var(--b1)" strokeWidth="5" />
      <path d="M20 50H140L150 192H10Z" fill="var(--b1)" />
      <path d="M20 50H140L141 62H19Z" fill="#000" opacity=".16" />
      <text x="80" y="128" textAnchor="middle" dominantBaseline="central" className="mark-text" fontSize="62" style={{ fill: 'var(--b2)' }}>
        {initials(name)}
      </text>
    </svg>
  );
}
