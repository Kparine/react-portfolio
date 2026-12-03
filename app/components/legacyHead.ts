/** <head> tags for the 2022 (legacy) site: shared by "/" (until the v2 switch) and "/2022". */

export const legacyLinks = [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' as const },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Montserrat&family=Raleway&family=Roboto+Mono&display=swap',
  },
];

export const legacyMeta = [
  { title: 'Kevin Parine' },
  { name: 'description', content: 'Kevin Parine, software developer.' },
];
