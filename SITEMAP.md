# Helden Astro Sitemap & Lego Component Guide

This project has been refactored into **61 reusable Astro Lego components** across **72 pages**.

- **Component Studio Side-Site**: `/components` (visual preview of every component with its name, aliases, and interactive Page Prompt Builder)
- **Visual Sitemap**: `/sitemap`

---

## How to Compose a New Page (Prompt Template)

When asking to create a new page from existing components, simply specify the route and numbered components by name or alias:

> *"Create a `/enterprise-demo` page, which includes: 1. Hero Cobalt, 2. Proof Yard, 3. Products 6-Tab Showcase, 4. Contact Sales Form, 5. Closing CTA Band."*

Every section component in `src/components/sections/*.astro` renders immediately with zero required props (using its default canonical markup) or accepts custom `html`/content props.

---

## Master Lego Component Catalog (61 Components)

| # | Component Name | Aliases / Shorthand | Astro Tag | Category | File Path |
|---|---|---|---|---|---|
| 01 | **Hero — World Map & Shipping Lanes** | `hero, hero map, shipping lanes hero, home hero` | `<HeroLanes />` | Heroes | `src/components/sections/HeroLanes.astro` |
| 02 | **Hero — Full-Bleed Monument** | `monument hero, photo hero, full-bleed hero` | `<HeroMonument />` | Heroes | `src/components/sections/HeroMonument.astro` |
| 03 | **Hero — Cobalt Band & KPIs** | `cobalt hero, kpi hero, blue hero` | `<HeroCobalt />` | Heroes | `src/components/sections/HeroCobalt.astro` |
| 04 | **Page Hero** | `subpage hero, editorial hero, header band` | `<PageHero />` | Heroes | `src/components/sections/PageHero.astro` |
| 05 | **Page Hero — Clipped Photo & Metric** | `product hero, clipped hero, hero with metric` | `<PageHeroClipped />` | Heroes | `src/components/sections/PageHeroClipped.astro` |
| 06 | **Contact Sales Form** | `contact sales, lead form, sales form, contact form, request demo` | `<ContactSalesForm />` | Forms & CTAs | `src/components/sections/ContactSalesForm.astro` |
| 07 | **Closing CTA Band** | `cta, closing cta, cobalt cta, bottom cta, talk to sales` | `<ClosingCtaBand />` | Forms & CTAs | `src/components/sections/ClosingCtaBand.astro` |
| 08 | **Closing Photo Blocks** | `photo cta, split closing cta, monument cta` | `<ClosingBlocks />` | Forms & CTAs | `src/components/sections/ClosingBlocks.astro` |
| 09 | **Proof Yard & Customer Logo Strip** | `proof yard, metrics mosaic, stats grid, logo strip, social proof` | `<ProofYard />` | Proof & Metrics | `src/components/sections/ProofYard.astro` |
| 10 | **Results Yard** | `results grid, kpi yard` | `<ResultsYard />` | Proof & Metrics | `src/components/sections/ResultsYard.astro` |
| 11 | **Key Figures Row** | `figures, stats row, kpi row, metrics strip` | `<FigureRow />` | Proof & Metrics | `src/components/sections/FigureRow.astro` |
| 12 | **Fact Yard** | `company facts, fact grid` | `<FactYard />` | Proof & Metrics | `src/components/sections/FactYard.astro` |
| 13 | **Dark Network Metrics Band** | `dark stats, network metrics, ink band` | `<NetworkInk />` | Proof & Metrics | `src/components/sections/NetworkInk.astro` |
| 14 | **90-Day Uptime Status Bars** | `uptime, system status, availability bars` | `<UptimeBlock />` | Proof & Metrics | `src/components/sections/UptimeBlock.astro` |
| 15 | **Platform Architecture Diagram** | `platform diagram, architecture, six products diagram` | `<PlatformBand />` | Platform & Products | `src/components/sections/PlatformBand.astro` |
| 16 | **Platform Monument Slabs** | `platform slabs, monument platform` | `<PlatformMonument />` | Platform & Products | `src/components/sections/PlatformMonument.astro` |
| 17 | **Products 6-Tab Showcase** | `products tabs, 6-tab showcase, product switcher` | `<ProductsShowcase />` | Platform & Products | `src/components/sections/ProductsShowcase.astro` |
| 18 | **Product Index List** | `product list, product directory` | `<ProductIndex />` | Platform & Products | `src/components/sections/ProductIndex.astro` |
| 19 | **Connected Products Strip** | `related products, connected strip, product links` | `<ConnectedProducts />` | Platform & Products | `src/components/sections/ConnectedProducts.astro` |
| 20 | **Capabilities Grid** | `features, capabilities, 3-column features, feature grid` | `<CapabilitiesGrid />` | Platform & Products | `src/components/sections/CapabilitiesGrid.astro` |
| 21 | **Product Screen Band** | `product UI, screen preview, control tower` | `<ScreenBand />` | Platform & Products | `src/components/sections/ScreenBand.astro` |
| 22 | **Interactive Scenario Tabs** | `scenario tabs, interactive tabs, agent scenarios` | `<ObjectTabs />` | Platform & Products | `src/components/sections/ObjectTabs.astro` |
| 23 | **Intelligence Split** | `ai split, watches proposes acts, intelligence` | `<IntelligenceSplit />` | Intelligence & Timelines | `src/components/sections/IntelligenceSplit.astro` |
| 24 | **Outcomes & Intelligence** | `monument intelligence, ai outcomes` | `<OutcomesIntelligence />` | Intelligence & Timelines | `src/components/sections/OutcomesIntelligence.astro` |
| 25 | **Story Days — Typhoon Timeline** | `timeline, typhoon timeline, 9 days story, dark timeline` | `<StoryDaysTimeline />` | Intelligence & Timelines | `src/components/sections/StoryDaysTimeline.astro` |
| 26 | **Story Monument — Kaohsiung Timeline** | `monument timeline, kaohsiung timeline` | `<StoryMonument />` | Intelligence & Timelines | `src/components/sections/StoryMonument.astro` |
| 27 | **Phase / Step Timeline** | `steps, timeline steps, rollout phases, process` | `<PhaseLine />` | Intelligence & Timelines | `src/components/sections/PhaseLine.astro` |
| 28 | **Company Milestone Years Track** | `history, milestones, years timeline` | `<YearsTrack />` | Intelligence & Timelines | `src/components/sections/YearsTrack.astro` |
| 29 | **World Grid & Data Residency** | `world map, data residency, global offices, regions` | `<WorldGrid />` | Industries & Global | `src/components/sections/WorldGrid.astro` |
| 30 | **World Monument Map** | `monument map, global footprint` | `<WorldMonument />` | Industries & Global | `src/components/sections/WorldMonument.astro` |
| 31 | **Map Beside Details** | `office map, residency map` | `<MapBeside />` | Industries & Global | `src/components/sections/MapBeside.astro` |
| 32 | **Industry Tiles 3×2 Grid** | `industries, industry grid, 6 industries` | `<IndustryTiles />` | Industries & Global | `src/components/sections/IndustryTiles.astro` |
| 33 | **Industry Strips** | `industry list, vertical strips` | `<IndustryStrips />` | Industries & Global | `src/components/sections/IndustryStrips.astro` |
| 34 | **Customers Quote & Metrics Grid** | `customers, testimonials, case studies, customer quote` | `<CustomersGrid />` | Customers & Social Proof | `src/components/sections/CustomersGrid.astro` |
| 35 | **Customer Monument** | `monument quote, customer spotlight` | `<CustomerMonument />` | Customers & Social Proof | `src/components/sections/CustomerMonument.astro` |
| 36 | **Trust Photo Carousel** | `carousel, slider, customer slider, trust slider` | `<TrustCarousel />` | Customers & Social Proof | `src/components/sections/TrustCarousel.astro` |
| 37 | **Trust & Compliance Monument** | `compliance, certifications, soc2, iso 27001` | `<TrustMonument />` | Customers & Social Proof | `src/components/sections/TrustMonument.astro` |
| 38 | **Large Customer Quote** | `quote, testimonial, pull quote` | `<QuoteAtSize />` | Customers & Social Proof | `src/components/sections/QuoteAtSize.astro` |
| 39 | **Customer Logo Mark Wall** | `logos, logo wall, customer logos` | `<MarkWall />` | Customers & Social Proof | `src/components/sections/MarkWall.astro` |
| 40 | **Featured Customer Story** | `featured story, case study highlight` | `<StoryFeature />` | Customers & Social Proof | `src/components/sections/StoryFeature.astro` |
| 41 | **Full-Width Photo Band** | `photo, image band, banner photo` | `<PhotoBand />` | Content & Media | `src/components/sections/PhotoBand.astro` |
| 42 | **Photo Belt** | `photo strip, gallery belt` | `<PhotoBelt />` | Content & Media | `src/components/sections/PhotoBelt.astro` |
| 43 | **Photo Beside Content** | `split photo, image text split, two column photo` | `<PhotoBeside />` | Content & Media | `src/components/sections/PhotoBeside.astro` |
| 44 | **Photo Statement** | `photo quote, overlay statement` | `<PhotoStatement />` | Content & Media | `src/components/sections/PhotoStatement.astro` |
| 45 | **Photo Yard** | `photo grid, mosaic photos` | `<PhotoYard />` | Content & Media | `src/components/sections/PhotoYard.astro` |
| 46 | **Large Editorial Statement** | `statement, mission statement, big text` | `<StatementBand />` | Content & Media | `src/components/sections/StatementBand.astro` |
| 47 | **Text Beside Visual Object** | `text visual, diagram split` | `<TextBesideObject />` | Content & Media | `src/components/sections/TextBesideObject.astro` |
| 48 | **Long-Form Article / Legal Body** | `article, rich text, legal body, press release body` | `<ArticleBody />` | Content & Media | `src/components/sections/ArticleBody.astro` |
| 49 | **Shareholder Letter** | `letter, executive letter` | `<LetterSection />` | Content & Media | `src/components/sections/LetterSection.astro` |
| 50 | **Latest Research & News Tiles** | `news, blog tiles, research cards, latest` | `<LatestTiles />` | Pricing & Resources | `src/components/sections/LatestTiles.astro` |
| 51 | **Link Tiles Grid** | `cards, navigation tiles, quick links` | `<LinkTiles />` | Pricing & Resources | `src/components/sections/LinkTiles.astro` |
| 52 | **Structured Data Table** | `table, specs table, comparison table, data grid` | `<DataTable />` | Pricing & Resources | `src/components/sections/DataTable.astro` |
| 53 | **Filterable Directory Index** | `directory, filter list, partners, job board, resources library` | `<FilterIndex />` | Pricing & Resources | `src/components/sections/FilterIndex.astro` |
| 54 | **FAQ Accordion List** | `faq, questions, accordion` | `<FaqList />` | Pricing & Resources | `src/components/sections/FaqList.astro` |
| 55 | **Pricing / Edition Columns** | `pricing, editions, plans, tiers` | `<EditionColumns />` | Pricing & Resources | `src/components/sections/EditionColumns.astro` |
| 56 | **Edition Comparison Matrix** | `feature matrix, pricing matrix, plan comparison` | `<EditionFeatures />` | Pricing & Resources | `src/components/sections/EditionFeatures.astro` |
| 57 | **Leadership / People Grid** | `team, leadership, board, speakers` | `<PeopleGrid />` | Pricing & Resources | `src/components/sections/PeopleGrid.astro` |
| 58 | **Documents & Reports List** | `downloads, reports, pdf list, filings` | `<DocumentsList />` | Pricing & Resources | `src/components/sections/DocumentsList.astro` |
| 59 | **Events & Calendar Columns** | `events, calendar, roadshow, schedule` | `<DateColumns />` | Pricing & Resources | `src/components/sections/DateColumns.astro` |
| 60 | **404 Search & Quick Actions** | `404, search actions, not found` | `<NotFoundSearch />` | Pricing & Resources | `src/components/sections/NotFoundSearch.astro` |
| 61 | **Design System Style Section** | `style guide, tokens, typography, buttons` | `<StyleSection />` | Design System | `src/components/sections/StyleSection.astro` |

