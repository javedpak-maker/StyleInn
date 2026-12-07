import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Globe,
  Layers,
  MessageCircle,
  Palette,
} from 'lucide-react';
import { CONTACT_INFO, MARQUEE_CAPABILITIES } from '../data/agencyData';

interface HeroSectionProps {
  onStartProject: (services?: string[]) => void;
}

interface StudioTrack {
  id: string;
  label: string;
  serviceTarget: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  accentClass: string;
  highlights: { label: string; value: string }[];
}

const STUDIO_TRACKS: StudioTrack[] = [
  {
    id: 'web-ecommerce',
    label: 'Web & E-Commerce',
    serviceTarget: 'Shopify Store Design & Setup',
    headline: 'Fast, dependable websites & online stores',
    summary: 'WordPress, Shopify, WooCommerce, and Cloudflare speed & security management.',
    image: '/src/assets/images/studio_creative_teamwork_1796659416558.jpg',
    imageAlt: 'Style Inn designer crafting a colorful blue and amber website layout in a sunlit London studio',
    accentClass: 'bg-blue-700 text-white',
    highlights: [
      { label: 'Platforms', value: 'WordPress · Shopify · WooCommerce' },
      { label: 'Typical Launch', value: '2 to 4 Weeks' },
    ],
  },
  {
    id: 'custom-erp',
    label: 'Custom ERP/CRM',
    serviceTarget: 'Custom ERP Systems',
    headline: 'Business software built around your team',
    summary: 'Custom React web apps, inventory ERP, sales CRM, billing, and smart document OCR.',
    image: '/src/assets/images/portfolio_erp_dashboard_1796648387621.jpg',
    imageAlt: 'Custom ERP and financial dashboard displayed on a studio monitor',
    accentClass: 'bg-teal-700 text-white',
    highlights: [
      { label: 'Core Modules', value: 'ERP · Sales CRM · Billing · OCR' },
      { label: 'Architecture', value: 'Custom React & Cloud APIs' },
    ],
  },
  {
    id: 'creative-studio',
    label: 'Creative Studio',
    serviceTarget: 'Corporate Profiles, Brochures & Print-Ready PDF Design',
    headline: 'Corporate print, product visuals & video',
    summary: 'Company profiles, print-ready brochures, commercial product imagery, and promo edits.',
    image: '/src/assets/images/portfolio_brand_print_1796648387496.jpg',
    imageAlt: 'Printed corporate profile brochure and embossed business stationery on stone desk',
    accentClass: 'bg-amber-600 text-white',
    highlights: [
      { label: 'Deliverables', value: 'Print PDFs · Brand Kits · 4K Video' },
      { label: 'Turnaround', value: '3 Days to 2 Weeks' },
    ],
  },
  {
    id: 'growth-seo',
    label: 'Growth & SEO',
    serviceTarget: 'Meta Ads, Pixel, Conversions API (CAPI) & Google Tag Manager Setup',
    headline: 'Search visibility & accurate ad tracking',
    summary: 'Technical SEO, Meta Pixel + Conversions API (CAPI), GTM, and English/Urdu translation.',
    image: '/src/assets/images/portfolio_product_studio_1796648388080.jpg',
    imageAlt: 'Studio product campaign photography for digital marketing and retail launches',
    accentClass: 'bg-indigo-700 text-white',
    highlights: [
      { label: 'Tracking Stack', value: 'Meta CAPI · Pixel · GTM · SEO' },
      { label: 'Languages', value: 'English · Urdu · Multilingual' },
    ],
  },
];

const HERO_PILLARS = [
  {
    title: 'Web & E-Commerce',
    subtitle: 'WordPress, Shopify, WooCommerce & Cloudflare maintenance',
    icon: Globe,
    iconBg: 'bg-blue-100 text-blue-700',
    borderAccent: 'border-t-blue-600',
  },
  {
    title: 'Custom ERP & CRM',
    subtitle: 'Tailored React apps, accounts, billing & OCR automation',
    icon: Layers,
    iconBg: 'bg-teal-100 text-teal-700',
    borderAccent: 'border-t-teal-600',
  },
  {
    title: 'Creative & Media',
    subtitle: 'Corporate profiles, UI/UX, product visuals & commercial video',
    icon: Palette,
    iconBg: 'bg-amber-100 text-amber-700',
    borderAccent: 'border-t-amber-500',
  },
  {
    title: 'Growth & Language',
    subtitle: 'Technical SEO, Meta CAPI / GTM & English-Urdu translation',
    icon: BarChart3,
    iconBg: 'bg-indigo-100 text-indigo-700',
    borderAccent: 'border-t-indigo-600',
  },
];

