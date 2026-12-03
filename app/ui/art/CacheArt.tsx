import { cacheRings } from './cacheRings';
import { Backdrop, Cube, fmt as f, HitPath, Packet } from './shapes';
import type { ArtProps } from './shapes';

const MAP = { x: 242, y: 300, width: 96, height: 120 };
/** One entry per app, top to bottom; the map's rows list them in the same order. */
const APPS = [
  { x: 566.4, y: 107.2 },
  { x: 650.6, y: 180.3 },
  { x: 702.3, y: 266.3, isNew: true },
  { x: 720.0, y: 360.0 },
  { x: 702.3, y: 453.7 },
  { x: 650.6, y: 539.7 },
  { x: 566.4, y: 612.8 },
];

function link(x: number, y: number, i = 0) {
  const k = i / 5;
  return `M346,${f(360 + 3.9 * k)} C496,${f(360 + 13 * k)} ${f(x - 170)},${f(y + 15.6 * k)} ${f(x - 30)},${f(y + 3.9 * k)}`;
}

/**
 * "Only download what changed": the import map lists every app; only the new release is downloaded.
 * Hover an app (or its row in the map) to trace it; hover the map to show everything it points to.
 */
export default function CacheArt({ className = '' }: ArtProps) {
  return (
    <svg
      className={`art art-cache ${className}`}
      viewBox="0 0 900 700"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <Backdrop id="cm-dots" />
      <defs>
        <radialGradient id="cm-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#5ee4f2" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#1d4ed8" stopOpacity="0.22" />
          <stop offset="1" stopColor="#050914" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cm-glow-map" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#2f6bff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#050914" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cm-glow-small" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#7cecf7" stopOpacity="0.35" />
          <stop offset="1" stopColor="#050914" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cm-stroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2f6bff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#5ee4f2" stopOpacity="1" />
        </linearGradient>
        <filter id="cm-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <g className="cm-rings" fill="none" stroke="#1a2c55" strokeWidth="1">
        {cacheRings.map(({ d, opacity }) => (
          <path key={d.slice(0, 24)} d={d} strokeOpacity={opacity} />
        ))}
      </g>

      <g className="cm-map">
        <circle className="cm-map-glow" cx="290" cy="360" r="200" fill="url(#cm-glow-map)" />
        <rect
          className="cm-map-box"
          x={MAP.x}
          y={MAP.y}
          width={MAP.width}
          height={MAP.height}
          rx="10"
          fill="#0b1633"
          stroke="#7cecf7"
        />
        <text className="art-label" x="290" y="450" textAnchor="middle">
          import map
        </text>
        <rect className="art-hit" x={MAP.x - 20} y={MAP.y - 20} width={MAP.width + 40} height={MAP.height + 60} />
      </g>

      {APPS.map(({ x, y, isNew }, index) => {
        const rowY = MAP.y + 22 + 13 * index;
        return (
          <g className="cm-app" data-default={isNew ? '' : undefined} key={`${f(x)},${f(y)}`}>
            {isNew ? (
              <>
                <circle className="cm-new-glow" cx={x} cy={y} r="120" fill="url(#cm-glow)" />
                <g className="cm-strands" fill="none" stroke="url(#cm-stroke)">
                  <g strokeWidth="1.3" filter="url(#cm-blur)">
                    {[-5, -3, -1, 1, 3, 5].map((i) => (
                      <path key={i} d={link(x, y, i)} strokeOpacity={f(0.65 - 0.1 * Math.abs(i))} />
                    ))}
                  </g>
                  {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => (
                    <path key={i} d={link(x, y, i)} strokeOpacity={f(0.65 - 0.1 * Math.abs(i))} />
                  ))}
                </g>
                <path className="art-route" d={link(x, y)} />
                <Packet d={link(x, y)} />
              </>
            ) : (
              <>
                <path className="cm-link" d={link(x, y)} />
                <path className="cm-link-lit" d={link(x, y)} />
                <circle className="cm-node-glow" cx={x} cy={y} r="60" fill="url(#cm-glow-small)" />
              </>
            )}
            <Cube className="art-node" x={x} y={y} r={isNew ? 24 : 17} dim={!isNew} strokeWidth={isNew ? 1.6 : 1.1} />
            {isNew ? (
              <>
                <text className="art-label art-label-strong" x={x + 36} y={y - 4}>
                  new release
                </text>
                <text className="art-label" x={x + 36} y={y + 16}>
                  downloaded
                </text>
              </>
            ) : (
              <>
                <text className="art-label cm-cached-label" x={x + 30} y={y + 5}>
                  cached
                </text>
                <text className="art-label art-sublabel" x={x + 30} y={y + 25}>
                  same URL, reused
                </text>
              </>
            )}
            <rect
              className={isNew ? 'cm-row cm-row-new' : 'cm-row'}
              x={MAP.x + 18}
              y={rowY}
              width={isNew ? 58 : 46}
              height="4"
              rx="2"
            />
            <HitPath d={link(x, y)} width={isNew ? 36 : 20} />
            <rect className="art-hit" x={x - 28} y={y - 30} width={180} height={62} />
            <rect className="art-hit" x={MAP.x + 10} y={rowY - 4.5} width={MAP.width - 20} height="13" />
          </g>
        );
      })}
    </svg>
  );
}