---

## Complete Site Route Map (72 Pages)

### Template Docs & System
- **`/404`** (light) — *Page not found · Helden supply chain platform*
  - Stack: 1. Page Hero (`PageHero`) → 2. 404 Search & Quick Actions (`NotFoundSearch`) → 3. Capabilities Grid (`CapabilitiesGrid`)
- **`/changelog`** (light) — *Changelog: every version of the template · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`)
- **`/instructions`** (light) — *Instructions: editing the template · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`)
- **`/licenses`** (light) — *Licenses: photographs, type and code · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`)
- **`/role/customer-success-manager-life-sciences`** (light) — *Customer Success Manager, Life sciences · Helden careers*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`) → 3. Phase / Step Timeline (`PhaseLine`) → 4. Contact Sales Form (`ContactSalesForm`)
- **`/role/enterprise-account-executive-automotive`** (light) — *Enterprise Account Executive, Automotive · Helden careers*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`) → 3. Phase / Step Timeline (`PhaseLine`) → 4. Contact Sales Form (`ContactSalesForm`)
- **`/role/graduate-supply-chain-analyst`** (light) — *Graduate Supply Chain Analyst · Helden careers*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`) → 3. Phase / Step Timeline (`PhaseLine`) → 4. Contact Sales Form (`ContactSalesForm`)
- **`/role/product-designer-planning`** (light) — *Product Designer, Planning · Helden careers*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`) → 3. Phase / Step Timeline (`PhaseLine`) → 4. Contact Sales Form (`ContactSalesForm`)
- **`/role/senior-backend-engineer-network`** (light) — *Senior Backend Engineer, Network · Helden careers*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`) → 3. Phase / Step Timeline (`PhaseLine`) → 4. Contact Sales Form (`ContactSalesForm`)
- **`/role/solutions-consultant-latin-america`** (light) — *Solutions Consultant · Helden careers*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`) → 3. Phase / Step Timeline (`PhaseLine`) → 4. Contact Sales Form (`ContactSalesForm`)
- **`/role/staff-ml-engineer-intelligence`** (light) — *Staff Machine Learning Engineer, Intelligence · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`) → 3. Phase / Step Timeline (`PhaseLine`) → 4. Contact Sales Form (`ContactSalesForm`)
- **`/style-guide`** (light) — *Style Guide: tags, buttons and colours · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Design System Style Section (`StyleSection`) → 3. Design System Style Section (`StyleSection`) → 4. Design System Style Section (`StyleSection`) → 5. Design System Style Section (`StyleSection`)

