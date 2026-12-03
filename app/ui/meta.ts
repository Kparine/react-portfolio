const SITE = 'Kevin Parine';

/** Page metadata for the site's pages. */
export function v2Meta(title: string | undefined, description: string) {
  const full = title ? `${title} · ${SITE}` : `${SITE} · Senior Software Engineer`;
  return [
    { title: full },
    { name: 'description', content: description },
    { property: 'og:title', content: full },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
  ];
}
