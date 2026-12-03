import { Backdrop, Cube, fmt as f, HitPath, Packet } from './shapes';
import type { ArtProps } from './shapes';

const BUILD = { x: 200, y: 360 };
const ENVS = [
  { name: 'dev', y: 150 },
  { name: 'qa', y: 290 },
  { name: 'staging', y: 430 },
  { name: 'production', y: 570 },
] as const;
const NODE_X = 740;
const STRAND_STEPS = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6];

/** Curve from the build to an environment, fanned out by `i` to form a bundle of strands. */
function strand(y: number, i = 0) {
  return `M240,${f(360 + 0.8 * i)} C430,${f(360 + 1.92 * i)} 490,${f(y + 4.48 * i)} 696,${f(y + 1.12 * i)}`;
}

/**
 * "Build once, promote everywhere": one build fans out to every environment.
 * Hover an environment to trace the build to it; hover the build to send it everywhere.
 * Production is traced by default.
 */
export default function PromoteArt({ className = '' }: ArtProps) {
  return (
    <svg
      className={`art art-promote ${className}`}
      viewBox="0 0 900 700"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <Backdrop id="pf-dots" />
      <defs>
        <linearGradient id="pf-stroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5ee4f2" stopOpacity="0.95" />
          <stop offset="0.55" stopColor="#2f6bff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#5ee4f2" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id="pf-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#5ee4f2" stopOpacity="0.55" />
          <stop offset="0.4" stopColor="#1d4ed8" stopOpacity="0.25" />
          <stop offset="1" stopColor="#050914" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pf-glow-small" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#7cecf7" stopOpacity="0.45" />
          <stop offset="1" stopColor="#050914" stopOpacity="0" />
        </radialGradient>
        <filter id="pf-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <circle className="pf-build-glow" cx={BUILD.x} cy={BUILD.y} r="230" fill="url(#pf-glow)" />

      {ENVS.map(({ name, y }) => (
        <g className="pf-env" data-default={name === 'production' ? '' : undefined} key={name}>
          <g className="pf-strands" fill="none" stroke="url(#pf-stroke)">
            <g strokeWidth="1.2" filter="url(#pf-blur)" opacity="0.9">
              {STRAND_STEPS.filter((i) => i % 3 === 0).map((i) => (
                <path key={i} d={strand(y, i)} strokeOpacity={f(0.42 - 0.053 * Math.abs(i))} />
              ))}
            </g>
            {STRAND_STEPS.map((i) => (
              <path key={i} d={strand(y, i)} strokeOpacity={f(0.42 - 0.053 * Math.abs(i))} />
            ))}
          </g>
          <path className="art-route" d={strand(y)} />
          <Packet d={strand(y)} />
          <circle className="pf-node-glow" cx={NODE_X} cy={y} r="70" fill="url(#pf-glow-small)" />
          <Cube className="art-node" x={NODE_X} y={y} r={22} />
          <text className="art-label art-label-strong" x={NODE_X + 40} y={y + 5}>
            {name}
          </text>
          <text className="art-label art-sublabel" x={NODE_X + 40} y={y + 25}>
            a1f3c9
          </text>
          <HitPath d={strand(y)} />
          <rect className="art-hit" x={NODE_X - 30} y={y - 34} width={160} height={68} />
        </g>
      ))}

      <g className="pf-build">
        <Cube className="art-node" x={BUILD.x} y={BUILD.y} r={46} strokeWidth={1.6} />
        <text className="art-label" x={BUILD.x} y={BUILD.y + 86} textAnchor="middle">
          build a1f3c9
        </text>
        <circle className="art-hit" cx={BUILD.x} cy={BUILD.y + 20} r="80" />
      </g>
    </svg>
  );
}
