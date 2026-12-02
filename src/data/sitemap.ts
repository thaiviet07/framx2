export interface SitemapComponentRef {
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

export const SITE_ROUTES: SitemapRoute[] = [
  {
    "path": "/404",
    "group": "Template Docs & System",
    "title": "Page not found · Helden supply chain platform",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "404 Search & Quick Actions",
        "componentName": "NotFoundSearch",
        "slug": "not-found-search"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      }
    ]
  },
  {
    "path": "/careers",
    "group": "Company & Utility",
    "title": "Careers at Helden: work on the world's supply chains",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero — Clipped Photo & Metric",
        "componentName": "PageHeroClipped",
        "slug": "page-hero-clipped"
      },
      {
        "name": "Full-Width Photo Band",
        "componentName": "PhotoBand",
        "slug": "photo-band"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Map Beside Details",
        "componentName": "MapBeside",
        "slug": "map-beside"
      },
      {
        "name": "Interactive Scenario Tabs",
        "componentName": "ObjectTabs",
        "slug": "object-tabs"
      },
      {
        "name": "Filterable Directory Index",
        "componentName": "FilterIndex",
        "slug": "filter-index"
      },
      {
        "name": "Phase / Step Timeline",
        "componentName": "PhaseLine",
        "slug": "phase-line"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/changelog",
    "group": "Template Docs & System",
    "title": "Changelog: every version of the template · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      }
    ]
  },
  {
    "path": "/company",
    "group": "Company & Utility",
    "title": "About Helden: 9,800 people in 34 offices",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero — Clipped Photo & Metric",
        "componentName": "PageHeroClipped",
        "slug": "page-hero-clipped"
      },
      {
        "name": "Full-Width Photo Band",
        "componentName": "PhotoBand",
        "slug": "photo-band"
      },
      {
        "name": "Key Figures Row",
        "componentName": "FigureRow",
        "slug": "figure-row"
      },
      {
        "name": "Company Milestone Years Track",
        "componentName": "YearsTrack",
        "slug": "years-track"
      },
      {
        "name": "Shareholder Letter",
        "componentName": "LetterSection",
        "slug": "letter-section"
      },
      {
        "name": "Map Beside Details",
        "componentName": "MapBeside",
        "slug": "map-beside"
      },
      {
        "name": "Leadership / People Grid",
        "componentName": "PeopleGrid",
        "slug": "people-grid"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/contact",
    "group": "Company & Utility",
    "title": "Contact Helden: sales, support, press, offices",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Structured Data Table",
        "componentName": "DataTable",
        "slug": "data-table"
      },
      {
        "name": "Structured Data Table",
        "componentName": "DataTable",
        "slug": "data-table"
      }
    ]
  },
  {
    "path": "/customer-story/brightfold-foods",
    "group": "Customers",
    "title": "Brightfold Foods: a Helden customer story",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero — Clipped Photo & Metric",
        "componentName": "PageHeroClipped",
        "slug": "page-hero-clipped"
      },
      {
        "name": "Full-Width Photo Band",
        "componentName": "PhotoBand",
        "slug": "photo-band"
      },
      {
        "name": "Key Figures Row",
        "componentName": "FigureRow",
        "slug": "figure-row"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/customer-story/kaiden-electronics",
    "group": "Customers",
    "title": "Kaiden Electronics: a Helden customer story",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero — Clipped Photo & Metric",
        "componentName": "PageHeroClipped",
        "slug": "page-hero-clipped"
      },
      {
        "name": "Full-Width Photo Band",
        "componentName": "PhotoBand",
        "slug": "photo-band"
      },
      {
        "name": "Key Figures Row",
        "componentName": "FigureRow",
        "slug": "figure-row"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/customer-story/marlow-reid",
    "group": "Customers",
    "title": "Marlow & Reid: a Helden customer story",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero — Clipped Photo & Metric",
        "componentName": "PageHeroClipped",
        "slug": "page-hero-clipped"
      },
      {
        "name": "Full-Width Photo Band",
        "componentName": "PhotoBand",
        "slug": "photo-band"
      },
      {
        "name": "Key Figures Row",
        "componentName": "FigureRow",
        "slug": "figure-row"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/customer-story/norrvik-automotive",
    "group": "Customers",
    "title": "Norrvik Automotive: a Helden customer story",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero — Clipped Photo & Metric",
        "componentName": "PageHeroClipped",
        "slug": "page-hero-clipped"
      },
      {
        "name": "Full-Width Photo Band",
        "componentName": "PhotoBand",
        "slug": "photo-band"
      },
      {
        "name": "Key Figures Row",
        "componentName": "FigureRow",
        "slug": "figure-row"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/customer-story/tornvale-industrial",
    "group": "Customers",
    "title": "Tornvale Industrial: a Helden customer story",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero — Clipped Photo & Metric",
        "componentName": "PageHeroClipped",
        "slug": "page-hero-clipped"
      },
      {
        "name": "Full-Width Photo Band",
        "componentName": "PhotoBand",
        "slug": "photo-band"
      },
      {
        "name": "Key Figures Row",
        "componentName": "FigureRow",
        "slug": "figure-row"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/customer-story/veranth-pharma",
    "group": "Customers",
    "title": "Veranth Pharma: a Helden customer story",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero — Clipped Photo & Metric",
        "componentName": "PageHeroClipped",
        "slug": "page-hero-clipped"
      },
      {
        "name": "Full-Width Photo Band",
        "componentName": "PhotoBand",
        "slug": "photo-band"
      },
      {
        "name": "Key Figures Row",
        "componentName": "FigureRow",
        "slug": "figure-row"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/customers",
    "group": "Customers",
    "title": "Customer stories, with the figures · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Featured Customer Story",
        "componentName": "StoryFeature",
        "slug": "story-feature"
      },
      {
        "name": "Filterable Directory Index",
        "componentName": "FilterIndex",
        "slug": "filter-index"
      },
      {
        "name": "Customer Logo Mark Wall",
        "componentName": "MarkWall",
        "slug": "mark-wall"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/editions",
    "group": "Platform",
    "title": "Editions, pricing and support · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Pricing / Edition Columns",
        "componentName": "EditionColumns",
        "slug": "pricing-editions"
      },
      {
        "name": "Edition Comparison Matrix",
        "componentName": "EditionFeatures",
        "slug": "edition-features"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Photo Beside Content",
        "componentName": "PhotoBeside",
        "slug": "photo-beside"
      },
      {
        "name": "Structured Data Table",
        "componentName": "DataTable",
        "slug": "data-table"
      },
      {
        "name": "FAQ Accordion List",
        "componentName": "FaqList",
        "slug": "faq-list"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/events",
    "group": "Resources & Events",
    "title": "Helden World 2027, Rotterdam, 9–11 March · Events",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero — Clipped Photo & Metric",
        "componentName": "PageHeroClipped",
        "slug": "page-hero-clipped"
      },
      {
        "name": "Full-Width Photo Band",
        "componentName": "PhotoBand",
        "slug": "photo-band"
      },
      {
        "name": "Structured Data Table",
        "componentName": "DataTable",
        "slug": "data-table"
      },
      {
        "name": "Leadership / People Grid",
        "componentName": "PeopleGrid",
        "slug": "people-grid"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      },
      {
        "name": "Events & Calendar Columns",
        "componentName": "DateColumns",
        "slug": "date-columns"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      }
    ]
  },
  {
    "path": "/home-cobalt-dark",
    "group": "Home Variants",
    "title": "Home Cobalt Dark · Helden supply chain platform",
    "theme": "dark",
    "components": [
      {
        "name": "Hero — Cobalt Band & KPIs",
        "componentName": "HeroCobalt",
        "slug": "hero-cobalt"
      },
      {
        "name": "Connected Products Strip",
        "componentName": "ConnectedProducts",
        "slug": "connected-products"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Products 6-Tab Showcase",
        "componentName": "ProductsShowcase",
        "slug": "products-showcase"
      },
      {
        "name": "Results Yard",
        "componentName": "ResultsYard",
        "slug": "results-yard"
      },
      {
        "name": "Dark Network Metrics Band",
        "componentName": "NetworkInk",
        "slug": "network-ink"
      },
      {
        "name": "Photo Beside Content",
        "componentName": "PhotoBeside",
        "slug": "photo-beside"
      },
      {
        "name": "Trust Photo Carousel",
        "componentName": "TrustCarousel",
        "slug": "trust-carousel"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/home-cobalt",
    "group": "Home Variants",
    "title": "Home Cobalt · Helden supply chain platform",
    "theme": "light",
    "components": [
      {
        "name": "Hero — Cobalt Band & KPIs",
        "componentName": "HeroCobalt",
        "slug": "hero-cobalt"
      },
      {
        "name": "Connected Products Strip",
        "componentName": "ConnectedProducts",
        "slug": "connected-products"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Products 6-Tab Showcase",
        "componentName": "ProductsShowcase",
        "slug": "products-showcase"
      },
      {
        "name": "Results Yard",
        "componentName": "ResultsYard",
        "slug": "results-yard"
      },
      {
        "name": "Dark Network Metrics Band",
        "componentName": "NetworkInk",
        "slug": "network-ink"
      },
      {
        "name": "Photo Beside Content",
        "componentName": "PhotoBeside",
        "slug": "photo-beside"
      },
      {
        "name": "Trust Photo Carousel",
        "componentName": "TrustCarousel",
        "slug": "trust-carousel"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/home-dark",
    "group": "Home Variants",
    "title": "Home Dark · Helden supply chain platform",
    "theme": "dark",
    "components": [
      {
        "name": "Hero — World Map & Shipping Lanes",
        "componentName": "HeroLanes",
        "slug": "hero-lanes"
      },
      {
        "name": "Proof Yard & Customer Logo Strip",
        "componentName": "ProofYard",
        "slug": "proof-yard"
      },
      {
        "name": "Platform Architecture Diagram",
        "componentName": "PlatformBand",
        "slug": "platform-band"
      },
      {
        "name": "Products 6-Tab Showcase",
        "componentName": "ProductsShowcase",
        "slug": "products-showcase"
      },
      {
        "name": "Intelligence Split",
        "componentName": "IntelligenceSplit",
        "slug": "intelligence-split"
      },
      {
        "name": "Story Days — Typhoon Timeline",
        "componentName": "StoryDaysTimeline",
        "slug": "story-days-timeline"
      },
      {
        "name": "World Grid & Data Residency",
        "componentName": "WorldGrid",
        "slug": "world-grid"
      },
      {
        "name": "Industry Tiles 3×2 Grid",
        "componentName": "IndustryTiles",
        "slug": "industry-tiles"
      },
      {
        "name": "Customers Quote & Metrics Grid",
        "componentName": "CustomersGrid",
        "slug": "customers-grid"
      },
      {
        "name": "Trust Photo Carousel",
        "componentName": "TrustCarousel",
        "slug": "trust-carousel"
      },
      {
        "name": "Latest Research & News Tiles",
        "componentName": "LatestTiles",
        "slug": "latest-tiles"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/home-monument-dark",
    "group": "Home Variants",
    "title": "Home Monument Dark · Helden supply chain platform",
    "theme": "dark",
    "components": [
      {
        "name": "Hero — Full-Bleed Monument",
        "componentName": "HeroMonument",
        "slug": "hero-monument"
      },
      {
        "name": "Photo Belt",
        "componentName": "PhotoBelt",
        "slug": "photo-belt"
      },
      {
        "name": "Large Editorial Statement",
        "componentName": "StatementBand",
        "slug": "statement-band"
      },
      {
        "name": "Platform Monument Slabs",
        "componentName": "PlatformMonument",
        "slug": "platform-monument"
      },
      {
        "name": "Product Index List",
        "componentName": "ProductIndex",
        "slug": "product-index"
      },
      {
        "name": "Story Monument — Kaohsiung Timeline",
        "componentName": "StoryMonument",
        "slug": "story-monument"
      },
      {
        "name": "Outcomes & Intelligence",
        "componentName": "OutcomesIntelligence",
        "slug": "outcomes-intelligence"
      },
      {
        "name": "World Monument Map",
        "componentName": "WorldMonument",
        "slug": "world-monument"
      },
      {
        "name": "Industry Strips",
        "componentName": "IndustryStrips",
        "slug": "industry-strips"
      },
      {
        "name": "Customer Monument",
        "componentName": "CustomerMonument",
        "slug": "customer-monument"
      },
      {
        "name": "Trust & Compliance Monument",
        "componentName": "TrustMonument",
        "slug": "trust-monument"
      },
      {
        "name": "Closing Photo Blocks",
        "componentName": "ClosingBlocks",
        "slug": "closing-blocks"
      }
    ]
  },
  {
    "path": "/home-monument",
    "group": "Home Variants",
    "title": "Home Monument · Helden supply chain platform",
    "theme": "light",
    "components": [
      {
        "name": "Hero — Full-Bleed Monument",
        "componentName": "HeroMonument",
        "slug": "hero-monument"
      },
      {
        "name": "Photo Belt",
        "componentName": "PhotoBelt",
        "slug": "photo-belt"
      },
      {
        "name": "Large Editorial Statement",
        "componentName": "StatementBand",
        "slug": "statement-band"
      },
      {
        "name": "Platform Monument Slabs",
        "componentName": "PlatformMonument",
        "slug": "platform-monument"
      },
      {
        "name": "Product Index List",
        "componentName": "ProductIndex",
        "slug": "product-index"
      },
      {
        "name": "Story Monument — Kaohsiung Timeline",
        "componentName": "StoryMonument",
        "slug": "story-monument"
      },
      {
        "name": "Outcomes & Intelligence",
        "componentName": "OutcomesIntelligence",
        "slug": "outcomes-intelligence"
      },
      {
        "name": "World Monument Map",
        "componentName": "WorldMonument",
        "slug": "world-monument"
      },
      {
        "name": "Industry Strips",
        "componentName": "IndustryStrips",
        "slug": "industry-strips"
      },
      {
        "name": "Customer Monument",
        "componentName": "CustomerMonument",
        "slug": "customer-monument"
      },
      {
        "name": "Trust & Compliance Monument",
        "componentName": "TrustMonument",
        "slug": "trust-monument"
      },
      {
        "name": "Closing Photo Blocks",
        "componentName": "ClosingBlocks",
        "slug": "closing-blocks"
      }
    ]
  },
  {
    "path": "/",
    "group": "Home Variants",
    "title": "Helden - Webflow HTML website template",
    "theme": "light",
    "components": [
      {
        "name": "Hero — World Map & Shipping Lanes",
        "componentName": "HeroLanes",
        "slug": "hero-lanes"
      },
      {
        "name": "Proof Yard & Customer Logo Strip",
        "componentName": "ProofYard",
        "slug": "proof-yard"
      },
      {
        "name": "Platform Architecture Diagram",
        "componentName": "PlatformBand",
        "slug": "platform-band"
      },
      {
        "name": "Products 6-Tab Showcase",
        "componentName": "ProductsShowcase",
        "slug": "products-showcase"
      },
      {
        "name": "Intelligence Split",
        "componentName": "IntelligenceSplit",
        "slug": "intelligence-split"
      },
      {
        "name": "Story Days — Typhoon Timeline",
        "componentName": "StoryDaysTimeline",
        "slug": "story-days-timeline"
      },
      {
        "name": "World Grid & Data Residency",
        "componentName": "WorldGrid",
        "slug": "world-grid"
      },
      {
        "name": "Industry Tiles 3×2 Grid",
        "componentName": "IndustryTiles",
        "slug": "industry-tiles"
      },
      {
        "name": "Customers Quote & Metrics Grid",
        "componentName": "CustomersGrid",
        "slug": "customers-grid"
      },
      {
        "name": "Trust Photo Carousel",
        "componentName": "TrustCarousel",
        "slug": "trust-carousel"
      },
      {
        "name": "Latest Research & News Tiles",
        "componentName": "LatestTiles",
        "slug": "latest-tiles"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/industries",
    "group": "Industries",
    "title": "Industries: from automotive to high tech · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Photo Yard",
        "componentName": "PhotoYard",
        "slug": "photo-yard"
      },
      {
        "name": "Featured Customer Story",
        "componentName": "StoryFeature",
        "slug": "story-feature"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/industry/automotive",
    "group": "Industries",
    "title": "Helden for automotive supply chains",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero — Clipped Photo & Metric",
        "componentName": "PageHeroClipped",
        "slug": "page-hero-clipped"
      },
      {
        "name": "Full-Width Photo Band",
        "componentName": "PhotoBand",
        "slug": "photo-band"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Large Customer Quote",
        "componentName": "QuoteAtSize",
        "slug": "quote-at-size"
      },
      {
        "name": "Structured Data Table",
        "componentName": "DataTable",
        "slug": "data-table"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/industry/consumer-goods",
    "group": "Industries",
    "title": "Helden for consumer goods supply chains",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero — Clipped Photo & Metric",
        "componentName": "PageHeroClipped",
        "slug": "page-hero-clipped"
      },
      {
        "name": "Full-Width Photo Band",
        "componentName": "PhotoBand",
        "slug": "photo-band"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Large Customer Quote",
        "componentName": "QuoteAtSize",
        "slug": "quote-at-size"
      },
      {
        "name": "Structured Data Table",
        "componentName": "DataTable",
        "slug": "data-table"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/industry/high-tech",
    "group": "Industries",
    "title": "Helden for high tech supply chains",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero — Clipped Photo & Metric",
        "componentName": "PageHeroClipped",
        "slug": "page-hero-clipped"
      },
      {
        "name": "Full-Width Photo Band",
        "componentName": "PhotoBand",
        "slug": "photo-band"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Large Customer Quote",
        "componentName": "QuoteAtSize",
        "slug": "quote-at-size"
      },
      {
        "name": "Structured Data Table",
        "componentName": "DataTable",
        "slug": "data-table"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/industry/industrial-manufacturing",
    "group": "Industries",
    "title": "Helden for industrial manufacturing supply chains",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero — Clipped Photo & Metric",
        "componentName": "PageHeroClipped",
        "slug": "page-hero-clipped"
      },
      {
        "name": "Full-Width Photo Band",
        "componentName": "PhotoBand",
        "slug": "photo-band"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Large Customer Quote",
        "componentName": "QuoteAtSize",
        "slug": "quote-at-size"
      },
      {
        "name": "Structured Data Table",
        "componentName": "DataTable",
        "slug": "data-table"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/industry/life-sciences",
    "group": "Industries",
    "title": "Helden for life sciences supply chains",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero — Clipped Photo & Metric",
        "componentName": "PageHeroClipped",
        "slug": "page-hero-clipped"
      },
      {
        "name": "Full-Width Photo Band",
        "componentName": "PhotoBand",
        "slug": "photo-band"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Large Customer Quote",
        "componentName": "QuoteAtSize",
        "slug": "quote-at-size"
      },
      {
        "name": "Structured Data Table",
        "componentName": "DataTable",
        "slug": "data-table"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/industry/retail",
    "group": "Industries",
    "title": "Helden for retail supply chains",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero — Clipped Photo & Metric",
        "componentName": "PageHeroClipped",
        "slug": "page-hero-clipped"
      },
      {
        "name": "Full-Width Photo Band",
        "componentName": "PhotoBand",
        "slug": "photo-band"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Large Customer Quote",
        "componentName": "QuoteAtSize",
        "slug": "quote-at-size"
      },
      {
        "name": "Structured Data Table",
        "componentName": "DataTable",
        "slug": "data-table"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/instructions",
    "group": "Template Docs & System",
    "title": "Instructions: editing the template · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      }
    ]
  },
  {
    "path": "/integrations",
    "group": "Platform",
    "title": "Integrations: 240 connectors and open APIs · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Photo Beside Content",
        "componentName": "PhotoBeside",
        "slug": "photo-beside"
      },
      {
        "name": "Text Beside Visual Object",
        "componentName": "TextBesideObject",
        "slug": "text-beside-object"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      }
    ]
  },
  {
    "path": "/intelligence",
    "group": "Platform",
    "title": "Helden Intelligence: agents propose, people decide",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Text Beside Visual Object",
        "componentName": "TextBesideObject",
        "slug": "text-beside-object"
      },
      {
        "name": "Interactive Scenario Tabs",
        "componentName": "ObjectTabs",
        "slug": "object-tabs"
      },
      {
        "name": "Photo Statement",
        "componentName": "PhotoStatement",
        "slug": "photo-statement"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "FAQ Accordion List",
        "componentName": "FaqList",
        "slug": "faq-list"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/investors",
    "group": "Company & Utility",
    "title": "Investor relations: results and governance · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Key Figures Row",
        "componentName": "FigureRow",
        "slug": "figure-row"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Fact Yard",
        "componentName": "FactYard",
        "slug": "fact-yard"
      },
      {
        "name": "Events & Calendar Columns",
        "componentName": "DateColumns",
        "slug": "date-columns"
      },
      {
        "name": "Documents & Reports List",
        "componentName": "DocumentsList",
        "slug": "documents-list"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/leadership",
    "group": "Company & Utility",
    "title": "Leadership: executive team and board · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Leadership / People Grid",
        "componentName": "PeopleGrid",
        "slug": "people-grid"
      },
      {
        "name": "Leadership / People Grid",
        "componentName": "PeopleGrid",
        "slug": "people-grid"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/legal-page/accessibility",
    "group": "Legal",
    "title": "Accessibility statement · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      }
    ]
  },
  {
    "path": "/legal-page/cookies",
    "group": "Legal",
    "title": "Cookie notice · Helden supply chain platform",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      }
    ]
  },
  {
    "path": "/legal-page/modern-slavery",
    "group": "Legal",
    "title": "Modern slavery statement · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      }
    ]
  },
  {
    "path": "/legal-page/privacy",
    "group": "Legal",
    "title": "Privacy notice · Helden supply chain platform",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      }
    ]
  },
  {
    "path": "/legal-page/terms",
    "group": "Legal",
    "title": "Terms of use · Helden supply chain platform",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      }
    ]
  },
  {
    "path": "/licenses",
    "group": "Template Docs & System",
    "title": "Licenses: photographs, type and code · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      }
    ]
  },
  {
    "path": "/newsroom",
    "group": "Newsroom",
    "title": "Newsroom: press releases and media · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      },
      {
        "name": "Filterable Directory Index",
        "componentName": "FilterIndex",
        "slug": "filter-index"
      },
      {
        "name": "Structured Data Table",
        "componentName": "DataTable",
        "slug": "data-table"
      },
      {
        "name": "Documents & Reports List",
        "componentName": "DocumentsList",
        "slug": "documents-list"
      }
    ]
  },
  {
    "path": "/partners",
    "group": "Platform",
    "title": "Implementation and technology partners · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Filterable Directory Index",
        "componentName": "FilterIndex",
        "slug": "filter-index"
      },
      {
        "name": "Photo Beside Content",
        "componentName": "PhotoBeside",
        "slug": "photo-beside"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      }
    ]
  },
  {
    "path": "/platform",
    "group": "Platform",
    "title": "The platform: one record under six products · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Platform Architecture Diagram",
        "componentName": "PlatformBand",
        "slug": "platform-band"
      },
      {
        "name": "Map Beside Details",
        "componentName": "MapBeside",
        "slug": "map-beside"
      },
      {
        "name": "Products 6-Tab Showcase",
        "componentName": "ProductsShowcase",
        "slug": "products-showcase"
      },
      {
        "name": "Text Beside Visual Object",
        "componentName": "TextBesideObject",
        "slug": "text-beside-object"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Phase / Step Timeline",
        "componentName": "PhaseLine",
        "slug": "phase-line"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/press-release/full-year-2025-results",
    "group": "Newsroom",
    "title": "Helden reports full-year 2025 results",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      }
    ]
  },
  {
    "path": "/press-release/halden-world-2027-announced",
    "group": "Newsroom",
    "title": "Helden World 2027 comes home to Rotterdam",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      }
    ]
  },
  {
    "path": "/press-release/intelligence-across-six-products",
    "group": "Newsroom",
    "title": "Helden Intelligence now acts across all six products",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      }
    ]
  },
  {
    "path": "/press-release/intelligence-launch-2025",
    "group": "Newsroom",
    "title": "Helden launches Intelligence: agents propose, people decide",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      }
    ]
  },
  {
    "path": "/press-release/q3-2026-results",
    "group": "Newsroom",
    "title": "Helden reports third-quarter 2026 results",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      }
    ]
  },
  {
    "path": "/press-release/state-of-supply-2026",
    "group": "Newsroom",
    "title": "The State of Supply 2026: 71% expect a major disruption",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      }
    ]
  },
  {
    "path": "/press-release/uae-data-region",
    "group": "Newsroom",
    "title": "Helden opens its data region in the UAE",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      }
    ]
  },
  {
    "path": "/product/footprint",
    "group": "Products",
    "title": "Footprint · the Helden supply chain platform",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Product Screen Band",
        "componentName": "ScreenBand",
        "slug": "screen-band"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Photo Beside Content",
        "componentName": "PhotoBeside",
        "slug": "photo-beside"
      },
      {
        "name": "Phase / Step Timeline",
        "componentName": "PhaseLine",
        "slug": "phase-line"
      },
      {
        "name": "Connected Products Strip",
        "componentName": "ConnectedProducts",
        "slug": "connected-products"
      },
      {
        "name": "Photo Statement",
        "componentName": "PhotoStatement",
        "slug": "photo-statement"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/product/planning",
    "group": "Products",
    "title": "Planning · the Helden supply chain platform",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Product Screen Band",
        "componentName": "ScreenBand",
        "slug": "screen-band"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Photo Beside Content",
        "componentName": "PhotoBeside",
        "slug": "photo-beside"
      },
      {
        "name": "Phase / Step Timeline",
        "componentName": "PhaseLine",
        "slug": "phase-line"
      },
      {
        "name": "Connected Products Strip",
        "componentName": "ConnectedProducts",
        "slug": "connected-products"
      },
      {
        "name": "Photo Statement",
        "componentName": "PhotoStatement",
        "slug": "photo-statement"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/product/risk",
    "group": "Products",
    "title": "Risk · the Helden supply chain platform",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Product Screen Band",
        "componentName": "ScreenBand",
        "slug": "screen-band"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Photo Beside Content",
        "componentName": "PhotoBeside",
        "slug": "photo-beside"
      },
      {
        "name": "Phase / Step Timeline",
        "componentName": "PhaseLine",
        "slug": "phase-line"
      },
      {
        "name": "Connected Products Strip",
        "componentName": "ConnectedProducts",
        "slug": "connected-products"
      },
      {
        "name": "Photo Statement",
        "componentName": "PhotoStatement",
        "slug": "photo-statement"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/product/source",
    "group": "Products",
    "title": "Source · the Helden supply chain platform",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Product Screen Band",
        "componentName": "ScreenBand",
        "slug": "screen-band"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Photo Beside Content",
        "componentName": "PhotoBeside",
        "slug": "photo-beside"
      },
      {
        "name": "Phase / Step Timeline",
        "componentName": "PhaseLine",
        "slug": "phase-line"
      },
      {
        "name": "Connected Products Strip",
        "componentName": "ConnectedProducts",
        "slug": "connected-products"
      },
      {
        "name": "Photo Statement",
        "componentName": "PhotoStatement",
        "slug": "photo-statement"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/product/transport",
    "group": "Products",
    "title": "Transport · the Helden supply chain platform",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Product Screen Band",
        "componentName": "ScreenBand",
        "slug": "screen-band"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Photo Beside Content",
        "componentName": "PhotoBeside",
        "slug": "photo-beside"
      },
      {
        "name": "Phase / Step Timeline",
        "componentName": "PhaseLine",
        "slug": "phase-line"
      },
      {
        "name": "Connected Products Strip",
        "componentName": "ConnectedProducts",
        "slug": "connected-products"
      },
      {
        "name": "Photo Statement",
        "componentName": "PhotoStatement",
        "slug": "photo-statement"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/product/visibility",
    "group": "Products",
    "title": "Visibility · the Helden supply chain platform",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Product Screen Band",
        "componentName": "ScreenBand",
        "slug": "screen-band"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Photo Beside Content",
        "componentName": "PhotoBeside",
        "slug": "photo-beside"
      },
      {
        "name": "Phase / Step Timeline",
        "componentName": "PhaseLine",
        "slug": "phase-line"
      },
      {
        "name": "Connected Products Strip",
        "componentName": "ConnectedProducts",
        "slug": "connected-products"
      },
      {
        "name": "Photo Statement",
        "componentName": "PhotoStatement",
        "slug": "photo-statement"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/resource/agents-with-limits",
    "group": "Resources & Events",
    "title": "Agents with limits · Analyst paper · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Key Figures Row",
        "componentName": "FigureRow",
        "slug": "figure-row"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      }
    ]
  },
  {
    "path": "/resource/cold-chains-with-a-history",
    "group": "Resources & Events",
    "title": "Cold chains with a history · Webinar · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Key Figures Row",
        "componentName": "FigureRow",
        "slug": "figure-row"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      }
    ]
  },
  {
    "path": "/resource/less-stock-full-shelves",
    "group": "Resources & Events",
    "title": "Less stock, full shelves · Guide · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Key Figures Row",
        "componentName": "FigureRow",
        "slug": "figure-row"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      }
    ]
  },
  {
    "path": "/resource/mapping-past-tier-one",
    "group": "Resources & Events",
    "title": "Mapping past tier one in ninety days · Guide · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Key Figures Row",
        "componentName": "FigureRow",
        "slug": "figure-row"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      }
    ]
  },
  {
    "path": "/resource/scope-3-freight-to-glec",
    "group": "Resources & Events",
    "title": "Scope 3 freight, measured to GLEC · Guide · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Key Figures Row",
        "componentName": "FigureRow",
        "slug": "figure-row"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      }
    ]
  },
  {
    "path": "/resource/state-of-supply-2026",
    "group": "Resources & Events",
    "title": "The State of Supply 2026 · Report · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Key Figures Row",
        "componentName": "FigureRow",
        "slug": "figure-row"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      }
    ]
  },
  {
    "path": "/resource/tender-season",
    "group": "Resources & Events",
    "title": "Tender season, without the spreadsheets · Webinar · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Key Figures Row",
        "componentName": "FigureRow",
        "slug": "figure-row"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      },
      {
        "name": "Link Tiles Grid",
        "componentName": "LinkTiles",
        "slug": "link-tiles"
      }
    ]
  },
  {
    "path": "/resources",
    "group": "Resources & Events",
    "title": "Resources: reports, guides and webinars · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Text Beside Visual Object",
        "componentName": "TextBesideObject",
        "slug": "text-beside-object"
      },
      {
        "name": "Filterable Directory Index",
        "componentName": "FilterIndex",
        "slug": "filter-index"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  },
  {
    "path": "/role/customer-success-manager-life-sciences",
    "group": "Template Docs & System",
    "title": "Customer Success Manager, Life sciences · Helden careers",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Phase / Step Timeline",
        "componentName": "PhaseLine",
        "slug": "phase-line"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      }
    ]
  },
  {
    "path": "/role/enterprise-account-executive-automotive",
    "group": "Template Docs & System",
    "title": "Enterprise Account Executive, Automotive · Helden careers",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Phase / Step Timeline",
        "componentName": "PhaseLine",
        "slug": "phase-line"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      }
    ]
  },
  {
    "path": "/role/graduate-supply-chain-analyst",
    "group": "Template Docs & System",
    "title": "Graduate Supply Chain Analyst · Helden careers",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Phase / Step Timeline",
        "componentName": "PhaseLine",
        "slug": "phase-line"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      }
    ]
  },
  {
    "path": "/role/product-designer-planning",
    "group": "Template Docs & System",
    "title": "Product Designer, Planning · Helden careers",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Phase / Step Timeline",
        "componentName": "PhaseLine",
        "slug": "phase-line"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      }
    ]
  },
  {
    "path": "/role/senior-backend-engineer-network",
    "group": "Template Docs & System",
    "title": "Senior Backend Engineer, Network · Helden careers",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Phase / Step Timeline",
        "componentName": "PhaseLine",
        "slug": "phase-line"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      }
    ]
  },
  {
    "path": "/role/solutions-consultant-latin-america",
    "group": "Template Docs & System",
    "title": "Solutions Consultant · Helden careers",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Phase / Step Timeline",
        "componentName": "PhaseLine",
        "slug": "phase-line"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      }
    ]
  },
  {
    "path": "/role/staff-ml-engineer-intelligence",
    "group": "Template Docs & System",
    "title": "Staff Machine Learning Engineer, Intelligence · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Long-Form Article / Legal Body",
        "componentName": "ArticleBody",
        "slug": "article-body"
      },
      {
        "name": "Phase / Step Timeline",
        "componentName": "PhaseLine",
        "slug": "phase-line"
      },
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      }
    ]
  },
  {
    "path": "/sign-in",
    "group": "Company & Utility",
    "title": "Sign in to Helden: work email, then single sign-on",
    "theme": "light",
    "components": [
      {
        "name": "Contact Sales Form",
        "componentName": "ContactSalesForm",
        "slug": "contact-sales"
      }
    ]
  },
  {
    "path": "/style-guide",
    "group": "Template Docs & System",
    "title": "Style Guide: tags, buttons and colours · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Design System Style Section",
        "componentName": "StyleSection",
        "slug": "style-section"
      },
      {
        "name": "Design System Style Section",
        "componentName": "StyleSection",
        "slug": "style-section"
      },
      {
        "name": "Design System Style Section",
        "componentName": "StyleSection",
        "slug": "style-section"
      },
      {
        "name": "Design System Style Section",
        "componentName": "StyleSection",
        "slug": "style-section"
      }
    ]
  },
  {
    "path": "/trust",
    "group": "Platform",
    "title": "Trust centre: security, residency, uptime · Helden",
    "theme": "light",
    "components": [
      {
        "name": "Page Hero",
        "componentName": "PageHero",
        "slug": "page-hero"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Photo Statement",
        "componentName": "PhotoStatement",
        "slug": "photo-statement"
      },
      {
        "name": "Structured Data Table",
        "componentName": "DataTable",
        "slug": "data-table"
      },
      {
        "name": "Map Beside Details",
        "componentName": "MapBeside",
        "slug": "map-beside"
      },
      {
        "name": "90-Day Uptime Status Bars",
        "componentName": "UptimeBlock",
        "slug": "uptime-block"
      },
      {
        "name": "Structured Data Table",
        "componentName": "DataTable",
        "slug": "data-table"
      },
      {
        "name": "Capabilities Grid",
        "componentName": "CapabilitiesGrid",
        "slug": "capabilities"
      },
      {
        "name": "Documents & Reports List",
        "componentName": "DocumentsList",
        "slug": "documents-list"
      },
      {
        "name": "Closing CTA Band",
        "componentName": "ClosingCtaBand",
        "slug": "cta"
      }
    ]
  }
];
