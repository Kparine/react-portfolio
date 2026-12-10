import type { ArtKind } from './art';
/**
 * Site copy for the v2 UI. Only facts Kevin has confirmed belong here: no invented metrics or
 * outcomes. Unconfirmed sections are left out rather than shown as placeholders.
 */

export interface Bullet {
  lead?: string;
  text: string;
}

export interface Section {
  heading: string;
  paragraphs?: string[];
  bullets?: Bullet[];
}

export interface CaseStudy {
  slug: string;
  /** The project's name: the Work selector entry and the case study's heading. */
  title: string;
  /** Short description under the name, on Work and the case study page. */
  tagline: string;
  /** One or two sentences shown on Work and as the page description. */
  summary: string;
  /** Subtitle line on the case study page. */
  context: string;
  role: string;
  /** Inline artwork (app/ui/art). */
  art: ArtKind;
  sections: Section[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'artifact-promotion',
    title: 'Artifact promotion',
    tagline: 'Build once, promote everywhere',
    summary:
      'One tested build, promoted to every environment, with URLs resolved at runtime instead of baked in at build time.',
    context: 'Frontend platform',
    role: 'Senior Software Engineer · Lead, frontend implementation',
    art: 'promote',
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          "Every frontend on the platform was built separately for each environment, with URLs and configuration fixed at build time. Promoting a release meant rebuilding it, so the code running in production was never exactly the artifact QA had tested in staging.",
        ],
      },
      {
        heading: 'My role',
        paragraphs: [
          'I worked with one partner and took full ownership of the frontend side: moving nearly 100 frontend clients across multiple business units to promotable artifacts, building the CI pipeline template that builds and distributes those artifacts, and designing and publishing the shared URL resolution library they all depend on.',
        ],
      },
      {
        heading: 'The decision',
        paragraphs: [
          'Move configuration from build time to runtime. Each app now asks a config service for its settings when it starts, and the service fills in the right URLs based on the domain the browser is on. Any environment can serve the same artifact.',
          'I designed a shared library that every frontend client and shared package uses to build URLs, replacing the request-URL functions each micro-frontend and library had written for itself. On startup, the app sets it up with the environment it received from the config service. If no environment is provided, the library falls back to working it out from the domain itself, so it stays correct even where the app hasn’t set it up.',
          'The library covers every hosted environment the platform runs in, including multiple regions and short-lived ephemeral environments, so adding one doesn’t mean another round of URL changes across the codebase.',
        ],
      },
      {
        heading: 'The tradeoff',
        paragraphs: [
          'Runtime configuration adds a blocking request to every app’s startup. I accepted that on purpose. The request is small with a tiny payload, and if it failed, the app would very likely have failed anyway. One small, predictable request at startup was worth getting rid of a separate build for each environment.',
        ],
      },
      {
        heading: 'Shipping it safely',
        bullets: [
              {
                lead: 'Rollback.',
                text: 'A feature flag let each client switch between fetching configuration at runtime and its previous build-time values.',
              },
              {
                lead: 'End-to-end tests.',
                text: 'Artifacts are built once in the automation environment and promoted to production. When a build carried automation URLs into production, requests failed or were blocked by the Content Security Policy. I added end-to-end tests that check the URLs an artifact generates and catch a wrong-environment URL before the artifact is promoted.',
              },
              {
                lead: 'Migration.',
                text: 'With a flag per client and a library that worked with or without the config service, clients moved over one at a time. No coordinated cutover was needed.',
              },
        ],
      },
      {
        heading: 'What changed',
        bullets: [
              {
                text: 'Nearly 100 frontend clients across multiple business units ship as one immutable artifact each, and promotion reuses the exact build that was tested.',
              },
              {
                text: 'One shared URL library replaced duplicated URL logic across micro-frontends and libraries, and supports multi-region and ephemeral deployments without a rebuild.',
              },
        ],
      },
    ],
  },
  {
    slug: 'hosted-import-maps',
    title: 'Hosted import maps',
    tagline: 'Only download what changed',
    summary:
      'Each release gets its own URL, and one small import map lists the current release of every app, so users download only the apps that changed.',
    context: 'Micro-frontend delivery',
    role: 'Senior Software Engineer · Project lead',
    art: 'cache',
    sections: [
      {
        heading: 'The problem',
        paragraphs: [
          "The platform's frontend is made of many single-spa micro-frontends, each released on its own schedule. When the app starts, it requests an import map: one file that tells SystemJS where to find each micro-frontend’s bundle.",
          'Many of those apps release infrequently, so most of what a returning user needs hasn’t changed since their last visit. The goal was for users to download only what had.',
        ],
      },
      {
        heading: 'My role',
        paragraphs: [
          'I led and owned the project, building the import map updater from a design by my engineering manager, with guidance from a senior engineer.',
        ],
      },
      {
        heading: 'How it works',
        bullets: [
              {
                lead: 'Every release gets its own URL.',
                text: 'Each build is published to a new versioned path, and a published bundle never changes, so it can be cached safely.',
              },
              {
                lead: 'Only the import map changes.',
                text: 'After a build, a shared CI step updates that one app’s entry in the hosted import map and publishes the merged map.',
              },
              {
                lead: 'The app reads the map when it starts.',
                text: 'Entries for apps that didn’t change still point to bundles the browser already has. Only an updated app has a new URL to fetch.',
              },
              {
                lead: 'Same stack as the app.',
                text: 'The bundles were already served from CloudFront, so the import map is hosted and updated on the same cloud stack rather than through a separate deployment service.',
              },
        ],
      },
      {
        heading: 'The tradeoff',
        paragraphs: [
          'Every app’s release writes to the same file, so two releases landing at once could overwrite each other’s change. The updater runs one update at a time and retries on conflict, so simultaneous releases are applied in turn instead of racing. Releases occasionally wait on each other; in exchange, they can’t overwrite each other’s entries.',
        ],
      },
      {
        heading: 'Safeguards',
        bullets: [
              {
                lead: 'Registration check.',
                text: 'The release pipeline blocks the release of any app that isn’t registered with the updater, so a typo or an unregistered app can’t add an entry to production’s map.',
              },
              {
                lead: 'Rollback without a rebuild.',
                text: 'Old releases stay at their own paths. If a client broke, an engineer could point its entry in the map back to the last good bundle.',
              },
        ],
      },
    ],
  },
];