### Company & Utility
- **`/careers`** (light) — *Careers at Helden: work on the world's supply chains*
  - Stack: 1. Page Hero — Clipped Photo & Metric (`PageHeroClipped`) → 2. Full-Width Photo Band (`PhotoBand`) → 3. Capabilities Grid (`CapabilitiesGrid`) → 4. Capabilities Grid (`CapabilitiesGrid`) → 5. Map Beside Details (`MapBeside`) → 6. Interactive Scenario Tabs (`ObjectTabs`) → 7. Filterable Directory Index (`FilterIndex`) → 8. Phase / Step Timeline (`PhaseLine`) → 9. Closing CTA Band (`ClosingCtaBand`)
- **`/company`** (light) — *About Helden: 9,800 people in 34 offices*
  - Stack: 1. Page Hero — Clipped Photo & Metric (`PageHeroClipped`) → 2. Full-Width Photo Band (`PhotoBand`) → 3. Key Figures Row (`FigureRow`) → 4. Company Milestone Years Track (`YearsTrack`) → 5. Shareholder Letter (`LetterSection`) → 6. Map Beside Details (`MapBeside`) → 7. Leadership / People Grid (`PeopleGrid`) → 8. Link Tiles Grid (`LinkTiles`) → 9. Closing CTA Band (`ClosingCtaBand`)
