import { load } from 'cheerio';

/**
 * Adds Webflow's w--current class and aria-current="page" to links matching currentPath.
 */
export function applyActiveLinks(html: string, currentPath: string): string {
  const normalized = currentPath.length > 1 && currentPath.endsWith('/')
    ? currentPath.slice(0, -1)
    : currentPath || '/';

  const $ = load(html, null, false);
  $('a[href]').each((_, el) => {
    const href = $(el).attr('href');
    if (!href || !href.startsWith('/')) return;
    const cleanHref = href.split('#')[0].split('?')[0];
    const target = cleanHref.length > 1 && cleanHref.endsWith('/')
      ? cleanHref.slice(0, -1)
      : cleanHref || '/';
    if (target === normalized) {
      $(el).attr('aria-current', 'page');
      $(el).addClass('w--current');
    }
  });
  return $.html();
}
