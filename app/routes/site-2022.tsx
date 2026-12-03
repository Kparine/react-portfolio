// "/2022": the 2022 site, kept online as-is. Out of search results so it doesn't compete with the
// current site.
import type { Route } from './+types/site-2022';
import LegacyHome from '../components/LegacyHome';
import { legacyLinks, legacyMeta } from '../components/legacyHead';

export const links: Route.LinksFunction = () => legacyLinks;

export const meta: Route.MetaFunction = () => [...legacyMeta, { name: 'robots', content: 'noindex' }];

export default function Site2022() {
  return <LegacyHome />;
}
