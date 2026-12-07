export type ServiceTab =
  | 'All'
  | 'Web & E-Commerce'
  | 'Software & Web Apps'
  | 'Creative & Media'
  | 'Growth & Language';

export type PortfolioCategory =
  | 'All'
  | 'Websites'
  | 'E-Commerce'
  | 'Software/CRM'
  | 'Graphic & Product Design'
  | 'Video';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceTab, 'All'>;
  subDiscipline: string;
  summary: string;
  deliverables: string[];
  turnaround: string;
  featured?: boolean;
  accent: 'indigo' | 'gold';
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<PortfolioCategory, 'All'>;
  year: string;
  metric: string;
  summary: string;
  challenge: string;
  outcome: string;
  deliverables: string[];
  stack: string[];
  relatedService: string;
  image?: string;
  visualType: 'image' | 'web-mockup';
}

export interface ProcessStage {
  step: number;
  code: string;
  title: string;
  shortDesc: string;
  detail: string;
  deliverables: string[];
  timeline: string;
}

export interface SolutionPillar {
  id: string;
  title: string;
  audience: string;
  description: string;
  includedServices: string[];
  metricLabel: string;
  metricValue: string;
}

export const CONTACT_INFO = {
  brandName: 'Style Inn',
  domain: 'styleinn.co.uk',
  phoneDisplay: '0300-4365578',
  phoneHref: 'tel:+923004365578',
  whatsappNumber: '923004365578',
  whatsappBaseUrl: 'https://wa.me/923004365578',
  email: 'info@styleinn.co.uk',
  emailHref: 'mailto:info@styleinn.co.uk',
  whatsappGreeting:
    'Assalam-o-Alaikum! Welcome to Style Inn. Please share your project details and any reference (if available) so we can prepare your custom quotation.',
} as const;

export const SERVICE_TABS: ServiceTab[] = [
  'All',
  'Web & E-Commerce',
  'Software & Web Apps',
  'Creative & Media',
  'Growth & Language',
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Websites',
  'E-Commerce',
  'Software/CRM',
  'Graphic & Product Design',
  'Video',
];

export const MARQUEE_CAPABILITIES: string[] = [
  'WordPress & Custom Themes',
  'Shopify Store Engineering',
  'Headless WooCommerce',
  'Cloudflare DNS & Speed',
  'React Web Applications',
  'Custom ERP Systems',
  'Sales & Order CRM',
  'Accounts & Billing Suites',
  'AI OCR & Automation',
  'Brand Kits & UI/UX',
  'Corporate Profiles & Print',
  'Commercial Product Studio',
  'Promo Videos & Reels',
  'Technical SEO',
  'Meta CAPI & GTM',
  'English & Urdu Translation',
];

