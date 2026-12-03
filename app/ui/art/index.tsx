import './art.css';
import CacheArt from './CacheArt';
import PromoteArt from './PromoteArt';
import type { ArtProps } from './shapes';

export type ArtKind = 'promote' | 'cache';

/** Inline, hoverable artwork for a case study. Decorative: hidden from assistive tech. */
export default function Art({ kind, ...props }: ArtProps & { kind: ArtKind }) {
  return kind === 'promote' ? <PromoteArt {...props} /> : <CacheArt {...props} />;
}
