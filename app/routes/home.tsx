// "/": the Work page. The 2022 site lives at "/legacy".
import type { Route } from './+types/home';
import WorkPage from '../ui/WorkPage';
import { v2Meta } from '../ui/meta';

export const meta: Route.MetaFunction = () =>
  v2Meta(
    undefined,
    'Kevin Parine, senior software engineer leading AI chat, with a background in frontend platforms, micro-frontend architecture, and developer tooling.',
  );

export default WorkPage;
