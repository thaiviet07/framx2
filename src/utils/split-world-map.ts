import { load } from 'cheerio';

/**
 * Splits a section's HTML around its `.world-map_wrap` element so we can
 * mount `<VietnamWorldMap />` inside the exact original DOM container.
 */
export function splitAroundWorldMap(html: string): {
  hasMap: boolean;
  before: string;
  after: string;
} {
  if (!html.includes('world-map_wrap')) {
    return { hasMap: false, before: html, after: '' };
  }

  const marker = '<!--__VN_WORLD_MAP_SLOT__-->';
  const $ = load(html, null, false);
  const mapWrap = $('.world-map_wrap').first();
  if (!mapWrap.length) {
    return { hasMap: false, before: html, after: '' };
  }

  mapWrap.replaceWith(marker);
  const full = $.html();
  const idx = full.indexOf(marker);
  if (idx === -1) {
    return { hasMap: false, before: html, after: '' };
  }

  return {
    hasMap: true,
    before: full.slice(0, idx),
    after: full.slice(idx + marker.length),
  };
}
