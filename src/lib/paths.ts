// Internal URL helper. The site is built with `build.format: 'file'`
// (looper.astro -> looper.html), so links never carry a trailing slash.
const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const url = (slug = ''): string => `${BASE}${slug.replace(/^\/+/, '')}`;