- **`/contact`** (light) — *Contact Helden: sales, support, press, offices*
  - Stack: 1. Page Hero (`PageHero`) → 2. Contact Sales Form (`ContactSalesForm`) → 3. Capabilities Grid (`CapabilitiesGrid`) → 4. Structured Data Table (`DataTable`) → 5. Structured Data Table (`DataTable`)
- **`/investors`** (light) — *Investor relations: results and governance · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Key Figures Row (`FigureRow`) → 3. Link Tiles Grid (`LinkTiles`) → 4. Fact Yard (`FactYard`) → 5. Events & Calendar Columns (`DateColumns`) → 6. Documents & Reports List (`DocumentsList`) → 7. Closing CTA Band (`ClosingCtaBand`)
- **`/leadership`** (light) — *Leadership: executive team and board · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Leadership / People Grid (`PeopleGrid`) → 3. Leadership / People Grid (`PeopleGrid`) → 4. Closing CTA Band (`ClosingCtaBand`)
- **`/sign-in`** (light) — *Sign in to Helden: work email, then single sign-on*
  - Stack: 1. Contact Sales Form (`ContactSalesForm`)

### Customers
- **`/customer-story/brightfold-foods`** (light) — *Brightfold Foods: a Helden customer story*
  - Stack: 1. Page Hero — Clipped Photo & Metric (`PageHeroClipped`) → 2. Full-Width Photo Band (`PhotoBand`) → 3. Key Figures Row (`FigureRow`) → 4. Long-Form Article / Legal Body (`ArticleBody`) → 5. Link Tiles Grid (`LinkTiles`) → 6. Closing CTA Band (`ClosingCtaBand`)
- **`/customer-story/kaiden-electronics`** (light) — *Kaiden Electronics: a Helden customer story*
  - Stack: 1. Page Hero — Clipped Photo & Metric (`PageHeroClipped`) → 2. Full-Width Photo Band (`PhotoBand`) → 3. Key Figures Row (`FigureRow`) → 4. Long-Form Article / Legal Body (`ArticleBody`) → 5. Link Tiles Grid (`LinkTiles`) → 6. Closing CTA Band (`ClosingCtaBand`)
- **`/customer-story/marlow-reid`** (light) — *Marlow & Reid: a Helden customer story*
  - Stack: 1. Page Hero — Clipped Photo & Metric (`PageHeroClipped`) → 2. Full-Width Photo Band (`PhotoBand`) → 3. Key Figures Row (`FigureRow`) → 4. Long-Form Article / Legal Body (`ArticleBody`) → 5. Link Tiles Grid (`LinkTiles`) → 6. Closing CTA Band (`ClosingCtaBand`)
- **`/customer-story/norrvik-automotive`** (light) — *Norrvik Automotive: a Helden customer story*
  - Stack: 1. Page Hero — Clipped Photo & Metric (`PageHeroClipped`) → 2. Full-Width Photo Band (`PhotoBand`) → 3. Key Figures Row (`FigureRow`) → 4. Long-Form Article / Legal Body (`ArticleBody`) → 5. Link Tiles Grid (`LinkTiles`) → 6. Closing CTA Band (`ClosingCtaBand`)
- **`/customer-story/tornvale-industrial`** (light) — *Tornvale Industrial: a Helden customer story*
  - Stack: 1. Page Hero — Clipped Photo & Metric (`PageHeroClipped`) → 2. Full-Width Photo Band (`PhotoBand`) → 3. Key Figures Row (`FigureRow`) → 4. Long-Form Article / Legal Body (`ArticleBody`) → 5. Link Tiles Grid (`LinkTiles`) → 6. Closing CTA Band (`ClosingCtaBand`)
- **`/customer-story/veranth-pharma`** (light) — *Veranth Pharma: a Helden customer story*
  - Stack: 1. Page Hero — Clipped Photo & Metric (`PageHeroClipped`) → 2. Full-Width Photo Band (`PhotoBand`) → 3. Key Figures Row (`FigureRow`) → 4. Long-Form Article / Legal Body (`ArticleBody`) → 5. Link Tiles Grid (`LinkTiles`) → 6. Closing CTA Band (`ClosingCtaBand`)