export const SERVICES: ServiceItem[] = [
  // Web & E-Commerce (4)
  {
    id: 'wordpress-development',
    index: '01',
    title: 'WordPress Website Development',
    category: 'Web & E-Commerce',
    subDiscipline: 'Web & E-Commerce',
    summary:
      'Bespoke WordPress architecture using custom themes, Elementor Pro, and BeTheme—engineered for clean content control and sub-second page loads.',
    deliverables: ['Custom Theme & Elementor / BeTheme', 'Responsive Mobile Architecture', 'CMS Training'],
    turnaround: '2–3 weeks',
    featured: true,
    accent: 'indigo',
  },
  {
    id: 'shopify-store-design',
    index: '02',
    title: 'Shopify Store Design & Setup',
    category: 'Web & E-Commerce',
    subDiscipline: 'Web & E-Commerce',
    summary:
      'High-converting Shopify storefronts with tailored Liquid sections, streamlined checkout flows, payment gateways, and shipping rules.',
    deliverables: ['Custom Storefront UI', 'Payment & Courier Setup', 'Collection Architecture'],
    turnaround: '2–4 weeks',
    accent: 'gold',
  },
  {
    id: 'woocommerce-headless',
    index: '03',
    title: 'WooCommerce & Headless E-Commerce',
    category: 'Web & E-Commerce',
    subDiscipline: 'Web & E-Commerce',
    summary:
      'Full WooCommerce catalog management and modern headless React storefronts built for high-SKU inventories and rapid filtering.',
    deliverables: ['WooCommerce Store Management', 'Headless Storefront API', 'Inventory Sync'],
    turnaround: '3–5 weeks',
    accent: 'indigo',
  },
  {
    id: 'speed-security-cloudflare',
    index: '04',
    title: 'Website Speed, Security, Cloudflare DNS & Maintenance',
    category: 'Web & E-Commerce',
    subDiscipline: 'Web & E-Commerce',
    summary:
      'Core Web Vitals tuning, WAF hardening, Cloudflare DNS routing, automated backups, and ongoing monthly uptime stewardship.',
    deliverables: ['Core Web Vitals Tuning', 'Cloudflare DNS & SSL/WAF', 'Managed Backups'],
    turnaround: '3–7 days',
    accent: 'indigo',
  },

  // Software & Web Apps (5)
  {
    id: 'custom-web-apps',
    index: '05',
    title: 'Custom Web Applications Development',
    category: 'Software & Web Apps',
    subDiscipline: 'Software & Web Apps',
    summary:
      'Full-stack React and TypeScript web applications, operational portals, and interactive executive dashboards tailored to your workflow.',
    deliverables: ['React & Modern Dashboards', 'Role-Based Access', 'REST / API Integration'],
    turnaround: '4–8 weeks',
    featured: true,
    accent: 'indigo',
  },
  {
    id: 'custom-erp',
    index: '06',
    title: 'Custom ERP Systems',
    category: 'Software & Web Apps',
    subDiscipline: 'Software & Web Apps',
    summary:
      'Unified inventory, procurement, warehouse dispatch, and multi-branch reporting systems designed around how your team actually operates.',
    deliverables: ['Procurement & Stock Control', 'Multi-Branch Ledgers', 'Audit Trails'],
    turnaround: '6–12 weeks',
    accent: 'gold',
  },
  {
    id: 'crm-applications',
    index: '07',
    title: 'CRM Applications (Sales, Leads & Order Tracking)',
    category: 'Software & Web Apps',
    subDiscipline: 'Software & Web Apps',
    summary:
      'Purpose-built lead pipelines, WhatsApp-ready client follow-ups, quotation histories, and real-time order fulfillment tracking.',
    deliverables: ['Lead & Pipeline Views', 'Order Status Tracking', 'Sales Team Reports'],
    turnaround: '4–6 weeks',
    accent: 'indigo',
  },
  {
    id: 'accounts-billing',
    index: '08',
    title: 'Accounts & Billing Applications',
    category: 'Software & Web Apps',
    subDiscipline: 'Software & Web Apps',
    summary:
      'Automated invoicing, tax calculations, supplier payables, receivable aging, and clean financial statements with exportable PDFs.',
    deliverables: ['Invoice & Tax Engine', 'Receivable Aging Ledgers', 'PDF Statements'],
    turnaround: '4–7 weeks',
    accent: 'gold',
  },
  {
    id: 'ai-automation-ocr',
    index: '09',
    title: 'AI-Powered Automation & Smart Document / OCR Solutions',
    category: 'Software & Web Apps',
    subDiscipline: 'Software & Web Apps',
    summary:
      'Automated invoice scanning, receipt OCR extraction, and structured workflow routing that eliminates repetitive manual data entry.',
    deliverables: ['Smart Document / OCR Parsing', 'Workflow Triggers', 'ERP / Sheet Sync'],
    turnaround: '3–6 weeks',
    accent: 'indigo',
  },

  // Creative Design & Print (4) -> under "Creative & Media" tab
  {
    id: 'graphic-design',
    index: '10',
    title: 'Graphic Design (Posters, Flyers & Marketing Collaterals)',
    category: 'Creative & Media',
    subDiscipline: 'Creative Design & Print',
    summary:
      'Campaign posters, promotional flyers, exhibition standees, and branded marketing collaterals built with disciplined print typography.',
    deliverables: ['Posters & Flyers', 'Packaging & Print Assets', 'Source Files'],
    turnaround: '3–5 days',
    accent: 'gold',
  },
  {
    id: 'corporate-profiles-brochures',
    index: '11',
    title: 'Corporate Profiles, Brochures & Print-Ready PDF Design',
    category: 'Creative & Media',
    subDiscipline: 'Creative Design & Print',
    summary:
      'Executive company profiles, tri-fold brochures, product catalogues, and CMYK press-ready PDFs engineered for boardroom credibility.',
    deliverables: ['Company Profiles & Catalogues', 'CMYK Print-Ready PDFs', 'Interactive Digital PDF'],
    turnaround: '1–2 weeks',
    featured: true,
    accent: 'gold',
  },
  {
    id: 'social-media-creatives',
    index: '12',
    title: 'Social Media Post Design & Campaign Creatives',
    category: 'Creative & Media',
    subDiscipline: 'Creative Design & Print',
    summary:
      'Cohesive monthly social grids, ad carousel sets, and high-impact campaign creatives calibrated for Meta, Instagram, and LinkedIn.',
    deliverables: ['Campaign Ad Sets', 'Carousel & Story Templates', 'Brand Consistency'],
    turnaround: '3–7 days',
    accent: 'indigo',
  },
  {
    id: 'ui-ux-brand-kits',
    index: '13',
    title: 'Custom UI/UX Design, Wireframes & Interactive Brand Kits',
    category: 'Creative & Media',
    subDiscipline: 'Creative Design & Print',
    summary:
      'Clickable Figma prototypes, user flow wireframes, design token systems, and complete visual identity kits ready for engineering handoff.',
    deliverables: ['User Flows & Wireframes', 'Figma Component Library', 'Interactive Brand Kit'],
    turnaround: '2–3 weeks',
    accent: 'indigo',
  },

  // Media & Product Studio (3) -> under "Creative & Media" tab
  {
    id: 'product-image-studio',
    index: '14',
    title: 'Product Image Creation & Enhancement',
    category: 'Creative & Media',
    subDiscipline: 'Media & Product Studio',
    summary:
      'Commercial studio product visuals, color-accurate retouching, lifestyle composites, and Amazon/Shopify-ready hero galleries.',
    deliverables: ['Studio Product Visuals', 'Color Retouching & Cleanup', 'Marketplace Crops'],
    turnaround: '3–6 days',
    accent: 'gold',
  },
  {
    id: 'product-promo-videos',
    index: '15',
    title: 'Product Promo Videos & Commercials',
    category: 'Creative & Media',
    subDiscipline: 'Media & Product Studio',
    summary:
      'Launch films, 30-second product commercials, and motion-graphic reveal sequences paced for conversion across web and paid media.',
    deliverables: ['Commercial Storyboard', 'Motion Graphics & Grading', '16:9 & 9:16 Masters'],
    turnaround: '1–2 weeks',
    accent: 'gold',
  },
  {
    id: 'professional-video-editing',
    index: '16',
    title: 'Professional Video Editing (YouTube, Reels, Ads)',
    category: 'Creative & Media',
    subDiscipline: 'Media & Product Studio',
    summary:
      'Tight narrative editing, clean typography subtitles, sound design, and color grading for YouTube channels, Instagram Reels, and performance ads.',
    deliverables: ['YouTube Long-Form & Shorts', 'Reels & TikTok Cuts', 'Direct-Response Ad Edits'],
    turnaround: '2–5 days',
    accent: 'indigo',
  },

  // Growth & Language (3)
  {
    id: 'seo-services',
    index: '17',
    title: 'SEO Services (On-Page, Technical & Search Performance)',
    category: 'Growth & Language',
    subDiscipline: 'Growth & Language',
    summary:
      'Technical crawl audits, schema markup, keyword architecture, and on-page content optimization designed for durable organic revenue.',
    deliverables: ['Technical SEO Audit', 'Schema & On-Page Architecture', 'Monthly Rank Reporting'],
    turnaround: 'Ongoing / Monthly',
    featured: true,
    accent: 'indigo',
  },
  {
    id: 'meta-ads-capi-gtm',
    index: '18',
    title: 'Meta Ads, Pixel, Conversions API (CAPI) & Google Tag Manager Setup',
    category: 'Growth & Language',
    subDiscipline: 'Growth & Language',
    summary:
      'Server-side Conversions API tracking, clean GTM event pipelines, deduplicated Pixel firing, and disciplined Meta ad campaign structure.',
    deliverables: ['Meta Pixel & Server CAPI', 'GTM Event Container', 'Campaign Attribution'],
    turnaround: '3–7 days',
    accent: 'gold',
  },
  {
    id: 'translation-services',
    index: '19',
    title: 'Professional Translation Services (English, Urdu & Multilingual)',
    category: 'Growth & Language',
    subDiscipline: 'Growth & Language',
    summary:
      'Culturally accurate corporate, legal, e-commerce, and marketing translation between English, Urdu, and multilingual audiences.',
    deliverables: ['English ↔ Urdu Localization', 'Multilingual Website Copy', 'Print & Brochure Proofing'],
    turnaround: '2–5 days',
    accent: 'indigo',
  },
];