export function HeroSection({ onStartProject }: HeroSectionProps) {
  const [activeTrackId, setActiveTrackId] = useState<string>(STUDIO_TRACKS[0].id);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});
  const activeTrack =
    STUDIO_TRACKS.find((track) => track.id === activeTrackId) ?? STUDIO_TRACKS[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#F2F6FF] via-white to-[#FFFBF2] text-slate-900"
    >
      {/* Subtle architectural geometric SVG graphic */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[560px] w-[560px] text-blue-900/[0.045]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <defs>
          <pattern id="hero-dot-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="400" height="400" fill="url(#hero-dot-grid)" />
        <circle cx="310" cy="90" r="110" stroke="#1D4ED8" strokeOpacity="0.14" strokeWidth="1.5" />
        <circle cx="310" cy="90" r="155" stroke="#D97706" strokeOpacity="0.14" strokeWidth="1.5" />
      </svg>

      <div className="relative mx-auto max-w-[1200px] px-4 pt-12 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-16">
        {/* Balanced 2-Column Editorial Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold text-slate-600">
              <span className="text-blue-700">{CONTACT_INFO.domain}</span>
              <span className="mx-2 text-amber-500" aria-hidden="true">
                /
              </span>
              <span>Digital Agency &amp; Business Software Studio</span>
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.2rem,3.5vw,3.2rem)] leading-[1.12] font-extrabold tracking-tight text-slate-950">
              Digital Craft, Creative Design &amp; Smart Business Software — All Under One Roof.
            </h1>

            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-slate-700">
              We partner with growing businesses to design dependable WordPress and Shopify stores,
              develop custom ERP, CRM, and billing software, produce print-ready corporate profiles
              and product commercials, and set up measurable SEO and Meta CAPI campaigns.
            </p>

            {/* Primary + Secondary Action */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onStartProject()}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-blue-700 px-6 py-3.5 text-[15px] font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={CONTACT_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-emerald-600/35 bg-emerald-50/70 px-5 py-3.5 text-[15px] font-semibold text-emerald-900 transition-colors duration-150 hover:border-emerald-700 hover:bg-emerald-100/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <MessageCircle className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            <p className="mt-6 text-sm text-slate-600">
              Direct phone &amp; WhatsApp:{' '}
              <a
                href={CONTACT_INFO.phoneHref}
                className="whitespace-nowrap font-mono font-medium text-blue-800 underline decoration-blue-200 underline-offset-2 hover:text-blue-950"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
              <span className="mx-2 text-slate-300" aria-hidden="true">
                ·
              </span>
              <a
                href={CONTACT_INFO.emailHref}
                className="whitespace-nowrap font-mono font-medium text-blue-800 underline decoration-blue-200 underline-offset-2 hover:text-blue-950"
              >
                {CONTACT_INFO.email}
              </a>
            </p>
          </div>

          {/* Right Interactive Studio Showcase with Real Sunlit Photography & Graphic Frame */}
          <div className="relative flex flex-col lg:col-span-6">
            {/* Subtle graphic offset accent block */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -bottom-3 hidden h-full w-full rounded-2xl bg-gradient-to-br from-blue-600/12 via-teal-500/10 to-amber-500/15 lg:block"
            />

            <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-md shadow-blue-950/[0.05]">
              {/* Interactive Discipline Tabs */}
              <div
                role="tablist"
                aria-label="Interactive capability preview"
                className="grid grid-cols-2 gap-1.5 border-b border-slate-200 bg-slate-50/90 p-2 sm:flex sm:items-center sm:justify-between"
              >
                {STUDIO_TRACKS.map((track) => {
                  const isSelected = track.id === activeTrack.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveTrackId(track.id)}
                      className={`rounded-lg px-3 py-2 text-center text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                        isSelected
                          ? `${track.accentClass} shadow-xs`
                          : 'text-slate-600 hover:bg-white hover:text-slate-950'
                      }`}
                    >
                      {track.label}
                    </button>
                  );
                })}
              </div>

              {/* Crisp Editorial Photography Frame */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                {!imgFailed[activeTrack.id] ? (
                  <img
                    src={activeTrack.image}
                    alt={activeTrack.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImgFailed((prev) => ({ ...prev, [activeTrack.id]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-slate-900 p-6 text-center text-base font-medium text-slate-200">
                    {activeTrack.headline}
                  </div>
                )}
              </div>

              {/* Editorial Summary Footer */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-950">
                    {activeTrack.headline}
                  </h2>
                  <p className="mt-1.5 text-base leading-relaxed text-slate-600">
                    {activeTrack.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap gap-6">
                    {activeTrack.highlights.map((item) => (
                      <div key={item.label}>
                        <p className="text-sm text-slate-500">{item.label}</p>
                        <p className="mt-0.5 text-sm font-semibold text-slate-900">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartProject([activeTrack.serviceTarget])}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-blue-700 transition-colors hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <span>Request a quote</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Colored Department Cards Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`rounded-xl border border-slate-200 border-t-2 ${pillar.borderAccent} bg-white p-5 shadow-2xs`}
              >
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${pillar.iconBg}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3.5 font-display text-lg font-bold text-slate-950">
                  {pillar.title}
                </p>
                <p className="mt-1.5 text-base leading-relaxed text-slate-600">
                  {pillar.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Distinct Deep Corporate Navy Marquee Band — Clear Architectural Separator */}
      <div
        aria-label="Core agency capabilities"
        className="overflow-hidden border-y border-slate-800 bg-[#0F172A] py-4 text-slate-100"
      >
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_CAPABILITIES, ...MARQUEE_CAPABILITIES].map((capability, index) => (
            <div
              key={`${capability}-${index}`}
              className="flex shrink-0 items-center gap-8 whitespace-nowrap text-sm font-medium text-slate-100"
            >
              <span>{capability}</span>
              <span aria-hidden="true" className="text-amber-400">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
