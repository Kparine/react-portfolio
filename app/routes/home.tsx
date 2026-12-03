import type { Route } from './+types/home';
import LegacyHome from '../components/LegacyHome';
import { legacyLinks, legacyMeta } from '../components/legacyHead';
import WorkPage from '../ui/WorkPage';
import { V2_IS_DEFAULT } from '../flags';
import { v2Meta } from '../ui/meta';

export const links: Route.LinksFunction = () => (V2_IS_DEFAULT ? [] : legacyLinks);

export const meta: Route.MetaFunction = () =>
  V2_IS_DEFAULT
    ? v2Meta(
        undefined,
        'Kevin Parine, senior software engineer focused on frontend platforms, micro-frontend architecture, and developer tooling.',
      )
    : legacyMeta;

export default function Home() {
  return V2_IS_DEFAULT ? <WorkPage /> : <LegacyHome />;
}
