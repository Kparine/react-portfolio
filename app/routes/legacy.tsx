// "/legacy": the 2022 site, kept online as-is. Out of search results so it doesn't compete with the
// current site.
import type { Route } from './+types/legacy';
import LegacyHome from '../components/LegacyHome';
import { legacyLinks, legacyMeta } from '../components/legacyHead';

export const links: Route.LinksFunction = () => legacyLinks;

export const meta: Route.MetaFunction = () => [...legacyMeta, { name: 'robots', content: 'noindex' }];

export default function Legacy() {
  return <LegacyHome />;
}
