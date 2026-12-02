export interface LegoComponentMeta {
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

export const LEGO_COMPONENTS: LegoComponentMeta[] = [
  {
    "number": 1,
    "slug": "hero-lanes",
    "name": "Hero — World Map & Shipping Lanes",
    "componentName": "HeroLanes",
    "filePath": "src/components/sections/HeroLanes.astro",
    "category": "Heroes",
    "aliases": [
      "hero",
      "hero map",
      "shipping lanes hero",
      "home hero"
    ],
    "description": "Two-column homepage hero with display headline, dual CTAs, and animated dotted world map with shipping lanes.",
    "defaultRoute": "/",
    "usedOn": [
      "/home-dark",
      "/"
    ]
  },
  {
    "number": 2,
    "slug": "hero-monument",
    "name": "Hero — Full-Bleed Monument",
    "componentName": "HeroMonument",
    "filePath": "src/components/sections/HeroMonument.astro",
    "category": "Heroes",
    "aliases": [
      "monument hero",
      "photo hero",
      "full-bleed hero"
    ],
    "description": "Full-bleed port photograph hero with coordinate marker, monument display typography, and dual CTAs.",
    "defaultRoute": "/home-monument",
    "usedOn": [
      "/home-monument-dark",
      "/home-monument"
    ]
  },
  {
    "number": 3,
    "slug": "hero-cobalt",
    "name": "Hero — Cobalt Band & KPIs",
    "componentName": "HeroCobalt",
    "filePath": "src/components/sections/HeroCobalt.astro",
    "category": "Heroes",
    "aliases": [
      "cobalt hero",
      "kpi hero",
      "blue hero"
    ],
    "description": "Full-bleed Cobalt hero band combining headline, CTAs, and a 4-column enterprise KPI strip.",
    "defaultRoute": "/home-cobalt",
    "usedOn": [
      "/home-cobalt-dark",
      "/home-cobalt"
    ]
  },
  {
    "number": 4,
    "slug": "page-hero",
    "name": "Page Hero",
    "componentName": "PageHero",
    "filePath": "src/components/sections/PageHero.astro",
    "category": "Heroes",
    "aliases": [
      "subpage hero",
      "editorial hero",
      "header band"
    ],
    "description": "Standard architectural page header with eyebrow, display headline, lead copy, optional CTA row, and bottom hairline.",
    "defaultRoute": "/platform",
    "usedOn": [
      "/404",
      "/changelog",
      "/contact",
      "/customers",
      "/editions",
      "/industries",
      "/instructions",
      "/integrations",
      "/intelligence",
      "/investors",
      "/leadership",
      "/legal-page/accessibility",
      "/legal-page/cookies",
      "/legal-page/modern-slavery",
      "/legal-page/privacy",
      "/legal-page/terms",
      "/licenses",
      "/newsroom",
      "/partners",
      "/platform",
      "/press-release/full-year-2025-results",
      "/press-release/halden-world-2027-announced",
      "/press-release/intelligence-across-six-products",
      "/press-release/intelligence-launch-2025",
      "/press-release/q3-2026-results",
      "/press-release/state-of-supply-2026",
      "/press-release/uae-data-region",
      "/product/footprint",
      "/product/planning",
      "/product/risk",
      "/product/source",
      "/product/transport",
      "/product/visibility",
      "/resource/agents-with-limits",
      "/resource/cold-chains-with-a-history",
      "/resource/less-stock-full-shelves",
      "/resource/mapping-past-tier-one",
      "/resource/scope-3-freight-to-glec",
      "/resource/state-of-supply-2026",
      "/resource/tender-season",
      "/resources",
      "/role/customer-success-manager-life-sciences",
      "/role/enterprise-account-executive-automotive",
      "/role/graduate-supply-chain-analyst",
      "/role/product-designer-planning",
      "/role/senior-backend-engineer-network",
      "/role/solutions-consultant-latin-america",
      "/role/staff-ml-engineer-intelligence",
      "/style-guide",
      "/trust"
    ]
  },
  {
    "number": 5,
    "slug": "page-hero-clipped",
    "name": "Page Hero — Clipped Photo & Metric",
    "componentName": "PageHeroClipped",
    "filePath": "src/components/sections/PageHeroClipped.astro",
    "category": "Heroes",
    "aliases": [
      "product hero",
      "clipped hero",
      "hero with metric"
    ],
    "description": "Split page hero with headline and dual CTAs alongside a clipped visual panel and key metric callout.",
    "defaultRoute": "/careers",
    "usedOn": [
      "/careers",
      "/company",
      "/customer-story/brightfold-foods",
      "/customer-story/kaiden-electronics",
      "/customer-story/marlow-reid",
      "/customer-story/norrvik-automotive",
      "/customer-story/tornvale-industrial",
      "/customer-story/veranth-pharma",
      "/events",
      "/industry/automotive",
      "/industry/consumer-goods",
      "/industry/high-tech",
      "/industry/industrial-manufacturing",
      "/industry/life-sciences",
      "/industry/retail"
    ]
  },
  {
    "number": 6,
    "slug": "contact-sales",
    "name": "Contact Sales Form",
    "componentName": "ContactSalesForm",
    "filePath": "src/components/sections/ContactSalesForm.astro",
    "category": "Forms & CTAs",
    "aliases": [
      "contact sales",
      "lead form",
      "sales form",
      "contact form",
      "request demo"
    ],
    "description": "Split layout pairing editorial guidance/regional details with an interactive Webflow form and local confirmation state.",
    "defaultRoute": "/contact",
    "usedOn": [
      "/contact",
      "/events",
      "/integrations",
      "/partners",
      "/resource/agents-with-limits",
      "/resource/cold-chains-with-a-history",
      "/resource/less-stock-full-shelves",
      "/resource/mapping-past-tier-one",
      "/resource/scope-3-freight-to-glec",
      "/resource/state-of-supply-2026",
      "/resource/tender-season",
      "/role/customer-success-manager-life-sciences",
      "/role/enterprise-account-executive-automotive",
      "/role/graduate-supply-chain-analyst",
      "/role/product-designer-planning",
      "/role/senior-backend-engineer-network",
      "/role/solutions-consultant-latin-america",
      "/role/staff-ml-engineer-intelligence",
      "/sign-in"
    ]
  },
  {
    "number": 7,
    "slug": "cta",
    "name": "Closing CTA Band",
    "componentName": "ClosingCtaBand",
    "filePath": "src/components/sections/ClosingCtaBand.astro",
    "category": "Forms & CTAs",
    "aliases": [
      "cta",
      "closing cta",
      "cobalt cta",
      "bottom cta",
      "talk to sales"
    ],
    "description": "Full-bleed Cobalt closing call-to-action band with dual buttons and regional sales phone numbers.",
    "defaultRoute": "/",
    "usedOn": [
      "/careers",
      "/company",
      "/customer-story/brightfold-foods",
      "/customer-story/kaiden-electronics",
      "/customer-story/marlow-reid",
      "/customer-story/norrvik-automotive",
      "/customer-story/tornvale-industrial",
      "/customer-story/veranth-pharma",
      "/customers",
      "/editions",
      "/home-cobalt-dark",
      "/home-cobalt",
      "/home-dark",
      "/",
      "/industries",
      "/industry/automotive",
      "/industry/consumer-goods",
      "/industry/high-tech",
      "/industry/industrial-manufacturing",
      "/industry/life-sciences",
      "/industry/retail",
      "/intelligence",
      "/investors",
      "/leadership",
      "/platform",
      "/product/footprint",
      "/product/planning",
      "/product/risk",
      "/product/source",
      "/product/transport",
      "/product/visibility",
      "/resources",
      "/trust"
    ]
  },
  {
    "number": 8,
    "slug": "closing-blocks",
    "name": "Closing Photo Blocks",
    "componentName": "ClosingBlocks",
    "filePath": "src/components/sections/ClosingBlocks.astro",
    "category": "Forms & CTAs",
    "aliases": [
      "photo cta",
      "split closing cta",
      "monument cta"
    ],
    "description": "Two-column dark photo CTA cards for exploring the platform or contacting sales.",
    "defaultRoute": "/home-monument",
    "usedOn": [
      "/home-monument-dark",
      "/home-monument"
    ]
  },
  {
    "number": 9,
    "slug": "proof-yard",
    "name": "Proof Yard & Customer Logo Strip",
    "componentName": "ProofYard",
    "filePath": "src/components/sections/ProofYard.astro",
    "category": "Proof & Metrics",
    "aliases": [
      "proof yard",
      "metrics mosaic",
      "stats grid",
      "logo strip",
      "social proof"
    ],
    "description": "Mosaic grid of port photography, animated KPI tiles (2,400 customers, $4.2T, 380M shipments), and 8 customer logos.",
    "defaultRoute": "/",
    "usedOn": [
      "/home-dark",
      "/"
    ]
  },
  {
    "number": 10,
    "slug": "results-yard",
    "name": "Results Yard",
    "componentName": "ResultsYard",
    "filePath": "src/components/sections/ResultsYard.astro",
    "category": "Proof & Metrics",
    "aliases": [
      "results grid",
      "kpi yard"
    ],
    "description": "Architectural grid of customer outcome figures and proof statements.",
    "defaultRoute": "/home-cobalt",
    "usedOn": [
      "/home-cobalt-dark",
      "/home-cobalt"
    ]
  },
  {
    "number": 11,
    "slug": "figure-row",
    "name": "Key Figures Row",
    "componentName": "FigureRow",
    "filePath": "src/components/sections/FigureRow.astro",
    "category": "Proof & Metrics",
    "aliases": [
      "figures",
      "stats row",
      "kpi row",
      "metrics strip"
    ],
    "description": "Multi-column row of large monument figures and supporting labels.",
    "defaultRoute": "/company",
    "usedOn": [
      "/company",
      "/customer-story/brightfold-foods",
      "/customer-story/kaiden-electronics",
      "/customer-story/marlow-reid",
      "/customer-story/norrvik-automotive",
      "/customer-story/tornvale-industrial",
      "/customer-story/veranth-pharma",
      "/investors",
      "/resource/agents-with-limits",
      "/resource/cold-chains-with-a-history",
      "/resource/less-stock-full-shelves",
      "/resource/mapping-past-tier-one",
      "/resource/scope-3-freight-to-glec",
      "/resource/state-of-supply-2026",
      "/resource/tender-season"
    ]
  },
  {
    "number": 12,
    "slug": "fact-yard",
    "name": "Fact Yard",
    "componentName": "FactYard",
    "filePath": "src/components/sections/FactYard.astro",
    "category": "Proof & Metrics",
    "aliases": [
      "company facts",
      "fact grid"
    ],
    "description": "Compact architectural fact grid pairing key figures with contextual descriptions.",
    "defaultRoute": "/investors",
    "usedOn": [
      "/investors"
    ]
  },
  {
    "number": 13,
    "slug": "network-ink",
    "name": "Dark Network Metrics Band",
    "componentName": "NetworkInk",
    "filePath": "src/components/sections/NetworkInk.astro",
    "category": "Proof & Metrics",
    "aliases": [
      "dark stats",
      "network metrics",
      "ink band"
    ],
    "description": "Full-bleed dark Ink band highlighting network scale (suppliers, plants, warehouses, carriers).",
    "defaultRoute": "/home-cobalt",
    "usedOn": [
      "/home-cobalt-dark",
      "/home-cobalt"
    ]
  },
  {
    "number": 14,
    "slug": "uptime-block",
    "name": "90-Day Uptime Status Bars",
    "componentName": "UptimeBlock",
    "filePath": "src/components/sections/UptimeBlock.astro",
    "category": "Proof & Metrics",
    "aliases": [
      "uptime",
      "system status",
      "availability bars"
    ],
    "description": "Service-by-service 90-day availability bars across all six products and APIs.",
    "defaultRoute": "/trust",
    "usedOn": [
      "/trust"
    ]
  },
  {
    "number": 15,
    "slug": "platform-band",
    "name": "Platform Architecture Diagram",
    "componentName": "PlatformBand",
    "filePath": "src/components/sections/PlatformBand.astro",
    "category": "Platform & Products",
    "aliases": [
      "platform diagram",
      "architecture",
      "six products diagram"
    ],
    "description": "Interactive 4-layer platform architecture diagram linking Helden Intelligence, six products, Connect, Network, and Trust.",
    "defaultRoute": "/",
    "usedOn": [
      "/home-dark",
      "/",
      "/platform"
    ]
  },
  {
    "number": 16,
    "slug": "platform-monument",
    "name": "Platform Monument Slabs",
    "componentName": "PlatformMonument",
    "filePath": "src/components/sections/PlatformMonument.astro",
    "category": "Platform & Products",
    "aliases": [
      "platform slabs",
      "monument platform"
    ],
    "description": "Monument-scale platform overview with layered architecture slabs.",
    "defaultRoute": "/home-monument",
    "usedOn": [
      "/home-monument-dark",
      "/home-monument"
    ]
  },
  {
    "number": 17,
    "slug": "products-showcase",
    "name": "Products 6-Tab Showcase",
    "componentName": "ProductsShowcase",
    "filePath": "src/components/sections/ProductsShowcase.astro",
    "category": "Platform & Products",
    "aliases": [
      "products tabs",
      "6-tab showcase",
      "product switcher"
    ],
    "description": "Interactive 6-tab product showcase (Visibility, Planning, Source, Transport, Risk, Footprint) with Cobalt photo panel.",
    "defaultRoute": "/",
    "usedOn": [
      "/home-cobalt-dark",
      "/home-cobalt",
      "/home-dark",
      "/",
      "/platform"
    ]
  },
  {
    "number": 18,
    "slug": "product-index",
    "name": "Product Index List",
    "componentName": "ProductIndex",
    "filePath": "src/components/sections/ProductIndex.astro",
    "category": "Platform & Products",
    "aliases": [
      "product list",
      "product directory"
    ],
    "description": "Structured index of all six Helden products with metrics and direct links.",
    "defaultRoute": "/home-monument",
    "usedOn": [
      "/home-monument-dark",
      "/home-monument"
    ]
  },
  {
    "number": 19,
    "slug": "connected-products",
    "name": "Connected Products Strip",
    "componentName": "ConnectedProducts",
    "filePath": "src/components/sections/ConnectedProducts.astro",
    "category": "Platform & Products",
    "aliases": [
      "related products",
      "connected strip",
      "product links"
    ],
    "description": "Horizontal strip of connected Helden products showing how each product feeds the shared record.",
    "defaultRoute": "/product/visibility",
    "usedOn": [
      "/home-cobalt-dark",
      "/home-cobalt",
      "/product/footprint",
      "/product/planning",
      "/product/risk",
      "/product/source",
      "/product/transport",
      "/product/visibility"
    ]
  },
  {
    "number": 20,
    "slug": "capabilities",
    "name": "Capabilities Grid",
    "componentName": "CapabilitiesGrid",
    "filePath": "src/components/sections/CapabilitiesGrid.astro",
    "category": "Platform & Products",
    "aliases": [
      "features",
      "capabilities",
      "3-column features",
      "feature grid"
    ],
    "description": "Multi-column capabilities breakdown detailing core workflows, integrations, and operational depth.",
    "defaultRoute": "/product/visibility",
    "usedOn": [
      "/404",
      "/careers",
      "/contact",
      "/customers",
      "/editions",
      "/industry/automotive",
      "/industry/consumer-goods",
      "/industry/high-tech",
      "/industry/industrial-manufacturing",
      "/industry/life-sciences",
      "/industry/retail",
      "/integrations",
      "/intelligence",
      "/partners",
      "/platform",
      "/product/footprint",
      "/product/planning",
      "/product/risk",
      "/product/source",
      "/product/transport",
      "/product/visibility",
      "/trust"
    ]
  },
  {
    "number": 21,
    "slug": "screen-band",
    "name": "Product Screen Band",
    "componentName": "ScreenBand",
    "filePath": "src/components/sections/ScreenBand.astro",
    "category": "Platform & Products",
    "aliases": [
      "product UI",
      "screen preview",
      "control tower"
    ],
    "description": "Structured UI preview band illustrating live operational tables, records, and controls.",
    "defaultRoute": "/product/visibility",
    "usedOn": [
      "/product/footprint",
      "/product/planning",
      "/product/risk",
      "/product/source",
      "/product/transport",
      "/product/visibility"
    ]
  },
  {
    "number": 22,
    "slug": "object-tabs",
    "name": "Interactive Scenario Tabs",
    "componentName": "ObjectTabs",
    "filePath": "src/components/sections/ObjectTabs.astro",
    "category": "Platform & Products",
    "aliases": [
      "scenario tabs",
      "interactive tabs",
      "agent scenarios"
    ],
    "description": "Interactive tabbed walkthrough of operational scenarios and agent-proposed actions.",
    "defaultRoute": "/intelligence",
    "usedOn": [
      "/careers",
      "/intelligence"
    ]
  },
  {
    "number": 23,
    "slug": "intelligence-split",
    "name": "Intelligence Split",
    "componentName": "IntelligenceSplit",
    "filePath": "src/components/sections/IntelligenceSplit.astro",
    "category": "Intelligence & Timelines",
    "aliases": [
      "ai split",
      "watches proposes acts",
      "intelligence"
    ],
    "description": "Split section contrasting the three-step Watches / Proposes / Acts governance model with operations photography.",
    "defaultRoute": "/",
    "usedOn": [
      "/home-dark",
      "/"
    ]
  },
  {
    "number": 24,
    "slug": "outcomes-intelligence",
    "name": "Outcomes & Intelligence",
    "componentName": "OutcomesIntelligence",
    "filePath": "src/components/sections/OutcomesIntelligence.astro",
    "category": "Intelligence & Timelines",
    "aliases": [
      "monument intelligence",
      "ai outcomes"
    ],
    "description": "Monument-scale breakdown of AI-assisted operational outcomes and human approval.",
    "defaultRoute": "/home-monument",
    "usedOn": [
      "/home-monument-dark",
      "/home-monument"
    ]
  },
  {
    "number": 25,
    "slug": "story-days-timeline",
    "name": "Story Days — Typhoon Timeline",
    "componentName": "StoryDaysTimeline",
    "filePath": "src/components/sections/StoryDaysTimeline.astro",
    "category": "Intelligence & Timelines",
    "aliases": [
      "timeline",
      "typhoon timeline",
      "9 days story",
      "dark timeline"
    ],
    "description": "Full-bleed dark Ink 10-day timeline showing how Helden spotted a Kaohsiung typhoon 9 days early.",
    "defaultRoute": "/",
    "usedOn": [
      "/home-dark",
      "/"
    ]
  },
  {
    "number": 26,
    "slug": "story-monument",
    "name": "Story Monument — Kaohsiung Timeline",
    "componentName": "StoryMonument",
    "filePath": "src/components/sections/StoryMonument.astro",
    "category": "Intelligence & Timelines",
    "aliases": [
      "monument timeline",
      "kaohsiung timeline"
    ],
    "description": "Dark monument timeline pairing orbital typhoon imagery and coordinates with timestamped resolution cards.",
    "defaultRoute": "/home-monument",
    "usedOn": [
      "/home-monument-dark",
      "/home-monument"
    ]
  },
  {
    "number": 27,
    "slug": "phase-line",
    "name": "Phase / Step Timeline",
    "componentName": "PhaseLine",
    "filePath": "src/components/sections/PhaseLine.astro",
    "category": "Intelligence & Timelines",
    "aliases": [
      "steps",
      "timeline steps",
      "rollout phases",
      "process"
    ],
    "description": "Chronological 4-step phase or signal timeline (Signal → Impact → Action → Outcome / Rollout Phases).",
    "defaultRoute": "/product/visibility",
    "usedOn": [
      "/careers",
      "/platform",
      "/product/footprint",
      "/product/planning",
      "/product/risk",
      "/product/source",
      "/product/transport",
      "/product/visibility",
      "/role/customer-success-manager-life-sciences",
      "/role/enterprise-account-executive-automotive",
      "/role/graduate-supply-chain-analyst",
      "/role/product-designer-planning",
      "/role/senior-backend-engineer-network",
      "/role/solutions-consultant-latin-america",
      "/role/staff-ml-engineer-intelligence"
    ]
  },
  {
    "number": 28,
    "slug": "years-track",
    "name": "Company Milestone Years Track",
    "componentName": "YearsTrack",
    "filePath": "src/components/sections/YearsTrack.astro",
    "category": "Intelligence & Timelines",
    "aliases": [
      "history",
      "milestones",
      "years timeline"
    ],
    "description": "Pinned horizontal scroll timeline highlighting Helden milestones from 2008 to 2026.",
    "defaultRoute": "/company",
    "usedOn": [
      "/company"
    ]
  },
  {
    "number": 29,
    "slug": "world-grid",
    "name": "World Grid & Data Residency",
    "componentName": "WorldGrid",
    "filePath": "src/components/sections/WorldGrid.astro",
    "category": "Industries & Global",
    "aliases": [
      "world map",
      "data residency",
      "global offices",
      "regions"
    ],
    "description": "Dotted global office map paired with the 6-region data-residency table.",
    "defaultRoute": "/",
    "usedOn": [
      "/home-dark",
      "/"
    ]
  },
  {
    "number": 30,
    "slug": "world-monument",
    "name": "World Monument Map",
    "componentName": "WorldMonument",
    "filePath": "src/components/sections/WorldMonument.astro",
    "category": "Industries & Global",
    "aliases": [
      "monument map",
      "global footprint"
    ],
    "description": "Full-width monument map showcasing Helden global regions and office hubs.",
    "defaultRoute": "/home-monument",
    "usedOn": [
      "/home-monument-dark",
      "/home-monument"
    ]
  },
  {
    "number": 31,
    "slug": "map-beside",
    "name": "Map Beside Details",
    "componentName": "MapBeside",
    "filePath": "src/components/sections/MapBeside.astro",
    "category": "Industries & Global",
    "aliases": [
      "office map",
      "residency map"
    ],
    "description": "Split layout pairing the dotted world map with regional details or office directories.",
    "defaultRoute": "/trust",
    "usedOn": [
      "/careers",
      "/company",
      "/platform",
      "/trust"
    ]
  },
  {
    "number": 32,
    "slug": "industry-tiles",
    "name": "Industry Tiles 3×2 Grid",
    "componentName": "IndustryTiles",
    "filePath": "src/components/sections/IndustryTiles.astro",
    "category": "Industries & Global",
    "aliases": [
      "industries",
      "industry grid",
      "6 industries"
    ],
    "description": "3×2 grid of full-bleed industry photo cards with pictograms and links to all six industry verticals.",
    "defaultRoute": "/",
    "usedOn": [
      "/home-dark",
      "/"
    ]
  },
  {
    "number": 33,
    "slug": "industry-strips",
    "name": "Industry Strips",
    "componentName": "IndustryStrips",
    "filePath": "src/components/sections/IndustryStrips.astro",
    "category": "Industries & Global",
    "aliases": [
      "industry list",
      "vertical strips"
    ],
    "description": "Horizontal editorial strips linking to all six industry pages.",
    "defaultRoute": "/home-monument",
    "usedOn": [
      "/home-monument-dark",
      "/home-monument"
    ]
  },
  {
    "number": 34,
    "slug": "customers-grid",
    "name": "Customers Quote & Metrics Grid",
    "componentName": "CustomersGrid",
    "filePath": "src/components/sections/CustomersGrid.astro",
    "category": "Customers & Social Proof",
    "aliases": [
      "customers",
      "testimonials",
      "case studies",
      "customer quote"
    ],
    "description": "Split customer quote with warehouse photo above a 3-tile case-study metric strip.",
    "defaultRoute": "/",
    "usedOn": [
      "/home-dark",
      "/"
    ]
  },
  {
    "number": 35,
    "slug": "customer-monument",
    "name": "Customer Monument",
    "componentName": "CustomerMonument",
    "filePath": "src/components/sections/CustomerMonument.astro",
    "category": "Customers & Social Proof",
    "aliases": [
      "monument quote",
      "customer spotlight"
    ],
    "description": "Monument-scale customer quote and enterprise case-study showcase.",
    "defaultRoute": "/home-monument",
    "usedOn": [
      "/home-monument-dark",
      "/home-monument"
    ]
  },
  {
    "number": 36,
    "slug": "trust-carousel",
    "name": "Trust Photo Carousel",
    "componentName": "TrustCarousel",
    "filePath": "src/components/sections/TrustCarousel.astro",
    "category": "Customers & Social Proof",
    "aliases": [
      "carousel",
      "slider",
      "customer slider",
      "trust slider"
    ],
    "description": "Interactive horizontal photo carousel featuring customer results with prev/next arrow controls.",
    "defaultRoute": "/",
    "usedOn": [
      "/home-cobalt-dark",
      "/home-cobalt",
      "/home-dark",
      "/"
    ]
  },
  {
    "number": 37,
    "slug": "trust-monument",
    "name": "Trust & Compliance Monument",
    "componentName": "TrustMonument",
    "filePath": "src/components/sections/TrustMonument.astro",
    "category": "Customers & Social Proof",
    "aliases": [
      "compliance",
      "certifications",
      "soc2",
      "iso 27001"
    ],
    "description": "Monument compliance and certification overview (SOC 1/2 Type II, ISO/IEC 27001).",
    "defaultRoute": "/home-monument",
    "usedOn": [
      "/home-monument-dark",
      "/home-monument"
    ]
  },
  {
    "number": 38,
    "slug": "quote-at-size",
    "name": "Large Customer Quote",
    "componentName": "QuoteAtSize",
    "filePath": "src/components/sections/QuoteAtSize.astro",
    "category": "Customers & Social Proof",
    "aliases": [
      "quote",
      "testimonial",
      "pull quote"
    ],
    "description": "Full-width editorial quotation block with executive attribution and company role.",
    "defaultRoute": "/industry/automotive",
    "usedOn": [
      "/industry/automotive",
      "/industry/consumer-goods",
      "/industry/high-tech",
      "/industry/industrial-manufacturing",
      "/industry/life-sciences",
      "/industry/retail"
    ]
  },
  {
    "number": 39,
    "slug": "mark-wall",
    "name": "Customer Logo Mark Wall",
    "componentName": "MarkWall",
    "filePath": "src/components/sections/MarkWall.astro",
    "category": "Customers & Social Proof",
    "aliases": [
      "logos",
      "logo wall",
      "customer logos"
    ],
    "description": "Architectural grid of enterprise customer wordmarks and brand marks.",
    "defaultRoute": "/customers",
    "usedOn": [
      "/customers"
    ]
  },
  {
    "number": 40,
    "slug": "story-feature",
    "name": "Featured Customer Story",
    "componentName": "StoryFeature",
    "filePath": "src/components/sections/StoryFeature.astro",
    "category": "Customers & Social Proof",
    "aliases": [
      "featured story",
      "case study highlight"
    ],
    "description": "Highlighted customer story banner with headline metric and direct link.",
    "defaultRoute": "/customers",
    "usedOn": [
      "/customers",
      "/industries"
    ]
  },
  {
    "number": 41,
    "slug": "photo-band",
    "name": "Full-Width Photo Band",
    "componentName": "PhotoBand",
    "filePath": "src/components/sections/PhotoBand.astro",
    "category": "Content & Media",
    "aliases": [
      "photo",
      "image band",
      "banner photo"
    ],
    "description": "Full-width architectural photography band with caption metadata.",
    "defaultRoute": "/careers",
    "usedOn": [
      "/careers",
      "/company",
      "/customer-story/brightfold-foods",
      "/customer-story/kaiden-electronics",
      "/customer-story/marlow-reid",
      "/customer-story/norrvik-automotive",
      "/customer-story/tornvale-industrial",
      "/customer-story/veranth-pharma",
      "/events",
      "/industry/automotive",
      "/industry/consumer-goods",
      "/industry/high-tech",
      "/industry/industrial-manufacturing",
      "/industry/life-sciences",
      "/industry/retail"
    ]
  },
  {
    "number": 42,
    "slug": "photo-belt",
    "name": "Photo Belt",
    "componentName": "PhotoBelt",
    "filePath": "src/components/sections/PhotoBelt.astro",
    "category": "Content & Media",
    "aliases": [
      "photo strip",
      "gallery belt"
    ],
    "description": "Multi-frame horizontal photo belt showcasing industrial operations.",
    "defaultRoute": "/home-monument",
    "usedOn": [
      "/home-monument-dark",
      "/home-monument"
    ]
  },
  {
    "number": 43,
    "slug": "photo-beside",
    "name": "Photo Beside Content",
    "componentName": "PhotoBeside",
    "filePath": "src/components/sections/PhotoBeside.astro",
    "category": "Content & Media",
    "aliases": [
      "split photo",
      "image text split",
      "two column photo"
    ],
    "description": "Two-column split pairing photography with structured text rows or capability details.",
    "defaultRoute": "/product/visibility",
    "usedOn": [
      "/editions",
      "/home-cobalt-dark",
      "/home-cobalt",
      "/integrations",
      "/partners",
      "/product/footprint",
      "/product/planning",
      "/product/risk",
      "/product/source",
      "/product/transport",
      "/product/visibility"
    ]
  },
  {
    "number": 44,
    "slug": "photo-statement",
    "name": "Photo Statement",
    "componentName": "PhotoStatement",
    "filePath": "src/components/sections/PhotoStatement.astro",
    "category": "Content & Media",
    "aliases": [
      "photo quote",
      "overlay statement"
    ],
    "description": "Full-width photo panel overlaid with a large editorial statement and link.",
    "defaultRoute": "/product/visibility",
    "usedOn": [
      "/intelligence",
      "/product/footprint",
      "/product/planning",
      "/product/risk",
      "/product/source",
      "/product/transport",
      "/product/visibility",
      "/trust"
    ]
  },
  {
    "number": 45,
    "slug": "photo-yard",
    "name": "Photo Yard",
    "componentName": "PhotoYard",
    "filePath": "src/components/sections/PhotoYard.astro",
    "category": "Content & Media",
    "aliases": [
      "photo grid",
      "mosaic photos"
    ],
    "description": "Architectural mosaic of operational photography tiles.",
    "defaultRoute": "/industries",
    "usedOn": [
      "/industries"
    ]
  },
  {
    "number": 46,
    "slug": "statement-band",
    "name": "Large Editorial Statement",
    "componentName": "StatementBand",
    "filePath": "src/components/sections/StatementBand.astro",
    "category": "Content & Media",
    "aliases": [
      "statement",
      "mission statement",
      "big text"
    ],
    "description": "Monument-scale editorial statement band with high-contrast typography.",
    "defaultRoute": "/home-monument",
    "usedOn": [
      "/home-monument-dark",
      "/home-monument"
    ]
  },
  {
    "number": 47,
    "slug": "text-beside-object",
    "name": "Text Beside Visual Object",
    "componentName": "TextBesideObject",
    "filePath": "src/components/sections/TextBesideObject.astro",
    "category": "Content & Media",
    "aliases": [
      "text visual",
      "diagram split"
    ],
    "description": "Split block placing explanatory copy beside a geometric or schematic visual object.",
    "defaultRoute": "/intelligence",
    "usedOn": [
      "/integrations",
      "/intelligence",
      "/platform",
      "/resources"
    ]
  },
  {
    "number": 48,
    "slug": "article-body",
    "name": "Long-Form Article / Legal Body",
    "componentName": "ArticleBody",
    "filePath": "src/components/sections/ArticleBody.astro",
    "category": "Content & Media",
    "aliases": [
      "article",
      "rich text",
      "legal body",
      "press release body"
    ],
    "description": "Structured long-form editorial or legal document layout with optional table-of-contents sidebar.",
    "defaultRoute": "/press-release/intelligence-across-six-products",
    "usedOn": [
      "/changelog",
      "/customer-story/brightfold-foods",
      "/customer-story/kaiden-electronics",
      "/customer-story/marlow-reid",
      "/customer-story/norrvik-automotive",
      "/customer-story/tornvale-industrial",
      "/customer-story/veranth-pharma",
      "/instructions",
      "/legal-page/accessibility",
      "/legal-page/cookies",
      "/legal-page/modern-slavery",
      "/legal-page/privacy",
      "/legal-page/terms",
      "/licenses",
      "/press-release/full-year-2025-results",
      "/press-release/halden-world-2027-announced",
      "/press-release/intelligence-across-six-products",
      "/press-release/intelligence-launch-2025",
      "/press-release/q3-2026-results",
      "/press-release/state-of-supply-2026",
      "/press-release/uae-data-region",
      "/resource/agents-with-limits",
      "/resource/cold-chains-with-a-history",
      "/resource/less-stock-full-shelves",
      "/resource/mapping-past-tier-one",
      "/resource/scope-3-freight-to-glec",
      "/resource/state-of-supply-2026",
      "/resource/tender-season",
      "/role/customer-success-manager-life-sciences",
      "/role/enterprise-account-executive-automotive",
      "/role/graduate-supply-chain-analyst",
      "/role/product-designer-planning",
      "/role/senior-backend-engineer-network",
      "/role/solutions-consultant-latin-america",
      "/role/staff-ml-engineer-intelligence"
    ]
  },
  {
    "number": 49,
    "slug": "letter-section",
    "name": "Shareholder Letter",
    "componentName": "LetterSection",
    "filePath": "src/components/sections/LetterSection.astro",
    "category": "Content & Media",
    "aliases": [
      "letter",
      "executive letter"
    ],
    "description": "Editorial letter block used for quarterly investor and shareholder communications.",
    "defaultRoute": "/company",
    "usedOn": [
      "/company"
    ]
  },
  {
    "number": 50,
    "slug": "latest-tiles",
    "name": "Latest Research & News Tiles",
    "componentName": "LatestTiles",
    "filePath": "src/components/sections/LatestTiles.astro",
    "category": "Pricing & Resources",
    "aliases": [
      "news",
      "blog tiles",
      "research cards",
      "latest"
    ],
    "description": "4-column row featuring the flagship annual report in Cobalt beside three latest news and event cards.",
    "defaultRoute": "/",
    "usedOn": [
      "/home-dark",
      "/"
    ]
  },
  {
    "number": 51,
    "slug": "link-tiles",
    "name": "Link Tiles Grid",
    "componentName": "LinkTiles",
    "filePath": "src/components/sections/LinkTiles.astro",
    "category": "Pricing & Resources",
    "aliases": [
      "cards",
      "navigation tiles",
      "quick links"
    ],
    "description": "Clean architectural grid of clickable navigation tiles with titles, summaries, and arrows.",
    "defaultRoute": "/company",
    "usedOn": [
      "/company",
      "/customer-story/brightfold-foods",
      "/customer-story/kaiden-electronics",
      "/customer-story/marlow-reid",
      "/customer-story/norrvik-automotive",
      "/customer-story/tornvale-industrial",
      "/customer-story/veranth-pharma",
      "/events",
      "/home-cobalt-dark",
      "/home-cobalt",
      "/industry/automotive",
      "/industry/consumer-goods",
      "/industry/high-tech",
      "/industry/industrial-manufacturing",
      "/industry/life-sciences",
      "/industry/retail",
      "/investors",
      "/newsroom",
      "/press-release/full-year-2025-results",
      "/press-release/halden-world-2027-announced",
      "/press-release/intelligence-across-six-products",
      "/press-release/intelligence-launch-2025",
      "/press-release/q3-2026-results",
      "/press-release/state-of-supply-2026",
      "/press-release/uae-data-region",
      "/resource/agents-with-limits",
      "/resource/cold-chains-with-a-history",
      "/resource/less-stock-full-shelves",
      "/resource/mapping-past-tier-one",
      "/resource/scope-3-freight-to-glec",
      "/resource/state-of-supply-2026",
      "/resource/tender-season"
    ]
  },
  {
    "number": 52,
    "slug": "data-table",
    "name": "Structured Data Table",
    "componentName": "DataTable",
    "filePath": "src/components/sections/DataTable.astro",
    "category": "Pricing & Resources",
    "aliases": [
      "table",
      "specs table",
      "comparison table",
      "data grid"
    ],
    "description": "Hairline-bordered architectural table for specifications, SLA figures, and industry metrics.",
    "defaultRoute": "/industry/automotive",
    "usedOn": [
      "/contact",
      "/editions",
      "/events",
      "/industry/automotive",
      "/industry/consumer-goods",
      "/industry/high-tech",
      "/industry/industrial-manufacturing",
      "/industry/life-sciences",
      "/industry/retail",
      "/newsroom",
      "/trust"
    ]
  },
  {
    "number": 53,
    "slug": "filter-index",
    "name": "Filterable Directory Index",
    "componentName": "FilterIndex",
    "filePath": "src/components/sections/FilterIndex.astro",
    "category": "Pricing & Resources",
    "aliases": [
      "directory",
      "filter list",
      "partners",
      "job board",
      "resources library"
    ],
    "description": "Multi-facet filterable index with sidebar facet chips, live count, and matching item rows.",
    "defaultRoute": "/partners",
    "usedOn": [
      "/careers",
      "/customers",
      "/newsroom",
      "/partners",
      "/resources"
    ]
  },
  {
    "number": 54,
    "slug": "faq-list",
    "name": "FAQ Accordion List",
    "componentName": "FaqList",
    "filePath": "src/components/sections/FaqList.astro",
    "category": "Pricing & Resources",
    "aliases": [
      "faq",
      "questions",
      "accordion"
    ],
    "description": "Expandable question-and-answer accordion rows with smooth open/close interactions.",
    "defaultRoute": "/editions",
    "usedOn": [
      "/editions",
      "/intelligence"
    ]
  },
  {
    "number": 55,
    "slug": "pricing-editions",
    "name": "Pricing / Edition Columns",
    "componentName": "EditionColumns",
    "filePath": "src/components/sections/EditionColumns.astro",
    "category": "Pricing & Resources",
    "aliases": [
      "pricing",
      "editions",
      "plans",
      "tiers"
    ],
    "description": "3-column pricing & edition comparison (Essentials, Enterprise, Global) with Cobalt highlight column.",
    "defaultRoute": "/editions",
    "usedOn": [
      "/editions"
    ]
  },
  {
    "number": 56,
    "slug": "edition-features",
    "name": "Edition Comparison Matrix",
    "componentName": "EditionFeatures",
    "filePath": "src/components/sections/EditionFeatures.astro",
    "category": "Pricing & Resources",
    "aliases": [
      "feature matrix",
      "pricing matrix",
      "plan comparison"
    ],
    "description": "Detailed 14-row capability matrix comparing included features across Essentials, Enterprise, and Global.",
    "defaultRoute": "/editions",
    "usedOn": [
      "/editions"
    ]
  },
  {
    "number": 57,
    "slug": "people-grid",
    "name": "Leadership / People Grid",
    "componentName": "PeopleGrid",
    "filePath": "src/components/sections/PeopleGrid.astro",
    "category": "Pricing & Resources",
    "aliases": [
      "team",
      "leadership",
      "board",
      "speakers"
    ],
    "description": "Architectural grid of executive, board, or speaker cards with roles and locations.",
    "defaultRoute": "/leadership",
    "usedOn": [
      "/company",
      "/events",
      "/leadership"
    ]
  },
  {
    "number": 58,
    "slug": "documents-list",
    "name": "Documents & Reports List",
    "componentName": "DocumentsList",
    "filePath": "src/components/sections/DocumentsList.astro",
    "category": "Pricing & Resources",
    "aliases": [
      "downloads",
      "reports",
      "pdf list",
      "filings"
    ],
    "description": "Structured list of downloadable reports, investor filings, and governance documents.",
    "defaultRoute": "/investors",
    "usedOn": [
      "/investors",
      "/newsroom",
      "/trust"
    ]
  },
  {
    "number": 59,
    "slug": "date-columns",
    "name": "Events & Calendar Columns",
    "componentName": "DateColumns",
    "filePath": "src/components/sections/DateColumns.astro",
    "category": "Pricing & Resources",
    "aliases": [
      "events",
      "calendar",
      "roadshow",
      "schedule"
    ],
    "description": "Multi-column chronological schedule for regional roadshows, conferences, or financial dates.",
    "defaultRoute": "/events",
    "usedOn": [
      "/events",
      "/investors"
    ]
  },
  {
    "number": 60,
    "slug": "not-found-search",
    "name": "404 Search & Quick Actions",
    "componentName": "NotFoundSearch",
    "filePath": "src/components/sections/NotFoundSearch.astro",
    "category": "Pricing & Resources",
    "aliases": [
      "404",
      "search actions",
      "not found"
    ],
    "description": "Recovery search and quick-link grid displayed on the 404 page.",
    "defaultRoute": "/404",
    "usedOn": [
      "/404"
    ]
  },
  {
    "number": 61,
    "slug": "style-section",
    "name": "Design System Style Section",
    "componentName": "StyleSection",
    "filePath": "src/components/sections/StyleSection.astro",
    "category": "Design System",
    "aliases": [
      "style guide",
      "tokens",
      "typography",
      "buttons"
    ],
    "description": "Design system documentation block displaying typography scale, button states, or color tokens.",
    "defaultRoute": "/style-guide",
    "usedOn": [
      "/style-guide"
    ]
  }
];

export const COMPONENT_CATEGORIES: string[] = [
  'All',
  ...Array.from(new Set(LEGO_COMPONENTS.map((c) => c.category))),
];
