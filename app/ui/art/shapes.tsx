/** Shared pieces for the inline case-study artwork. */

/**
 * The artwork always shows the whole 900×700 diagram (preserveAspectRatio "meet"), so no label is
 * ever cropped; the backdrop extends past the viewBox to fill any extra space.
 */
export interface ArtProps {
  className?: string;
}

const f = (n: number) => n.toFixed(1);

/** Points of a hexagon (an isometric cube's outline) centred on x,y with radius r. */
function hexPoints(x: number, y: number, r: number) {
  const w = r * Math.cos(Math.PI / 6);
  return [
    [x, y - r],
    [x + w, y - r / 2],
    [x + w, y + r / 2],
    [x, y + r],
    [x - w, y + r / 2],
    [x - w, y - r / 2],
  ]
    .map(([px = 0, py = 0]) => `${f(px)},${f(py)}`)
    .join(' ');
}

interface CubeProps {
  x: number;
  y: number;
  r: number;
  className?: string;
  /** Faint outline-only cube (cached apps) instead of the lit blue one. */
  dim?: boolean;
  strokeWidth?: number;
}

/** Isometric cube: outline, lit top face and the three inner edges. */
export function Cube({ x, y, r, className, dim = false, strokeWidth = 1.2 }: CubeProps) {
  const w = r * Math.cos(Math.PI / 6);
  const stroke = dim ? '#4b5f8c' : '#7cecf7';
  return (
    <g className={className}>
      <polygon
        points={hexPoints(x, y, r)}
        fill={dim ? '#0d1730' : '#2f6bff'}
        fillOpacity={dim ? 1 : 0.22}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
      {!dim && (
        <polygon
          points={`${f(x)},${f(y - r)} ${f(x + w)},${f(y - r / 2)} ${f(x)},${f(y)} ${f(x - w)},${f(y - r / 2)}`}
          fill="#5ee4f2"
          fillOpacity={0.32}
        />
      )}
      <path
        d={`M${f(x)},${f(y)} L${f(x)},${f(y + r)} M${f(x)},${f(y)} L${f(x - w)},${f(y - r / 2)} M${f(x)},${f(y)} L${f(x + w)},${f(y - r / 2)}`}
        stroke={stroke}
        strokeWidth={strokeWidth}
        fill="none"
      />
    </g>
  );
}

/** Dotted grid that fills the background. */
export function Backdrop({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={id} width="36" height="36" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="30" r="0.9" fill="#1b2a4a" />
        </pattern>
      </defs>
      {/* Extends past the 900×700 viewBox so a wider or taller box has no bare edges. */}
      <rect x="-1800" y="-1400" width="4500" height="3500" fill="#050914" />
      <rect x="-1800" y="-1400" width="4500" height="3500" fill={`url(#${id})`} opacity="0.7" />
    </>
  );
}

/**
 * A dot that travels along `d` (CSS animates its dash offset; pathLength normalises the path to 100).
 * Hidden when the user prefers reduced motion.
 */
export function Packet({ d }: { d: string }) {
  return (
    <g className="art-packet">
      <path d={d} pathLength={100} className="art-packet-halo" />
      <path d={d} pathLength={100} className="art-packet-dot" />
    </g>
  );
}

/** Invisible, wide stroke along `d` so a thin line is easy to hover. */
export function HitPath({ d, width = 28 }: { d: string; width?: number }) {
  return <path d={d} className="art-hit-path" strokeWidth={width} />;
}

export { f as fmt };
