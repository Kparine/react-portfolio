const SITE = 'Kevin Parine';
/** Link-preview image; crawlers need an absolute URL. Source: public/og-image.jpg. */
const OG_IMAGE = 'https://www.kevinparine.com/og-image.jpg';

/** Page metadata for the site's pages. */
export function v2Meta(title: string | undefined, description: string) {
  const full = title ? `${title} · ${SITE}` : `${SITE} · Senior Software Engineer`;
  return [
    { title: full },
    { name: 'description', content: description },
    { property: 'og:title', content: full },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:image', content: OG_IMAGE },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: 'Headshot of Kevin Parine' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:image', content: OG_IMAGE },
  ];
}