- **`/customers`** (light) — *Customer stories, with the figures · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Featured Customer Story (`StoryFeature`) → 3. Filterable Directory Index (`FilterIndex`) → 4. Customer Logo Mark Wall (`MarkWall`) → 5. Capabilities Grid (`CapabilitiesGrid`) → 6. Closing CTA Band (`ClosingCtaBand`)

### Platform
- **`/editions`** (light) — *Editions, pricing and support · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Pricing / Edition Columns (`EditionColumns`) → 3. Edition Comparison Matrix (`EditionFeatures`) → 4. Capabilities Grid (`CapabilitiesGrid`) → 5. Photo Beside Content (`PhotoBeside`) → 6. Structured Data Table (`DataTable`) → 7. FAQ Accordion List (`FaqList`) → 8. Closing CTA Band (`ClosingCtaBand`)
- **`/integrations`** (light) — *Integrations: 240 connectors and open APIs · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Capabilities Grid (`CapabilitiesGrid`) → 3. Photo Beside Content (`PhotoBeside`) → 4. Text Beside Visual Object (`TextBesideObject`) → 5. Contact Sales Form (`ContactSalesForm`)
- **`/intelligence`** (light) — *Helden Intelligence: agents propose, people decide*
  - Stack: 1. Page Hero (`PageHero`) → 2. Capabilities Grid (`CapabilitiesGrid`) → 3. Text Beside Visual Object (`TextBesideObject`) → 4. Interactive Scenario Tabs (`ObjectTabs`) → 5. Photo Statement (`PhotoStatement`) → 6. Capabilities Grid (`CapabilitiesGrid`) → 7. FAQ Accordion List (`FaqList`) → 8. Closing CTA Band (`ClosingCtaBand`)
- **`/partners`** (light) — *Implementation and technology partners · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Filterable Directory Index (`FilterIndex`) → 3. Photo Beside Content (`PhotoBeside`) → 4. Capabilities Grid (`CapabilitiesGrid`) → 5. Contact Sales Form (`ContactSalesForm`)
- **`/platform`** (light) — *The platform: one record under six products · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Platform Architecture Diagram (`PlatformBand`) → 3. Map Beside Details (`MapBeside`) → 4. Products 6-Tab Showcase (`ProductsShowcase`) → 5. Text Beside Visual Object (`TextBesideObject`) → 6. Capabilities Grid (`CapabilitiesGrid`) → 7. Capabilities Grid (`CapabilitiesGrid`) → 8. Phase / Step Timeline (`PhaseLine`) → 9. Closing CTA Band (`ClosingCtaBand`)
- **`/trust`** (light) — *Trust centre: security, residency, uptime · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Capabilities Grid (`CapabilitiesGrid`) → 3. Photo Statement (`PhotoStatement`) → 4. Structured Data Table (`DataTable`) → 5. Map Beside Details (`MapBeside`) → 6. 90-Day Uptime Status Bars (`UptimeBlock`) → 7. Structured Data Table (`DataTable`) → 8. Capabilities Grid (`CapabilitiesGrid`) → 9. Documents & Reports List (`DocumentsList`) → 10. Closing CTA Band (`ClosingCtaBand`)

### Resources & Events
- **`/events`** (light) — *Helden World 2027, Rotterdam, 9–11 March · Events*
  - Stack: 1. Page Hero — Clipped Photo & Metric (`PageHeroClipped`) → 2. Full-Width Photo Band (`PhotoBand`) → 3. Structured Data Table (`DataTable`) → 4. Leadership / People Grid (`PeopleGrid`) → 5. Contact Sales Form (`ContactSalesForm`) → 6. Events & Calendar Columns (`DateColumns`) → 7. Link Tiles Grid (`LinkTiles`)