export const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    id: 'commerce-growth',
    title: 'Commerce & Conversion Stack',
    audience: 'D2C Brands & Retailers',
    description:
      'End-to-end Shopify or WooCommerce storefront paired with studio product imagery, Meta CAPI tracking, and Cloudflare speed optimization.',
    includedServices: [
      'Shopify Store Design & Setup',
      'Product Image Creation & Enhancement',
      'Meta Ads, Pixel, Conversions API (CAPI) & Google Tag Manager Setup',
    ],
    metricLabel: 'Typical Checkout Lift',
    metricValue: '+42% to +140%',
  },
  {
    id: 'business-os',
    title: 'Custom Business Operations Suite',
    audience: 'Distributors, Clinics & Enterprises',
    description:
      'Replace fragmented spreadsheets with a unified ERP, CRM, and billing web application powered by automated OCR document capture.',
    includedServices: [
      'Custom ERP Systems',
      'CRM Applications (Sales, Leads & Order Tracking)',
      'Accounts & Billing Applications',
      'AI-Powered Automation & Smart Document / OCR Solutions',
    ],
    metricLabel: 'Manual Entry Reduction',
    metricValue: '65% Faster Ops',
  },
  {
    id: 'brand-launch',
    title: 'Corporate Identity & Media Launch',
    audience: 'B2B Firms & New Ventures',
    description:
      'Boardroom-ready corporate profile, bilingual English/Urdu collateral, custom WordPress web presence, and launch commercial video.',
    includedServices: [
      'WordPress Website Development',
      'Corporate Profiles, Brochures & Print-Ready PDF Design',
      'Product Promo Videos & Commercials',
      'Professional Translation Services (English, Urdu & Multilingual)',
    ],
    metricLabel: 'Complete Turnkey Delivery',
    metricValue: '3–5 Weeks',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'aether-shopify-store',
    title: 'Aether Atelier — Luxury Shopify Storefront',
    client: 'Aether Menswear UK',
    category: 'E-Commerce',
    year: '2026',
    metric: '+148% Checkout Conversion in 90 Days',
    summary:
      'Bespoke Shopify storefront with custom lookbook drawers, instant size guides, and server-side Meta Conversions API attribution.',
    challenge:
      'Legacy storefront suffered 4.8s mobile load times and poor attribution after iOS privacy updates, stalling paid acquisition ROAS.',
    outcome:
      'Engineered a lightweight custom Liquid storefront with Cloudflare edge caching and deduplicated Meta CAPI + GTM events, lifting mobile checkout conversion by 148%.',
    deliverables: ['Custom Shopify Liquid Theme', 'Meta Pixel + CAPI + GTM', 'Product Retouching'],
    stack: ['Shopify', 'Liquid', 'Tailwind CSS', 'Meta CAPI', 'GTM'],
    relatedService: 'Shopify Store Design & Setup',
    image: '/src/assets/images/portfolio_ecommerce_luxury_1796648386410.jpg',
    visualType: 'image',
  },
  {
    id: 'meridian-erp-billing',
    title: 'Meridian Ledger — Multi-Branch ERP & Billing',
    client: 'Meridian Industrial Supplies',
    category: 'Software/CRM',
    year: '2026',
    metric: '62% Faster Invoice Reconciliation',
    summary:
      'Custom React ERP, sales CRM, and OCR-assisted accounts suite unifying 4 regional warehouses and 1,800+ active B2B trade accounts.',
    challenge:
      'Order intake, stock dispatch, and VAT billing lived across disconnected spreadsheets, creating 48-hour invoicing delays.',
    outcome:
      'Delivered a single real-time web application with live stock reservations, role-based approvals, and automated PDF invoice statements.',
    deliverables: ['Custom ERP Dashboard', 'Sales & Order CRM', 'Accounts & OCR Intake'],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'OCR Pipeline'],
    relatedService: 'Custom ERP Systems',
    image: '/src/assets/images/portfolio_erp_dashboard_1796648387621.jpg',
    visualType: 'image',
  },
  {
    id: 'aurora-brand-print',
    title: 'Aurora Development — Corporate Profile & Brand Kit',
    client: 'Aurora Property Group',
    category: 'Graphic & Product Design',
    year: '2025',
    metric: '36-Page Press & Digital Profile Kit',
    summary:
      'Embossed corporate identity, architectural print profile, foil-stamped stationery, and bilingual English/Urdu investor brochures.',
    challenge:
      'Needed a cohesive luxury print and digital presentation suite for UK and Gulf institutional real-estate pitches.',
    outcome:
      'Designed an editorial grid system delivered as CMYK press-ready PDFs alongside an interactive digital brand kit for internal teams.',
    deliverables: ['Corporate Profile Brochure', 'Stationery & Foil Print Prep', 'Brand Guidelines'],
    stack: ['InDesign', 'Illustrator', 'Figma Brand Kit', 'CMYK Print Spec'],
    relatedService: 'Corporate Profiles, Brochures & Print-Ready PDF Design',
    image: '/src/assets/images/portfolio_brand_print_1796648387496.jpg',
    visualType: 'image',
  },
  {
    id: 'volcanic-product-studio',
    title: 'Volcanic & Chronos — Commercial Product Visuals',
    client: 'Volcanic Apothecary',
    category: 'Graphic & Product Design',
    year: '2026',
    metric: '3.4x Higher Ad CTR on Launch Campaign',
    summary:
      'Studio product visual creation, lighting enhancement, and social ad creative system for a luxury fragrance and timepiece launch.',
    challenge:
      'Raw supplier packshots lacked contrast and luxury positioning for competitive Instagram and Meta shopping placements.',
    outcome:
      'Produced a cohesive dark-stone visual library across hero banners, PDP galleries, and high-converting Meta carousel creatives.',
    deliverables: ['24 Studio Product Visuals', 'Meta Carousel Ad Creatives', 'Marketplace Crops'],
    stack: ['Commercial Retouching', 'Color Grading', 'Meta Ad Formats'],
    relatedService: 'Product Image Creation & Enhancement',
    image: '/src/assets/images/portfolio_product_studio_1796648388080.jpg',
    visualType: 'image',
  },
  {
    id: 'noir-launch-commercial',
    title: 'Noir Signature — Product Launch Commercial & Reels',
    client: 'Kessler Horology',
    category: 'Video',
    year: '2026',
    metric: '1.2M+ Organic & Paid Campaign Views',
    summary:
      '30-second flagship product commercial paired with 12 vertical Reels and direct-response YouTube pre-roll edits.',
    challenge:
      'Brand needed cinema-grade motion assets optimized simultaneously for widescreen hero autoplay and 9:16 social retargeting.',
    outcome:
      'Directed, graded, and cut modular commercial edits with rhythmic sound design and crisp kinetic captions, reducing cost-per-view by 44%.',
    deliverables: ['30s Commercial Master', '12 Vertical Reels / Shorts', 'Sound Design & Grading'],
    stack: ['4K Cinema Mastering', 'DaVinci Resolve', 'After Effects'],
    relatedService: 'Product Promo Videos & Commercials',
    image: '/src/assets/images/portfolio_video_commercial_1796648389470.jpg',
    visualType: 'image',
  },
  {
    id: 'harbour-wordpress-platform',
    title: 'Harbour Legal & Advisory — Custom WordPress & SEO',
    client: 'Harbour Advisory LLP',
    category: 'Websites',
    year: '2025',
    metric: '98/100 Mobile Lighthouse & +115% Organic Inquiries',
    summary:
      'Custom WordPress website with Elementor architecture, Cloudflare Enterprise DNS hardening, bilingual pages, and technical SEO.',
    challenge:
      'Bloated legacy site struggled with Core Web Vitals, frequent plugin conflicts, and stalled rankings on regional advisory keywords.',
    outcome:
      'Rebuilt with a clean custom theme, structured JSON-LD schema, and Cloudflare DNS optimization—doubling qualified organic inquiries in 5 months.',
    deliverables: ['Custom WordPress Build', 'Cloudflare DNS & Security', 'Technical SEO & Schema'],
    stack: ['WordPress', 'Custom Theme', 'Cloudflare', 'Technical SEO'],
    relatedService: 'WordPress Website Development',
    visualType: 'web-mockup',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: 1,
    code: '01',
    title: 'Share Details & References',
    shortDesc: 'Tell us your goals, target audience, and any sample websites or visuals you admire.',
    detail:
      'Send your project outline via our Quick Quotation builder or WhatsApp. Sharing a reference URL, competitor site, or rough brief helps our producers scope technical and creative requirements accurately on day one.',
    deliverables: ['Discovery Brief Review', 'Reference & Scope Analysis', 'Technical Feasibility Check'],
    timeline: 'Same Day (Under 4 Hours)',
  },
  {
    step: 2,
    code: '02',
    title: 'Custom Quotation',
    shortDesc: 'Receive a transparent, itemized proposal with milestones, deliverables, and timeline.',
    detail:
      'We prepare a clear fixed-scope or milestone quotation tailored to your exact mix of web, software, creative, or growth deliverables—no hidden retainers or vague line items.',
    deliverables: ['Itemized Scope & Pricing', 'Milestone Schedule', 'Architecture Recommendation'],
    timeline: 'Within 24 Hours',
  },
  {
    step: 3,
    code: '03',
    title: 'Creative Design & Development',
    shortDesc: 'Iterative design previews, clean engineering sprints, and direct WhatsApp check-ins.',
    detail:
      'Our designers and engineers work in parallel—sharing interactive wireframes, staging links, and visual cuts for rapid feedback so there are zero surprises at handover.',
    deliverables: ['Staging Previews & Prototypes', 'QA & Mobile Speed Checks', 'Client Revision Cycles'],
    timeline: '1–8 Weeks (Scope Dependent)',
  },
  {
    step: 4,
    code: '04',
    title: 'Launch & Ongoing Support',
    shortDesc: 'Zero-downtime deployment, Cloudflare DNS hardening, tracking setup, and post-launch care.',
    detail:
      'We handle production deployment, SSL/Cloudflare configuration, Meta CAPI / GTM verification, team walkthroughs, and reliable ongoing maintenance whenever you scale.',
    deliverables: ['Production Deployment & DNS', 'Tracking & Speed Verification', 'Priority Support & Care'],
    timeline: 'Launch Day + Ongoing',
  },
];
