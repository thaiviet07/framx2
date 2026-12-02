import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'cheerio';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const SRC_DIR = path.join(ROOT_DIR, 'src');

/**
 * Canonical Lego Section Registry Metadata.
 * Keys are primary class/signature tokens found on direct children of <main>.
 */
const COMPONENT_SPECS = [
  // Heroes
  {
    keys: ['section.section_hero-lanes'],
    componentName: 'HeroLanes',
    slug: 'hero-lanes',
    name: 'Hero — World Map & Shipping Lanes',
    category: 'Heroes',
    aliases: ['hero', 'hero map', 'shipping lanes hero', 'home hero'],
    description: 'Two-column homepage hero with display headline, dual CTAs, and animated dotted world map with shipping lanes.',
    preferredRoute: '/',
  },
  {
    keys: ['section.section_hero-monument'],
    componentName: 'HeroMonument',
    slug: 'hero-monument',
    name: 'Hero — Full-Bleed Monument',
    category: 'Heroes',
    aliases: ['monument hero', 'photo hero', 'full-bleed hero'],
    description: 'Full-bleed port photograph hero with coordinate marker, monument display typography, and dual CTAs.',
    preferredRoute: '/home-monument',
  },
  {
    keys: ['section.section_hero-cobalt'],
    componentName: 'HeroCobalt',
    slug: 'hero-cobalt',
    name: 'Hero — Cobalt Band & KPIs',
    category: 'Heroes',
    aliases: ['cobalt hero', 'kpi hero', 'blue hero'],
    description: 'Full-bleed Cobalt hero band combining headline, CTAs, and a 4-column enterprise KPI strip.',
    preferredRoute: '/home-cobalt',
  },
  {
    keys: ['section.section_page-hero-rule-bottom', 'section.section_page-hero'],
    componentName: 'PageHero',
    slug: 'page-hero',
    name: 'Page Hero',
    category: 'Heroes',
    aliases: ['subpage hero', 'editorial hero', 'header band'],
    description: 'Standard architectural page header with eyebrow, display headline, lead copy, optional CTA row, and bottom hairline.',
    preferredRoute: '/platform',
  },
  {
    keys: ['section.section_page-hero-clipped'],
    componentName: 'PageHeroClipped',
    slug: 'page-hero-clipped',
    name: 'Page Hero — Clipped Photo & Metric',
    category: 'Heroes',
    aliases: ['product hero', 'clipped hero', 'hero with metric'],
    description: 'Split page hero with headline and dual CTAs alongside a clipped visual panel and key metric callout.',
    preferredRoute: '/product/visibility',
  },

  // Forms & CTAs
  {
    keys: ['section.section_form-beside-rule-bottom', 'section.section_form-beside'],
    componentName: 'ContactSalesForm',
    slug: 'contact-sales',
    name: 'Contact Sales Form',
    category: 'Forms & CTAs',
    aliases: ['contact sales', 'lead form', 'sales form', 'contact form', 'request demo'],
    description: 'Split layout pairing editorial guidance/regional details with an interactive Webflow form and local confirmation state.',
    preferredRoute: '/contact',
  },
  {
    keys: ['section.section_closing-band'],
    componentName: 'ClosingCtaBand',
    slug: 'cta',
    name: 'Closing CTA Band',
    category: 'Forms & CTAs',
    aliases: ['cta', 'closing cta', 'cobalt cta', 'bottom cta', 'talk to sales'],
    description: 'Full-bleed Cobalt closing call-to-action band with dual buttons and regional sales phone numbers.',
    preferredRoute: '/',
  },
  {
    keys: ['section.section_closing-blocks'],
    componentName: 'ClosingBlocks',
    slug: 'closing-blocks',
    name: 'Closing Photo Blocks',
    category: 'Forms & CTAs',
    aliases: ['photo cta', 'split closing cta', 'monument cta'],
    description: 'Two-column dark photo CTA cards for exploring the platform or contacting sales.',
    preferredRoute: '/home-monument',
  },

  // Proof & Metrics
  {
    keys: ['section.section_proof-yard'],
    componentName: 'ProofYard',
    slug: 'proof-yard',
    name: 'Proof Yard & Customer Logo Strip',
    category: 'Proof & Metrics',
    aliases: ['proof yard', 'metrics mosaic', 'stats grid', 'logo strip', 'social proof'],
    description: 'Mosaic grid of port photography, animated KPI tiles (2,400 customers, $4.2T, 380M shipments), and 8 customer logos.',
    preferredRoute: '/',
  },
  {
    keys: ['section.section_results-yard'],
    componentName: 'ResultsYard',
    slug: 'results-yard',
    name: 'Results Yard',
    category: 'Proof & Metrics',
    aliases: ['results grid', 'kpi yard'],
    description: 'Architectural grid of customer outcome figures and proof statements.',
    preferredRoute: '/home-cobalt',
  },
  {
    keys: ['section.section_figure-row'],
    componentName: 'FigureRow',
    slug: 'figure-row',
    name: 'Key Figures Row',
    category: 'Proof & Metrics',
    aliases: ['figures', 'stats row', 'kpi row', 'metrics strip'],
    description: 'Multi-column row of large monument figures and supporting labels.',
    preferredRoute: '/platform',
  },
  {
    keys: ['section.section_fact-yard'],
    componentName: 'FactYard',
    slug: 'fact-yard',
    name: 'Fact Yard',
    category: 'Proof & Metrics',
    aliases: ['company facts', 'fact grid'],
    description: 'Compact architectural fact grid pairing key figures with contextual descriptions.',
    preferredRoute: '/company',
  },
  {
    keys: ['section.section_network-ink'],
    componentName: 'NetworkInk',
    slug: 'network-ink',
    name: 'Dark Network Metrics Band',
    category: 'Proof & Metrics',
    aliases: ['dark stats', 'network metrics', 'ink band'],
    description: 'Full-bleed dark Ink band highlighting network scale (suppliers, plants, warehouses, carriers).',
    preferredRoute: '/home-cobalt',
  },
  {
    keys: ['section.section_uptime-block'],
    componentName: 'UptimeBlock',
    slug: 'uptime-block',
    name: '90-Day Uptime Status Bars',
    category: 'Proof & Metrics',
    aliases: ['uptime', 'system status', 'availability bars'],
    description: 'Service-by-service 90-day availability bars across all six products and APIs.',
    preferredRoute: '/trust',
  },

  // Platform & Products
  {
    keys: ['section.section_platform-band'],
    componentName: 'PlatformBand',
    slug: 'platform-band',
    name: 'Platform Architecture Diagram',
    category: 'Platform & Products',
    aliases: ['platform diagram', 'architecture', 'six products diagram'],
    description: 'Interactive 4-layer platform architecture diagram linking Helden Intelligence, six products, Connect, Network, and Trust.',
    preferredRoute: '/',
  },
  {
    keys: ['section.section_platform-monument'],
    componentName: 'PlatformMonument',
    slug: 'platform-monument',
    name: 'Platform Monument Slabs',
    category: 'Platform & Products',
    aliases: ['platform slabs', 'monument platform'],
    description: 'Monument-scale platform overview with layered architecture slabs.',
    preferredRoute: '/home-monument',
  },
  {
    keys: ['section.section_products-showcase', 'div.page_wrap-anchored:products-showcase_wrap'],
    componentName: 'ProductsShowcase',
    slug: 'products-showcase',
    name: 'Products 6-Tab Showcase',
    category: 'Platform & Products',
    aliases: ['products tabs', '6-tab showcase', 'product switcher'],
    description: 'Interactive 6-tab product showcase (Visibility, Planning, Source, Transport, Risk, Footprint) with Cobalt photo panel.',
    preferredRoute: '/',
  },
  {
    keys: ['section.section_product-index'],
    componentName: 'ProductIndex',
    slug: 'product-index',
    name: 'Product Index List',
    category: 'Platform & Products',
    aliases: ['product list', 'product directory'],
    description: 'Structured index of all six Helden products with metrics and direct links.',
    preferredRoute: '/home-monument',
  },
  {
    keys: ['section.section_connected-products'],
    componentName: 'ConnectedProducts',
    slug: 'connected-products',
    name: 'Connected Products Strip',
    category: 'Platform & Products',
    aliases: ['related products', 'connected strip', 'product links'],
    description: 'Horizontal strip of connected Helden products showing how each product feeds the shared record.',
    preferredRoute: '/product/visibility',
  },
  {
    keys: ['section.section_capabilities', 'section.section_capabilities-on-page-subtle'],
    componentName: 'CapabilitiesGrid',
    slug: 'capabilities',
    name: 'Capabilities Grid',
    category: 'Platform & Products',
    aliases: ['features', 'capabilities', '3-column features', 'feature grid'],
    description: 'Multi-column capabilities breakdown detailing core workflows, integrations, and operational depth.',
    preferredRoute: '/product/visibility',
  },
  {
    keys: ['section.section_screen-band'],
    componentName: 'ScreenBand',
    slug: 'screen-band',
    name: 'Product Screen Band',
    category: 'Platform & Products',
    aliases: ['product UI', 'screen preview', 'control tower'],
    description: 'Structured UI preview band illustrating live operational tables, records, and controls.',
    preferredRoute: '/product/visibility',
  },
  {
    keys: ['section.section_object-tabs'],
    componentName: 'ObjectTabs',
    slug: 'object-tabs',
    name: 'Interactive Scenario Tabs',
    category: 'Platform & Products',
    aliases: ['scenario tabs', 'interactive tabs', 'agent scenarios'],
    description: 'Interactive tabbed walkthrough of operational scenarios and agent-proposed actions.',
    preferredRoute: '/intelligence',
  },

  // Intelligence & Timelines
  {
    keys: ['section.section_intelligence-split'],
    componentName: 'IntelligenceSplit',
    slug: 'intelligence-split',
    name: 'Intelligence Split',
    category: 'Intelligence & Timelines',
    aliases: ['ai split', 'watches proposes acts', 'intelligence'],
    description: 'Split section contrasting the three-step Watches / Proposes / Acts governance model with operations photography.',
    preferredRoute: '/',
  },
  {
    keys: ['section.section_outcomes-intelligence'],
    componentName: 'OutcomesIntelligence',
    slug: 'outcomes-intelligence',
    name: 'Outcomes & Intelligence',
    category: 'Intelligence & Timelines',
    aliases: ['monument intelligence', 'ai outcomes'],
    description: 'Monument-scale breakdown of AI-assisted operational outcomes and human approval.',
    preferredRoute: '/home-monument',
  },
  {
    keys: ['section.section_story-days'],
    componentName: 'StoryDaysTimeline',
    slug: 'story-days-timeline',
    name: 'Story Days — Typhoon Timeline',
    category: 'Intelligence & Timelines',
    aliases: ['timeline', 'typhoon timeline', '9 days story', 'dark timeline'],
    description: 'Full-bleed dark Ink 10-day timeline showing how Helden spotted a Kaohsiung typhoon 9 days early.',
    preferredRoute: '/',
  },
  {
    keys: ['section.<no-class>:story-monument_wrap-on-ink'],
    componentName: 'StoryMonument',
    slug: 'story-monument',
    name: 'Story Monument — Kaohsiung Timeline',
    category: 'Intelligence & Timelines',
    aliases: ['monument timeline', 'kaohsiung timeline'],
    description: 'Dark monument timeline pairing orbital typhoon imagery and coordinates with timestamped resolution cards.',
    preferredRoute: '/home-monument',
  },
  {
    keys: ['section.section_phase-line', 'section.section_phase-line-on-page-subtle'],
    componentName: 'PhaseLine',
    slug: 'phase-line',
    name: 'Phase / Step Timeline',
    category: 'Intelligence & Timelines',
    aliases: ['steps', 'timeline steps', 'rollout phases', 'process'],
    description: 'Chronological 4-step phase or signal timeline (Signal → Impact → Action → Outcome / Rollout Phases).',
    preferredRoute: '/product/visibility',
  },
  {
    keys: ['section.section_years-track'],
    componentName: 'YearsTrack',
    slug: 'years-track',
    name: 'Company Milestone Years Track',
    category: 'Intelligence & Timelines',
    aliases: ['history', 'milestones', 'years timeline'],
    description: 'Pinned horizontal scroll timeline highlighting Helden milestones from 2008 to 2026.',
    preferredRoute: '/company',
  },

  // Industries & Global
  {
    keys: ['section.section_world-grid'],
    componentName: 'WorldGrid',
    slug: 'world-grid',
    name: 'World Grid & Data Residency',
    category: 'Industries & Global',
    aliases: ['world map', 'data residency', 'global offices', 'regions'],
    description: 'Dotted global office map paired with the 6-region data-residency table.',
    preferredRoute: '/',
  },
  {
    keys: ['section.section_world-monument'],
    componentName: 'WorldMonument',
    slug: 'world-monument',
    name: 'World Monument Map',
    category: 'Industries & Global',
    aliases: ['monument map', 'global footprint'],
    description: 'Full-width monument map showcasing Helden global regions and office hubs.',
    preferredRoute: '/home-monument',
  },
  {
    keys: ['section.section_map-beside'],
    componentName: 'MapBeside',
    slug: 'map-beside',
    name: 'Map Beside Details',
    category: 'Industries & Global',
    aliases: ['office map', 'residency map'],
    description: 'Split layout pairing the dotted world map with regional details or office directories.',
    preferredRoute: '/trust',
  },
  {
    keys: ['section.section_industry-tiles'],
    componentName: 'IndustryTiles',
    slug: 'industry-tiles',
    name: 'Industry Tiles 3×2 Grid',
    category: 'Industries & Global',
    aliases: ['industries', 'industry grid', '6 industries'],
    description: '3×2 grid of full-bleed industry photo cards with pictograms and links to all six industry verticals.',
    preferredRoute: '/',
  },
  {
    keys: ['section.section_industry-strips'],
    componentName: 'IndustryStrips',
    slug: 'industry-strips',
    name: 'Industry Strips',
    category: 'Industries & Global',
    aliases: ['industry list', 'vertical strips'],
    description: 'Horizontal editorial strips linking to all six industry pages.',
    preferredRoute: '/home-monument',
  },

  // Customers & Social Proof
  {
    keys: ['section.section_customers-grid'],
    componentName: 'CustomersGrid',
    slug: 'customers-grid',
    name: 'Customers Quote & Metrics Grid',
    category: 'Customers & Social Proof',
    aliases: ['customers', 'testimonials', 'case studies', 'customer quote'],
    description: 'Split customer quote with warehouse photo above a 3-tile case-study metric strip.',
    preferredRoute: '/',
  },
  {
    keys: ['section.section_customer-monument'],
    componentName: 'CustomerMonument',
    slug: 'customer-monument',
    name: 'Customer Monument',
    category: 'Customers & Social Proof',
    aliases: ['monument quote', 'customer spotlight'],
    description: 'Monument-scale customer quote and enterprise case-study showcase.',
    preferredRoute: '/home-monument',
  },
  {
    keys: ['section.section_trust-table'],
    componentName: 'TrustCarousel',
    slug: 'trust-carousel',
    name: 'Trust Photo Carousel',
    category: 'Customers & Social Proof',
    aliases: ['carousel', 'slider', 'customer slider', 'trust slider'],
    description: 'Interactive horizontal photo carousel featuring customer results with prev/next arrow controls.',
    preferredRoute: '/',
  },
  {
    keys: ['section.section_trust-monument'],
    componentName: 'TrustMonument',
    slug: 'trust-monument',
    name: 'Trust & Compliance Monument',
    category: 'Customers & Social Proof',
    aliases: ['compliance', 'certifications', 'soc2', 'iso 27001'],
    description: 'Monument compliance and certification overview (SOC 1/2 Type II, ISO/IEC 27001).',
    preferredRoute: '/home-monument',
  },
  {
    keys: ['section.section_quote-at-size'],
    componentName: 'QuoteAtSize',
    slug: 'quote-at-size',
    name: 'Large Customer Quote',
    category: 'Customers & Social Proof',
    aliases: ['quote', 'testimonial', 'pull quote'],
    description: 'Full-width editorial quotation block with executive attribution and company role.',
    preferredRoute: '/customers',
  },
  {
    keys: ['section.section_mark-wall'],
    componentName: 'MarkWall',
    slug: 'mark-wall',
    name: 'Customer Logo Mark Wall',
    category: 'Customers & Social Proof',
    aliases: ['logos', 'logo wall', 'customer logos'],
    description: 'Architectural grid of enterprise customer wordmarks and brand marks.',
    preferredRoute: '/customers',
  },
  {
    keys: ['section.section_story-feature'],
    componentName: 'StoryFeature',
    slug: 'story-feature',
    name: 'Featured Customer Story',
    category: 'Customers & Social Proof',
    aliases: ['featured story', 'case study highlight'],
    description: 'Highlighted customer story banner with headline metric and direct link.',
    preferredRoute: '/customers',
  },

  // Content & Media
  {
    keys: ['section.section_photo-band'],
    componentName: 'PhotoBand',
    slug: 'photo-band',
    name: 'Full-Width Photo Band',
    category: 'Content & Media',
    aliases: ['photo', 'image band', 'banner photo'],
    description: 'Full-width architectural photography band with caption metadata.',
    preferredRoute: '/platform',
  },
  {
    keys: ['section.section_photo-belt'],
    componentName: 'PhotoBelt',
    slug: 'photo-belt',
    name: 'Photo Belt',
    category: 'Content & Media',
    aliases: ['photo strip', 'gallery belt'],
    description: 'Multi-frame horizontal photo belt showcasing industrial operations.',
    preferredRoute: '/home-monument',
  },
  {
    keys: ['section.section_photo-beside-column', 'section.section_photo-beside-on-page-subtle'],
    componentName: 'PhotoBeside',
    slug: 'photo-beside',
    name: 'Photo Beside Content',
    category: 'Content & Media',
    aliases: ['split photo', 'image text split', 'two column photo'],
    description: 'Two-column split pairing photography with structured text rows or capability details.',
    preferredRoute: '/product/visibility',
  },
  {
    keys: ['section.section_photo-statement'],
    componentName: 'PhotoStatement',
    slug: 'photo-statement',
    name: 'Photo Statement',
    category: 'Content & Media',
    aliases: ['photo quote', 'overlay statement'],
    description: 'Full-width photo panel overlaid with a large editorial statement and link.',
    preferredRoute: '/product/visibility',
  },
  {
    keys: ['section.section_photo-yard'],
    componentName: 'PhotoYard',
    slug: 'photo-yard',
    name: 'Photo Yard',
    category: 'Content & Media',
    aliases: ['photo grid', 'mosaic photos'],
    description: 'Architectural mosaic of operational photography tiles.',
    preferredRoute: '/company',
  },
  {
    keys: ['section.section_statement'],
    componentName: 'StatementBand',
    slug: 'statement-band',
    name: 'Large Editorial Statement',
    category: 'Content & Media',
    aliases: ['statement', 'mission statement', 'big text'],
    description: 'Monument-scale editorial statement band with high-contrast typography.',
    preferredRoute: '/home-monument',
  },
  {
    keys: ['section.section_text-beside-object'],
    componentName: 'TextBesideObject',
    slug: 'text-beside-object',
    name: 'Text Beside Visual Object',
    category: 'Content & Media',
    aliases: ['text visual', 'diagram split'],
    description: 'Split block placing explanatory copy beside a geometric or schematic visual object.',
    preferredRoute: '/intelligence',
  },
  {
    keys: ['section.section_article'],
    componentName: 'ArticleBody',
    slug: 'article-body',
    name: 'Long-Form Article / Legal Body',
    category: 'Content & Media',
    aliases: ['article', 'rich text', 'legal body', 'press release body'],
    description: 'Structured long-form editorial or legal document layout with optional table-of-contents sidebar.',
    preferredRoute: '/press-release/intelligence-across-six-products',
  },
  {
    keys: ['section.section_letter'],
    componentName: 'LetterSection',
    slug: 'letter-section',
    name: 'Shareholder Letter',
    category: 'Content & Media',
    aliases: ['letter', 'executive letter'],
    description: 'Editorial letter block used for quarterly investor and shareholder communications.',
    preferredRoute: '/investors',
  },

  // Pricing, Navigation & Resources
  {
    keys: ['section.section_latest-tiles'],
    componentName: 'LatestTiles',
    slug: 'latest-tiles',
    name: 'Latest Research & News Tiles',
    category: 'Pricing & Resources',
    aliases: ['news', 'blog tiles', 'research cards', 'latest'],
    description: '4-column row featuring the flagship annual report in Cobalt beside three latest news and event cards.',
    preferredRoute: '/',
  },
  {
    keys: ['section.section_link-tiles', 'section.section_link-tiles-on-page-subtle'],
    componentName: 'LinkTiles',
    slug: 'link-tiles',
    name: 'Link Tiles Grid',
    category: 'Pricing & Resources',
    aliases: ['cards', 'navigation tiles', 'quick links'],
    description: 'Clean architectural grid of clickable navigation tiles with titles, summaries, and arrows.',
    preferredRoute: '/platform',
  },
  {
    keys: ['section.section_data-table', 'section.section_data-table-rule-bottom'],
    componentName: 'DataTable',
    slug: 'data-table',
    name: 'Structured Data Table',
    category: 'Pricing & Resources',
    aliases: ['table', 'specs table', 'comparison table', 'data grid'],
    description: 'Hairline-bordered architectural table for specifications, SLA figures, and industry metrics.',
    preferredRoute: '/industry/automotive',
  },
  {
    keys: ['section.section_filter-index', 'section.section_filter-index-on-page-subtle', 'div.page_wrap-anchored:filter-index_card'],
    componentName: 'FilterIndex',
    slug: 'filter-index',
    name: 'Filterable Directory Index',
    category: 'Pricing & Resources',
    aliases: ['directory', 'filter list', 'partners', 'job board', 'resources library'],
    description: 'Multi-facet filterable index with sidebar facet chips, live count, and matching item rows.',
    preferredRoute: '/partners',
  },
  {
    keys: ['section.section_faq-list'],
    componentName: 'FaqList',
    slug: 'faq-list',
    name: 'FAQ Accordion List',
    category: 'Pricing & Resources',
    aliases: ['faq', 'questions', 'accordion'],
    description: 'Expandable question-and-answer accordion rows with smooth open/close interactions.',
    preferredRoute: '/editions',
  },
  {
    keys: ['section.section_edition-columns'],
    componentName: 'EditionColumns',
    slug: 'pricing-editions',
    name: 'Pricing / Edition Columns',
    category: 'Pricing & Resources',
    aliases: ['pricing', 'editions', 'plans', 'tiers'],
    description: '3-column pricing & edition comparison (Essentials, Enterprise, Global) with Cobalt highlight column.',
    preferredRoute: '/editions',
  },
  {
    keys: ['section.section_edition-features'],
    componentName: 'EditionFeatures',
    slug: 'edition-features',
    name: 'Edition Comparison Matrix',
    category: 'Pricing & Resources',
    aliases: ['feature matrix', 'pricing matrix', 'plan comparison'],
    description: 'Detailed 14-row capability matrix comparing included features across Essentials, Enterprise, and Global.',
    preferredRoute: '/editions',
  },
  {
    keys: ['section.section_people-grid', 'section.section_people-grid-rule-bottom'],
    componentName: 'PeopleGrid',
    slug: 'people-grid',
    name: 'Leadership / People Grid',
    category: 'Pricing & Resources',
    aliases: ['team', 'leadership', 'board', 'speakers'],
    description: 'Architectural grid of executive, board, or speaker cards with roles and locations.',
    preferredRoute: '/leadership',
  },
  {
    keys: ['section.section_documents', 'section.section_documents-rule-bottom'],
    componentName: 'DocumentsList',
    slug: 'documents-list',
    name: 'Documents & Reports List',
    category: 'Pricing & Resources',
    aliases: ['downloads', 'reports', 'pdf list', 'filings'],
    description: 'Structured list of downloadable reports, investor filings, and governance documents.',
    preferredRoute: '/investors',
  },
  {
    keys: ['section.section_date-columns'],
    componentName: 'DateColumns',
    slug: 'date-columns',
    name: 'Events & Calendar Columns',
    category: 'Pricing & Resources',
    aliases: ['events', 'calendar', 'roadshow', 'schedule'],
    description: 'Multi-column chronological schedule for regional roadshows, conferences, or financial dates.',
    preferredRoute: '/events',
  },
  {
    keys: ['div.shell_wrap-search:actions_grid'],
    componentName: 'NotFoundSearch',
    slug: 'not-found-search',
    name: '404 Search & Quick Actions',
    category: 'Pricing & Resources',
    aliases: ['404', 'search actions', 'not found'],
    description: 'Recovery search and quick-link grid displayed on the 404 page.',
    preferredRoute: '/404',
  },

  // Design System
  {
    keys: ['section.section_style-section', 'div.dark-panel_wrap:style-section_wrap-rule-bottom'],
    componentName: 'StyleSection',
    slug: 'style-section',
    name: 'Design System Style Section',
    category: 'Design System',
    aliases: ['style guide', 'tokens', 'typography', 'buttons'],
    description: 'Design system documentation block displaying typography scale, button states, or color tokens.',
    preferredRoute: '/style-guide',
  },
];