- **`/resource/agents-with-limits`** (light) — *Agents with limits · Analyst paper · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Key Figures Row (`FigureRow`) → 3. Long-Form Article / Legal Body (`ArticleBody`) → 4. Contact Sales Form (`ContactSalesForm`) → 5. Link Tiles Grid (`LinkTiles`)
- **`/resource/cold-chains-with-a-history`** (light) — *Cold chains with a history · Webinar · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Key Figures Row (`FigureRow`) → 3. Long-Form Article / Legal Body (`ArticleBody`) → 4. Contact Sales Form (`ContactSalesForm`) → 5. Link Tiles Grid (`LinkTiles`)
- **`/resource/less-stock-full-shelves`** (light) — *Less stock, full shelves · Guide · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Key Figures Row (`FigureRow`) → 3. Long-Form Article / Legal Body (`ArticleBody`) → 4. Contact Sales Form (`ContactSalesForm`) → 5. Link Tiles Grid (`LinkTiles`)
- **`/resource/mapping-past-tier-one`** (light) — *Mapping past tier one in ninety days · Guide · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Key Figures Row (`FigureRow`) → 3. Long-Form Article / Legal Body (`ArticleBody`) → 4. Contact Sales Form (`ContactSalesForm`) → 5. Link Tiles Grid (`LinkTiles`)
- **`/resource/scope-3-freight-to-glec`** (light) — *Scope 3 freight, measured to GLEC · Guide · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Key Figures Row (`FigureRow`) → 3. Long-Form Article / Legal Body (`ArticleBody`) → 4. Contact Sales Form (`ContactSalesForm`) → 5. Link Tiles Grid (`LinkTiles`)
- **`/resource/state-of-supply-2026`** (light) — *The State of Supply 2026 · Report · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Key Figures Row (`FigureRow`) → 3. Long-Form Article / Legal Body (`ArticleBody`) → 4. Contact Sales Form (`ContactSalesForm`) → 5. Link Tiles Grid (`LinkTiles`)
- **`/resource/tender-season`** (light) — *Tender season, without the spreadsheets · Webinar · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Key Figures Row (`FigureRow`) → 3. Long-Form Article / Legal Body (`ArticleBody`) → 4. Contact Sales Form (`ContactSalesForm`) → 5. Link Tiles Grid (`LinkTiles`)
- **`/resources`** (light) — *Resources: reports, guides and webinars · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Text Beside Visual Object (`TextBesideObject`) → 3. Filterable Directory Index (`FilterIndex`) → 4. Closing CTA Band (`ClosingCtaBand`)

### Home Variants
- **`/home-cobalt-dark`** (dark) — *Home Cobalt Dark · Helden supply chain platform*
  - Stack: 1. Hero — Cobalt Band & KPIs (`HeroCobalt`) → 2. Connected Products Strip (`ConnectedProducts`) → 3. Link Tiles Grid (`LinkTiles`) → 4. Products 6-Tab Showcase (`ProductsShowcase`) → 5. Results Yard (`ResultsYard`) → 6. Dark Network Metrics Band (`NetworkInk`) → 7. Photo Beside Content (`PhotoBeside`) → 8. Trust Photo Carousel (`TrustCarousel`) → 9. Closing CTA Band (`ClosingCtaBand`)
- **`/home-cobalt`** (light) — *Home Cobalt · Helden supply chain platform*
  - Stack: 1. Hero — Cobalt Band & KPIs (`HeroCobalt`) → 2. Connected Products Strip (`ConnectedProducts`) → 3. Link Tiles Grid (`LinkTiles`) → 4. Products 6-Tab Showcase (`ProductsShowcase`) → 5. Results Yard (`ResultsYard`) → 6. Dark Network Metrics Band (`NetworkInk`) → 7. Photo Beside Content (`PhotoBeside`) → 8. Trust Photo Carousel (`TrustCarousel`) → 9. Closing CTA Band (`ClosingCtaBand`)
- **`/home-dark`** (dark) — *Home Dark · Helden supply chain platform*
  - Stack: 1. Hero — World Map & Shipping Lanes (`HeroLanes`) → 2. Proof Yard & Customer Logo Strip (`ProofYard`) → 3. Platform Architecture Diagram (`PlatformBand`) → 4. Products 6-Tab Showcase (`ProductsShowcase`) → 5. Intelligence Split (`IntelligenceSplit`) → 6. Story Days — Typhoon Timeline (`StoryDaysTimeline`) → 7. World Grid & Data Residency (`WorldGrid`) → 8. Industry Tiles 3×2 Grid (`IndustryTiles`) → 9. Customers Quote & Metrics Grid (`CustomersGrid`) → 10. Trust Photo Carousel (`TrustCarousel`) → 11. Latest Research & News Tiles (`LatestTiles`) → 12. Closing CTA Band (`ClosingCtaBand`)
- **`/home-monument-dark`** (dark) — *Home Monument Dark · Helden supply chain platform*
  - Stack: 1. Hero — Full-Bleed Monument (`HeroMonument`) → 2. Photo Belt (`PhotoBelt`) → 3. Large Editorial Statement (`StatementBand`) → 4. Platform Monument Slabs (`PlatformMonument`) → 5. Product Index List (`ProductIndex`) → 6. Story Monument — Kaohsiung Timeline (`StoryMonument`) → 7. Outcomes & Intelligence (`OutcomesIntelligence`) → 8. World Monument Map (`WorldMonument`) → 9. Industry Strips (`IndustryStrips`) → 10. Customer Monument (`CustomerMonument`) → 11. Trust & Compliance Monument (`TrustMonument`) → 12. Closing Photo Blocks (`ClosingBlocks`)
- **`/home-monument`** (light) — *Home Monument · Helden supply chain platform*
  - Stack: 1. Hero — Full-Bleed Monument (`HeroMonument`) → 2. Photo Belt (`PhotoBelt`) → 3. Large Editorial Statement (`StatementBand`) → 4. Platform Monument Slabs (`PlatformMonument`) → 5. Product Index List (`ProductIndex`) → 6. Story Monument — Kaohsiung Timeline (`StoryMonument`) → 7. Outcomes & Intelligence (`OutcomesIntelligence`) → 8. World Monument Map (`WorldMonument`) → 9. Industry Strips (`IndustryStrips`) → 10. Customer Monument (`CustomerMonument`) → 11. Trust & Compliance Monument (`TrustMonument`) → 12. Closing Photo Blocks (`ClosingBlocks`)
