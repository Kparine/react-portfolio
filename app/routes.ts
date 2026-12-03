import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('v2', 'routes/v2.tsx'),
  route('2022', 'routes/site-2022.tsx'),
  route('about', 'routes/about.tsx'),
  route('resume', 'routes/resume.tsx'),
  route('work/:slug', 'routes/work.tsx'),
] satisfies RouteConfig;