function getBlockKey($, el) {
  const tag = el.tagName.toLowerCase();
  const cls = ($(el).attr('class') || '').split(/\s+/).filter(Boolean)[0] || '<no-class>';
  const base = `${tag}.${cls}`;
  if (
    base === 'section.<no-class>' ||
    base === 'div.page_wrap-anchored' ||
    base === 'div.shell_wrap-search' ||
    base === 'div.dark-panel_wrap'
  ) {
    const inner = ($(el).children().first().attr('class') || '').split(/\s+/).filter(Boolean)[0] || 'unknown';
    return `${base}:${inner}`;
  }
  return base;
}

const KEY_TO_SPEC = new Map();
for (const spec of COMPONENT_SPECS) {
  for (const k of spec.keys) {
    KEY_TO_SPEC.set(k, spec);
  }
}

async function walkHtml(dir) {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== 'assets') {
      out.push(...(await walkHtml(full)));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out.sort();
}

function fileToRoute(filePath) {
  const rel = path.relative(PUBLIC_DIR, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404';
  if (rel.endsWith('/index.html')) {
    return '/' + rel.slice(0, -'/index.html'.length);
  }
  return '/' + rel.replace(/\.html$/, '');
}

function routeToPageJsonSlug(route) {
  if (route === '/') return 'index';
  return route.slice(1).replace(/\//g, '__');
}

function routeToAstroPagePath(route) {
  if (route === '/') return path.join(SRC_DIR, 'pages', 'index.astro');
  if (route === '/404') return path.join(SRC_DIR, 'pages', '404.astro');
  return path.join(SRC_DIR, 'pages', `${route.slice(1)}.astro`);
}

function routeGroup(route) {
  if (['/', '/home-dark', '/home-monument', '/home-monument-dark', '/home-cobalt', '/home-cobalt-dark'].includes(route)) {
    return 'Home Variants';
  }
  if (['/platform', '/intelligence', '/integrations', '/trust', '/editions', '/partners'].includes(route)) {
    return 'Platform';
  }
  if (route.startsWith('/product/')) return 'Products';
  if (route === '/industries' || route.startsWith('/industry/')) return 'Industries';
  if (route === '/customers' || route.startsWith('/customer-story/')) return 'Customers';
  if (route.startsWith('/resources') || route.startsWith('/resource/') || route === '/events') {
    return 'Resources & Events';
  }
  if (route === '/newsroom' || route.startsWith('/press-release/')) return 'Newsroom';
  if (['/company', '/leadership', '/careers', '/investors', '/contact', '/sign-in'].includes(route)) {
    return 'Company & Utility';
  }
  if (route.startsWith('/legal-page/')) return 'Legal';
  return 'Template Docs & System';
}

function stripActiveLinkState(html) {
  const $ = load(html, null, false);
  $('[aria-current="page"]').removeAttr('aria-current');
  $('.w--current').each((_, el) => {
    $(el).removeClass('w--current');
    if (!$(el).attr('class')?.trim()) {
      $(el).removeAttr('class');
    }
  });
  return $.html();
}

async function main() {
  const htmlFiles = await walkHtml(PUBLIC_DIR);
  console.log(`Found ${htmlFiles.length} HTML files in public/`);

  // 1. Extract shared shell pieces from public/index.html
  const indexHtml = await fs.readFile(path.join(PUBLIC_DIR, 'index.html'), 'utf8');
  const $idx = load(indexHtml);

  // Extract CSS hrefs & JS srcs
  const sharedCssHrefs = [];
  $idx('head link[rel="stylesheet"]').each((_, el) => {
    const href = $idx(el).attr('href');
    if (href) sharedCssHrefs.push(href);
  });

  const faviconLinksHtml = [];
  $idx('head link[rel="icon"], head link[rel="apple-touch-icon"]').each((_, el) => {
    faviconLinksHtml.push($idx.html(el));
  });

  // Extract inline hide style from head
  let webflowHideStyle = '';
  $idx('head style').each((_, el) => {
    const txt = $idx(el).html() || '';
    if (txt.includes('data-reveal')) {
      webflowHideStyle = txt;
    }
  });

  // Extract inline motion script & bottom scripts
  const bodyScriptSrcs = [];
  let motionScriptContent = '';
  $idx('body script').each((_, el) => {
    const src = $idx(el).attr('src');
    const txt = $idx(el).html() || '';
    if (src) {
      if (!src.includes('local-forms.js')) {
        bodyScriptSrcs.push(src);
      }
    } else if (txt.includes('Helden — motion (GSAP)')) {
      motionScriptContent = txt;
    }
  });

  if (!motionScriptContent) {
    throw new Error('Could not find Helden motion GSAP script in index.html');
  }

  await fs.writeFile(
    path.join(PUBLIC_DIR, 'assets', 'js', 'helden-motion.js'),
    motionScriptContent.trim() + '\n',
    'utf8'
  );

  // Extract Header (everything inside #root before <main>) and Footer (<footer>...</footer>)
  const rootStart = indexHtml.indexOf('<div id="root">');
  const mainStart = indexHtml.indexOf('<main');
  const rawHeaderRegion = indexHtml.slice(rootStart + '<div id="root">'.length, mainStart);
  const footerMatch = indexHtml.match(/<footer\b[\s\S]*?<\/footer>/);
  if (!footerMatch) throw new Error('Could not find <footer> in index.html');
  const rawFooterRegion = footerMatch[0];

  const cleanHeaderHtml = stripActiveLinkState(rawHeaderRegion);
  const cleanFooterHtml = stripActiveLinkState(rawFooterRegion);

  // Prepare directories
  await fs.mkdir(path.join(SRC_DIR, 'components', 'layout'), { recursive: true });
  await fs.mkdir(path.join(SRC_DIR, 'components', 'sections'), { recursive: true });
  await fs.mkdir(path.join(SRC_DIR, 'layouts'), { recursive: true });
  await fs.mkdir(path.join(SRC_DIR, 'data', 'pages'), { recursive: true });
  await fs.mkdir(path.join(SRC_DIR, 'pages', 'components'), { recursive: true });
  await fs.mkdir(path.join(SRC_DIR, 'utils'), { recursive: true });

  // Write src/utils/active-links.ts
  await fs.writeFile(
    path.join(SRC_DIR, 'utils', 'active-links.ts'),
    `import { load } from 'cheerio';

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
`,
    'utf8'
  );

  // Write SiteHeader.astro & SiteFooter.astro
  await fs.writeFile(
    path.join(SRC_DIR, 'components', 'layout', 'SiteHeader.astro'),
    `---
import { applyActiveLinks } from '../../utils/active-links';

interface Props {
  currentPath?: string;
}

const { currentPath = Astro.url.pathname } = Astro.props;
const rawHeader = ${JSON.stringify(cleanHeaderHtml)};
const html = applyActiveLinks(rawHeader, currentPath);
---
<Fragment set:html={html} />
`,
    'utf8'
  );

  await fs.writeFile(
    path.join(SRC_DIR, 'components', 'layout', 'SiteFooter.astro'),
    `---
import { applyActiveLinks } from '../../utils/active-links';

interface Props {
  currentPath?: string;
}

const { currentPath = Astro.url.pathname } = Astro.props;
const rawFooter = ${JSON.stringify(cleanFooterHtml)};
const html = applyActiveLinks(rawFooter, currentPath);
---
<Fragment set:html={html} />
`,
    'utf8'
  );

  // Write BaseLayout.astro
  const cssTags = sharedCssHrefs
    .map((h) => `    <link href="${h}" rel="stylesheet" type="text/css" />`)
    .join('\n');
  const iconTags = faviconLinksHtml.map((t) => `    ${t}`).join('\n');
  const jsTags = bodyScriptSrcs
    .map((s) => `    <script src="${s}" is:inline></script>`)
    .join('\n');

  await fs.writeFile(
    path.join(SRC_DIR, 'layouts', 'BaseLayout.astro'),
    `---
import SiteHeader from '../components/layout/SiteHeader.astro';
import SiteFooter from '../components/layout/SiteFooter.astro';

interface Props {
  title: string;
  description?: string;
  ogImage?: string;
  wfPageId?: string;
  theme?: 'light' | 'dark';
  extraBodyHtml?: string;
}

const {
  title,
  description = 'Helden plans, sources, moves and protects the goods of 2,400 of the world’s largest companies, on one platform, one network and one record, in 74 countries.',
  ogImage = '',
  wfPageId = '6af221bba823b4f30aed40c7',
  theme = 'light',
  extraBodyHtml = '',
} = Astro.props;

const webflowHideCss = ${JSON.stringify(webflowHideStyle)};
---
<!DOCTYPE html>
<html
  data-wf-domain="halden-saas-template.webflow.io"
  data-wf-page={wfPageId}
  data-wf-site="6af221b9a823b4f30aed40b6"
  data-wf-status="1"
  lang="en"
>
  <head>
    <meta charset="utf-8" />
    <title>{title}</title>
    <meta content={description} name="description" />
    <meta content={title} property="og:title" />
    <meta content={description} property="og:description" />
    {ogImage && <meta content={ogImage} property="og:image" />}
    <meta content={title} name="twitter:title" />
    <meta content={description} name="twitter:description" />
    {ogImage && <meta content={ogImage} name="twitter:image" />}
    <meta property="og:type" content="website" />
    <meta content="summary_large_image" name="twitter:card" />
    <meta content="width=device-width, initial-scale=1" name="viewport" />
${cssTags}
    <style set:html={webflowHideCss}></style>
    <script is:inline>
      !function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);
    </script>
${iconTags}
  </head>
  <body class={theme === 'dark' ? 'theme-dark' : undefined}>
    <div id="root">
      <SiteHeader currentPath={Astro.url.pathname} />
      <main id="main" tabindex="-1">
        <slot />
      </main>
      <SiteFooter currentPath={Astro.url.pathname} />
    </div>
    {extraBodyHtml && <Fragment set:html={extraBodyHtml} />}
${jsTags}
    <script is:inline>
      if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger, Observer, ScrollToPlugin, SplitText);
      }
    </script>
    <script src="/assets/js/helden-motion.js" is:inline></script>
    <script src="/assets/js/local-forms.js" defer></script>
  </body>
</html>
`,
    'utf8'
  );

  // 2. Parse all 72 pages, extract blocks, verify 100% coverage
  const pagesData = [];
  const componentInstances = new Map(); // componentName -> Array<{ route, html }>
  const unmappedKeys = new Set();

  for (const file of htmlFiles) {
    const html = await fs.readFile(file, 'utf8');
    const route = fileToRoute(file);
    const $ = load(html);

    const title = $('head title').text().trim() || 'Helden';
    const description = $('head meta[name="description"]').attr('content') || '';
    const ogImage = $('head meta[property="og:image"]').attr('content') || '';
    const wfPageId = $('html').attr('data-wf-page') || '6af221bba823b4f30aed40c7';
    const bodyClass = $('body').attr('class') || '';
    const theme = bodyClass.includes('theme-dark') ? 'dark' : 'light';

    // Check extra HTML after </footer> and before <script> (e.g. style-guide_states)
    let extraBodyHtml = '';
    const fEnd = html.indexOf('</footer>');
    const sStart = html.indexOf('<script', fEnd);
    if (fEnd !== -1 && sStart !== -1) {
      const between = html.slice(fEnd + '</footer>'.length, sStart).trim();
      if (between.startsWith('</div>') && between.length > '</div>'.length) {
        extraBodyHtml = between.slice('</div>'.length).trim();
      }
    }

    const blocks = [];
    $('main')
      .children()
      .each((_, el) => {
        const key = getBlockKey($, el);
        const spec = KEY_TO_SPEC.get(key);
        if (!spec) {
          unmappedKeys.add(`${route} :: ${key}`);
          return;
        }
        const blockHtml = $.html(el);
        blocks.push({
          componentName: spec.componentName,
          slug: spec.slug,
          name: spec.name,
          html: blockHtml,
        });
        if (!componentInstances.has(spec.componentName)) {
          componentInstances.set(spec.componentName, []);
        }
        componentInstances.get(spec.componentName).push({ route, html: blockHtml });
      });

    pagesData.push({
      route,
      title,
      description,
      ogImage,
      wfPageId,
      theme,
      extraBodyHtml,
      blocks,
    });
  }

  if (unmappedKeys.size > 0) {
    console.error('Unmapped <main> child keys:', [...unmappedKeys]);
    process.exit(1);
  }

  // 3. Write all section Astro components (src/components/sections/<Name>.astro)
  const registryEntries = [];
  let compNumber = 1;

  for (const spec of COMPONENT_SPECS) {
    const instances = componentInstances.get(spec.componentName) || [];
    if (instances.length === 0) {
      console.warn(`Warning: no instances found for ${spec.componentName}`);
      continue;
    }

    // Pick preferredRoute instance as defaultHtml
    const preferred =
      instances.find((inst) => inst.route === spec.preferredRoute) || instances[0];

    const componentFile = path.join(
      SRC_DIR,
      'components',
      'sections',
      `${spec.componentName}.astro`
    );

    const componentSource = `---
/**
 * ${spec.name}
 * Category: ${spec.category}
 * Aliases: ${spec.aliases.join(', ')}
 * Default source route: ${preferred.route}
 */
interface Props {
  html?: string;
}

const defaultHtml = ${JSON.stringify(preferred.html)};
const { html = defaultHtml } = Astro.props;
---
<Fragment set:html={html} />
`;
    await fs.writeFile(componentFile, componentSource, 'utf8');

    const usedOn = [...new Set(instances.map((i) => i.route))];
    registryEntries.push({
      number: compNumber++,
      slug: spec.slug,
      name: spec.name,
      componentName: spec.componentName,
      filePath: `src/components/sections/${spec.componentName}.astro`,
      category: spec.category,
      aliases: spec.aliases,
      description: spec.description,
      defaultRoute: preferred.route,
      usedOn,
    });
  }

  // 4. Write page JSON payloads & .astro page files
  const sitemapRoutes = [];

  for (const page of pagesData) {
    const jsonSlug = routeToPageJsonSlug(page.route);
    const jsonPath = path.join(SRC_DIR, 'data', 'pages', `${jsonSlug}.json`);
    await fs.writeFile(
      jsonPath,
      JSON.stringify({
        meta: {
          route: page.route,
          title: page.title,
          description: page.description,
          ogImage: page.ogImage,
          wfPageId: page.wfPageId,
          theme: page.theme,
          extraBodyHtml: page.extraBodyHtml,
        },
        blocks: page.blocks.map((b) => ({
          componentName: b.componentName,
          html: b.html,
        })),
      }),
      'utf8'
    );

    const astroPagePath = routeToAstroPagePath(page.route);
    await fs.mkdir(path.dirname(astroPagePath), { recursive: true });

    const relToSrc = path
      .relative(path.dirname(astroPagePath), SRC_DIR)
      .replace(/\\/g, '/');
    const uniqueComps = [...new Set(page.blocks.map((b) => b.componentName))];
    const imports = [
      `import BaseLayout from '${relToSrc}/layouts/BaseLayout.astro';`,
      ...uniqueComps.map(
        (c) => `import ${c} from '${relToSrc}/components/sections/${c}.astro';`
      ),
      `import pageData from '${relToSrc}/data/pages/${jsonSlug}.json';`,
    ].join('\n');

    const renderedBlocks = page.blocks
      .map(
        (b, idx) =>
          `  <${b.componentName} html={pageData.blocks[${idx}].html} />`
      )
      .join('\n');

    const astroContent = `---
${imports}
---
<BaseLayout
  title={pageData.meta.title}
  description={pageData.meta.description}
  ogImage={pageData.meta.ogImage}
  wfPageId={pageData.meta.wfPageId}
  theme={pageData.meta.theme as 'light' | 'dark'}
  extraBodyHtml={pageData.meta.extraBodyHtml}
>
${renderedBlocks}
</BaseLayout>
`;
    await fs.writeFile(astroPagePath, astroContent, 'utf8');

    sitemapRoutes.push({
      path: page.route,
      group: routeGroup(page.route),
      title: page.title,
      theme: page.theme,
      components: page.blocks.map((b) => ({
        name: b.name,
        componentName: b.componentName,
        slug: b.slug,
      })),
    });
  }

  // 5. Write src/data/components-registry.ts
  await fs.writeFile(
    path.join(SRC_DIR, 'data', 'components-registry.ts'),
    `export interface LegoComponentMeta {
  number: number;
  slug: string;
  name: string;
  componentName: string;
  filePath: string;
  category: string;
  aliases: string[];
  description: string;
  defaultRoute: string;
  usedOn: string[];
}

export const LEGO_COMPONENTS: LegoComponentMeta[] = ${JSON.stringify(
      registryEntries,
      null,
      2
    )};

export const COMPONENT_CATEGORIES: string[] = [
  'All',
  ...Array.from(new Set(LEGO_COMPONENTS.map((c) => c.category))),
];
`,
    'utf8'
  );

  // 6. Write src/data/sitemap.ts
  await fs.writeFile(
    path.join(SRC_DIR, 'data', 'sitemap.ts'),
    `export interface SitemapComponentRef {
  name: string;
  componentName: string;
  slug: string;
}

export interface SitemapRoute {
  path: string;
  group: string;
  title: string;
  theme: 'light' | 'dark';
  components: SitemapComponentRef[];
}

export const SITE_ROUTES: SitemapRoute[] = ${JSON.stringify(
      sitemapRoutes,
      null,
      2
    )};
`,
    'utf8'
  );

  // 7. Write SITEMAP.md
  const compTableRows = registryEntries
    .map(
      (c) =>
        `| ${String(c.number).padStart(2, '0')} | **${c.name}** | \`${c.aliases.join(', ')}\` | \`<${c.componentName} />\` | ${c.category} | \`${c.filePath}\` |`
    )
    .join('\n');

  const grouped = new Map();
  for (const r of sitemapRoutes) {
    if (!grouped.has(r.group)) grouped.set(r.group, []);
    grouped.get(r.group).push(r);
  }

  const routeSectionsMd = [...grouped.entries()]
    .map(([group, routes]) => {
      const lines = routes
        .map((r) => {
          const stack = r.components
            .map((c, idx) => `${idx + 1}. ${c.name} (\`${c.componentName}\`)`)
            .join(' → ');
          return `- **\`${r.path}\`** (${r.theme}) — *${r.title}*\n  - Stack: ${stack}`;
        })
        .join('\n');
      return `### ${group}\n${lines}`;
    })
    .join('\n\n');

  const sitemapMd = `# Helden Astro Sitemap & Lego Component Guide

This project has been refactored into **${registryEntries.length} reusable Astro Lego components** across **${pagesData.length} pages**.

- **Component Studio Side-Site**: \`/components\` (visual preview of every component with its name, aliases, and interactive Page Prompt Builder)
- **Visual Sitemap**: \`/sitemap\`

---

## How to Compose a New Page (Prompt Template)

When asking to create a new page from existing components, simply specify the route and numbered components by name or alias:

> *"Create a \`/enterprise-demo\` page, which includes: 1. Hero Cobalt, 2. Proof Yard, 3. Products 6-Tab Showcase, 4. Contact Sales Form, 5. Closing CTA Band."*

Every section component in \`src/components/sections/*.astro\` renders immediately with zero required props (using its default canonical markup) or accepts custom \`html\`/content props.

---

## Master Lego Component Catalog (${registryEntries.length} Components)

| # | Component Name | Aliases / Shorthand | Astro Tag | Category | File Path |
|---|---|---|---|---|---|
${compTableRows}

---

## Complete Site Route Map (${sitemapRoutes.length} Pages)

${routeSectionsMd}
`;
  await fs.writeFile(path.join(ROOT_DIR, 'SITEMAP.md'), sitemapMd, 'utf8');

  // 8. Delete old HTML files from public/ so Astro owns all routes cleanly
  for (const oldHtml of htmlFiles) {
    await fs.unlink(oldHtml);
  }
  // Remove empty directories inside public/ (excluding assets/)
  async function pruneEmptyDirs(dir) {
    for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const full = path.join(dir, entry.name);
      if (full === path.join(PUBLIC_DIR, 'assets')) continue;
      await pruneEmptyDirs(full);
      const remaining = await fs.readdir(full);
      if (remaining.length === 0) {
        await fs.rmdir(full);
      }
    }
  }
  await pruneEmptyDirs(PUBLIC_DIR);

  console.log('Refactor extraction complete!');
  console.log(`  Astro section components: ${registryEntries.length}`);
  console.log(`  Astro pages generated: ${pagesData.length}`);
  console.log(`  Generated: SITEMAP.md, src/data/components-registry.ts, src/data/sitemap.ts`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