- **`/`** (light) — *Helden - Webflow HTML website template*
  - Stack: 1. Hero — World Map & Shipping Lanes (`HeroLanes`) → 2. Proof Yard & Customer Logo Strip (`ProofYard`) → 3. Platform Architecture Diagram (`PlatformBand`) → 4. Products 6-Tab Showcase (`ProductsShowcase`) → 5. Intelligence Split (`IntelligenceSplit`) → 6. Story Days — Typhoon Timeline (`StoryDaysTimeline`) → 7. World Grid & Data Residency (`WorldGrid`) → 8. Industry Tiles 3×2 Grid (`IndustryTiles`) → 9. Customers Quote & Metrics Grid (`CustomersGrid`) → 10. Trust Photo Carousel (`TrustCarousel`) → 11. Latest Research & News Tiles (`LatestTiles`) → 12. Closing CTA Band (`ClosingCtaBand`)

### Industries
- **`/industries`** (light) — *Industries: from automotive to high tech · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Photo Yard (`PhotoYard`) → 3. Featured Customer Story (`StoryFeature`) → 4. Closing CTA Band (`ClosingCtaBand`)
- **`/industry/automotive`** (light) — *Helden for automotive supply chains*
  - Stack: 1. Page Hero — Clipped Photo & Metric (`PageHeroClipped`) → 2. Full-Width Photo Band (`PhotoBand`) → 3. Capabilities Grid (`CapabilitiesGrid`) → 4. Link Tiles Grid (`LinkTiles`) → 5. Large Customer Quote (`QuoteAtSize`) → 6. Structured Data Table (`DataTable`) → 7. Closing CTA Band (`ClosingCtaBand`)
- **`/industry/consumer-goods`** (light) — *Helden for consumer goods supply chains*
  - Stack: 1. Page Hero — Clipped Photo & Metric (`PageHeroClipped`) → 2. Full-Width Photo Band (`PhotoBand`) → 3. Capabilities Grid (`CapabilitiesGrid`) → 4. Link Tiles Grid (`LinkTiles`) → 5. Large Customer Quote (`QuoteAtSize`) → 6. Structured Data Table (`DataTable`) → 7. Closing CTA Band (`ClosingCtaBand`)
- **`/industry/high-tech`** (light) — *Helden for high tech supply chains*
  - Stack: 1. Page Hero — Clipped Photo & Metric (`PageHeroClipped`) → 2. Full-Width Photo Band (`PhotoBand`) → 3. Capabilities Grid (`CapabilitiesGrid`) → 4. Link Tiles Grid (`LinkTiles`) → 5. Large Customer Quote (`QuoteAtSize`) → 6. Structured Data Table (`DataTable`) → 7. Closing CTA Band (`ClosingCtaBand`)
- **`/industry/industrial-manufacturing`** (light) — *Helden for industrial manufacturing supply chains*
  - Stack: 1. Page Hero — Clipped Photo & Metric (`PageHeroClipped`) → 2. Full-Width Photo Band (`PhotoBand`) → 3. Capabilities Grid (`CapabilitiesGrid`) → 4. Link Tiles Grid (`LinkTiles`) → 5. Large Customer Quote (`QuoteAtSize`) → 6. Structured Data Table (`DataTable`) → 7. Closing CTA Band (`ClosingCtaBand`)
- **`/industry/life-sciences`** (light) — *Helden for life sciences supply chains*
  - Stack: 1. Page Hero — Clipped Photo & Metric (`PageHeroClipped`) → 2. Full-Width Photo Band (`PhotoBand`) → 3. Capabilities Grid (`CapabilitiesGrid`) → 4. Link Tiles Grid (`LinkTiles`) → 5. Large Customer Quote (`QuoteAtSize`) → 6. Structured Data Table (`DataTable`) → 7. Closing CTA Band (`ClosingCtaBand`)
- **`/industry/retail`** (light) — *Helden for retail supply chains*
  - Stack: 1. Page Hero — Clipped Photo & Metric (`PageHeroClipped`) → 2. Full-Width Photo Band (`PhotoBand`) → 3. Capabilities Grid (`CapabilitiesGrid`) → 4. Link Tiles Grid (`LinkTiles`) → 5. Large Customer Quote (`QuoteAtSize`) → 6. Structured Data Table (`DataTable`) → 7. Closing CTA Band (`ClosingCtaBand`)