export function findCaseStudy(slug: string | undefined): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export const contact = {
  email: 'kparine314@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kevin-parine/',
  github: 'https://github.com/Kparine',
};

/** Existing hosted résumé (same link the legacy site uses). */
export const resumePdf =
  'https://drive.google.com/file/d/1jdKGghlL0t8JoxwfYYijd2nw9DHfvYGQ/view?usp=sharing';

export interface RoleBullet {
  text: string;
  /** Slug of a case study to link after the bullet. */
  caseStudy?: string;
}

export interface Role {
  title: string;
  org: string;
  where: string;
  dates: string;
  /** Bullet groups; a group with a heading gets a subheading (e.g. Core AI). */
  groups: { heading?: string; bullets: RoleBullet[] }[];
}

export const experience: Role[] = [
  {
    title: 'Senior Software Engineer',
    org: 'FloQast',
    where: 'Remote',
    dates: 'Jun 2022 – Present',
    groups: [
      {
        heading: 'Core AI',
        bullets: [
          { text: 'Lead engineer for the AI Assistant, guiding product architecture, feature delivery, and operational support.' },
          { text: "Own the AI UI component layer for the AI Assistant as the team's subject-matter expert." },
          { text: 'Built Claude SDK, tool-calling, and MCP connector integrations for the AI Assistant.' },
          { text: 'Cut CI unit-test time ~50%.' },
          { text: 'Built AI agent skills that validate URL generation across environments.' },
          { text: "Restructured the team's documentation, indexed for AI-assisted reference." },
          { text: 'Automated the daily release sign-off, removing a manual step from the release process.' },
          { text: 'Introduced a hosted AI code-review tool, now adopted for cross-BU code reviews.' },
        ],
      },
      {
        heading: 'Frontend Platform',
        bullets: [
          {
            text: 'Led org-wide artifact promotion for nearly 100 frontend clients across multiple BUs, refactoring baked-in env vars to runtime config and building the CI pipeline template that builds and distributes immutable artifacts.',
            caseStudy: 'artifact-promotion',
          },
          {
            text: 'Designed a runtime configuration fallback and added end-to-end tests that caught wrong-environment URLs before promotion, preventing failed requests and CSP errors in production.',
          },
          { text: 'Built tooling to consolidate nearly 100 client repos into a single monorepo with full git history preserved.' },
          {
            text: 'Published a shared URL-generation library replacing duplicated request-URL logic across micro-frontends and libraries, with multi-region, ephemeral-env, and feature-flagged rollback support.',
          },
          {
            text: 'Built CloudFront-hosted import maps centralizing micro-frontend module resolution, plus the promotion step that publishes new builds to the edge.',
            caseStudy: 'hosted-import-maps',
          },
          {
            text: 'Owned and modernized shared React app templates, migrating builds from webpack 4 to Rsbuild and testing to Vitest.',
          },
        ],
      },
    ],
  },
  {
    title: 'Software Development Engineer',
    org: 'Microsoft (contract via Amplify Consulting Partners)',
    where: 'Redmond, WA',
    dates: 'Nov 2020 – Jun 2022',
    groups: [
      {
        bullets: [
          {
            text: 'Served as primary engineer for the Azure VM Selection Tool. Refactored TypeScript/React components and resolved legacy issues in the Azure Pricing Calculator.',
          },
        ],
      },
    ],
  },
  {
    title: 'Software Developer (Full-Stack)',
    org: 'Atomic Infotech',
    where: 'Seattle, WA',
    dates: 'May 2019 – Oct 2020',
    groups: [
      {
        bullets: [
          { text: 'Built reusable React tools for a retail intranet, working directly with clients and designers to define features.' },
          {
            text: 'Developed and refactored Node.js and SQL services, and troubleshot deployment issues on colocated Apache/PHP servers.',
          },
        ],
      },
    ],
  },
];

export const earlierExperience = [
  { title: 'Geotechnical Field Inspector', org: 'Materials Testing and Consulting', dates: 'Apr 2017 – Aug 2018' },
  {
    title: 'Hydrographic Survey Technician',
    org: 'National Oceanic and Atmospheric Administration',
    dates: 'Mar 2015 – Feb 2016',
  },
];

export const education = [
  { title: 'Certificate, Software Development', org: 'Galvanize', dates: 'Sep 2018 – Mar 2019' },
  { title: 'B.Sc. Geology, geophysics focus', org: 'Western Washington University', dates: 'Dec 2011' },
];

export const skills: { label: string; items: string }[] = [
  {
    label: 'Frontend',
    items:
      'TypeScript, JavaScript, React, Redux, single-spa, micro-frontend architecture, Nx, Vite, webpack, Rsbuild, Vitest',
  },
  {
    label: 'Backend & DevOps',
    items: 'Node.js, PostgreSQL, AWS (ECS, Lambda, S3, CloudFront, CloudWatch, Route 53), CI/CD, Git, GitHub',
  },
  {
    label: 'AI',
    items:
      'Anthropic Claude SDK, Model Context Protocol (MCP), tool calling, function calling, LLM evaluation, AI UI components',
  },
];