### Legal
- **`/legal-page/accessibility`** (light) — *Accessibility statement · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`)
- **`/legal-page/cookies`** (light) — *Cookie notice · Helden supply chain platform*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`)
- **`/legal-page/modern-slavery`** (light) — *Modern slavery statement · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`)
- **`/legal-page/privacy`** (light) — *Privacy notice · Helden supply chain platform*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`)
- **`/legal-page/terms`** (light) — *Terms of use · Helden supply chain platform*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`)

### Newsroom
- **`/newsroom`** (light) — *Newsroom: press releases and media · Helden*
  - Stack: 1. Page Hero (`PageHero`) → 2. Link Tiles Grid (`LinkTiles`) → 3. Filterable Directory Index (`FilterIndex`) → 4. Structured Data Table (`DataTable`) → 5. Documents & Reports List (`DocumentsList`)
- **`/press-release/full-year-2025-results`** (light) — *Helden reports full-year 2025 results*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`) → 3. Link Tiles Grid (`LinkTiles`)
- **`/press-release/halden-world-2027-announced`** (light) — *Helden World 2027 comes home to Rotterdam*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`) → 3. Link Tiles Grid (`LinkTiles`)
- **`/press-release/intelligence-across-six-products`** (light) — *Helden Intelligence now acts across all six products*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`) → 3. Link Tiles Grid (`LinkTiles`)
- **`/press-release/intelligence-launch-2025`** (light) — *Helden launches Intelligence: agents propose, people decide*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`) → 3. Link Tiles Grid (`LinkTiles`)
- **`/press-release/q3-2026-results`** (light) — *Helden reports third-quarter 2026 results*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`) → 3. Link Tiles Grid (`LinkTiles`)
- **`/press-release/state-of-supply-2026`** (light) — *The State of Supply 2026: 71% expect a major disruption*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`) → 3. Link Tiles Grid (`LinkTiles`)
- **`/press-release/uae-data-region`** (light) — *Helden opens its data region in the UAE*
  - Stack: 1. Page Hero (`PageHero`) → 2. Long-Form Article / Legal Body (`ArticleBody`) → 3. Link Tiles Grid (`LinkTiles`)

### Products
- **`/product/footprint`** (light) — *Footprint · the Helden supply chain platform*
  - Stack: 1. Page Hero (`PageHero`) → 2. Product Screen Band (`ScreenBand`) → 3. Capabilities Grid (`CapabilitiesGrid`) → 4. Photo Beside Content (`PhotoBeside`) → 5. Phase / Step Timeline (`PhaseLine`) → 6. Connected Products Strip (`ConnectedProducts`) → 7. Photo Statement (`PhotoStatement`) → 8. Closing CTA Band (`ClosingCtaBand`)
- **`/product/planning`** (light) — *Planning · the Helden supply chain platform*
  - Stack: 1. Page Hero (`PageHero`) → 2. Product Screen Band (`ScreenBand`) → 3. Capabilities Grid (`CapabilitiesGrid`) → 4. Photo Beside Content (`PhotoBeside`) → 5. Phase / Step Timeline (`PhaseLine`) → 6. Connected Products Strip (`ConnectedProducts`) → 7. Photo Statement (`PhotoStatement`) → 8. Closing CTA Band (`ClosingCtaBand`)
- **`/product/risk`** (light) — *Risk · the Helden supply chain platform*
  - Stack: 1. Page Hero (`PageHero`) → 2. Product Screen Band (`ScreenBand`) → 3. Capabilities Grid (`CapabilitiesGrid`) → 4. Photo Beside Content (`PhotoBeside`) → 5. Phase / Step Timeline (`PhaseLine`) → 6. Connected Products Strip (`ConnectedProducts`) → 7. Photo Statement (`PhotoStatement`) → 8. Closing CTA Band (`ClosingCtaBand`)
- **`/product/source`** (light) — *Source · the Helden supply chain platform*
  - Stack: 1. Page Hero (`PageHero`) → 2. Product Screen Band (`ScreenBand`) → 3. Capabilities Grid (`CapabilitiesGrid`) → 4. Photo Beside Content (`PhotoBeside`) → 5. Phase / Step Timeline (`PhaseLine`) → 6. Connected Products Strip (`ConnectedProducts`) → 7. Photo Statement (`PhotoStatement`) → 8. Closing CTA Band (`ClosingCtaBand`)
- **`/product/transport`** (light) — *Transport · the Helden supply chain platform*
  - Stack: 1. Page Hero (`PageHero`) → 2. Product Screen Band (`ScreenBand`) → 3. Capabilities Grid (`CapabilitiesGrid`) → 4. Photo Beside Content (`PhotoBeside`) → 5. Phase / Step Timeline (`PhaseLine`) → 6. Connected Products Strip (`ConnectedProducts`) → 7. Photo Statement (`PhotoStatement`) → 8. Closing CTA Band (`ClosingCtaBand`)
- **`/product/visibility`** (light) — *Visibility · the Helden supply chain platform*
  - Stack: 1. Page Hero (`PageHero`) → 2. Product Screen Band (`ScreenBand`) → 3. Capabilities Grid (`CapabilitiesGrid`) → 4. Photo Beside Content (`PhotoBeside`) → 5. Phase / Step Timeline (`PhaseLine`) → 6. Connected Products Strip (`ConnectedProducts`) → 7. Photo Statement (`PhotoStatement`) → 8. Closing CTA Band (`ClosingCtaBand`)
