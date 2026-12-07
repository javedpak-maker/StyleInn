import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Film,
  Globe,
  Layers,
  MessageCircle,
} from 'lucide-react';
import { CONTACT_INFO, MARQUEE_CAPABILITIES } from '../data/agencyData';

interface HeroSectionProps {
  onStartProject: (services?: string[]) => void;
}

interface ShowcaseTrack {
  id: string;
  label: string;
  serviceTarget: string;
  headline: string;
  subline: string;
  accent: 'indigo' | 'gold';
  kpiLabel: string;
  kpiValue: string;
  rows: { title: string; detail: string; value: string }[];
  icon: typeof Globe;
}

const SHOWCASE_TRACKS: ShowcaseTrack[] = [
  {
    id: 'web-ecommerce',
    label: 'Web & E-Commerce',
    serviceTarget: 'Shopify Store Design & Setup',
    headline: 'Storefronts built for speed & conversion',
    subline: 'WordPress, Shopify, WooCommerce & Cloudflare DNS',
    accent: 'indigo',
    kpiLabel: 'Median Mobile Score',
    kpiValue: '97 / 100',
    rows: [
      { title: 'Shopify Custom Liquid', detail: 'Checkout & payment gateways', value: '2–4 wks' },
      { title: 'WordPress / BeTheme', detail: 'Elementor & custom themes', value: '2–3 wks' },
      { title: 'Cloudflare WAF & DNS', detail: 'Caching, SSL & speed tuning', value: '99.98%' },
    ],
    icon: Globe,
  },
  {
    id: 'custom-erp',
    label: 'Custom ERP/CRM',
    serviceTarget: 'Custom ERP Systems',
    headline: 'Tailored software for daily operations',
    subline: 'React Web Apps, ERP, Sales CRM & Smart OCR',
    accent: 'gold',
    kpiLabel: 'Manual Work Reduced',
    kpiValue: '-65% Time',
    rows: [
      { title: 'Multi-Branch ERP', detail: 'Stock, dispatch & purchasing', value: 'Live Sync' },
      { title: 'Sales & Order CRM', detail: 'Lead pipelines & follow-ups', value: 'Real-Time' },
      { title: 'AI Document OCR', detail: 'Invoice parsing to accounts', value: '99.2% Acc' },
    ],
    icon: Layers,
  },
  {
    id: 'creative-studio',
    label: 'Creative Studio',
    serviceTarget: 'Corporate Profiles, Brochures & Print-Ready PDF Design',
    headline: 'Print craft, product imagery & cinema reels',
    subline: 'Brand Kits, Brochures, Product Studio & Video Editing',
    accent: 'gold',
    kpiLabel: 'Campaign Deliverables',
    kpiValue: 'Print + 4K',
    rows: [
      { title: 'Corporate Profiles', detail: 'CMYK press-ready & digital PDF', value: 'Editorial' },
      { title: 'Product Visual Studio', detail: 'Commercial lighting & retouch', value: '8K Master' },
      { title: 'Promo Commercials', detail: 'YouTube, Reels & paid ad cuts', value: '16:9 / 9:16' },
    ],
    icon: Film,
  },
  {
    id: 'growth-seo',
    label: 'Growth & SEO',
    serviceTarget: 'Meta Ads, Pixel, Conversions API (CAPI) & Google Tag Manager Setup',
    headline: 'Measured search & server-side attribution',
    subline: 'Technical SEO, Meta CAPI, GTM & Multilingual Copy',
    accent: 'indigo',
    kpiLabel: 'Signal Match Quality',
    kpiValue: '9.1 / 10',
    rows: [
      { title: 'Meta Pixel & CAPI', detail: 'Server deduplication & GTM', value: 'Verified' },
      { title: 'Technical SEO Audit', detail: 'Schema, crawl & Core Vitals', value: '+115% Org' },
      { title: 'English & Urdu Copy', detail: 'Accurate multilingual launch', value: 'Bilingual' },
    ],
    icon: BarChart3,
  },
];

const HERO_STATS = [
  {
    label: 'Web & E-Commerce',
    value: 'WordPress · Shopify',
    detail: 'Headless WooCommerce & Cloudflare',
  },
  {
    label: 'Custom ERP / CRM',
    value: 'React & Smart OCR',
    detail: 'Sales, billing & inventory suites',
  },
  {
    label: 'Creative Studio',
    value: 'Print, UI/UX & 4K',
    detail: 'Profiles, product imagery & reels',
  },
  {
    label: 'Growth & SEO',
    value: 'Meta CAPI & GTM',
    detail: 'Technical SEO & English/Urdu',
  },
];

export function HeroSection({ onStartProject }: HeroSectionProps) {
  const [activeTrackId, setActiveTrackId] = useState<string>(SHOWCASE_TRACKS[0].id);
  const activeTrack =
    SHOWCASE_TRACKS.find((track) => track.id === activeTrackId) ?? SHOWCASE_TRACKS[0];
  const ActiveIcon = activeTrack.icon;

  return (
    <section id="top" className="relative overflow-hidden border-b border-white/[0.08]">
      {/* Subtle architectural gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[460px] w-[620px] rounded-full bg-[#6366F1]/[0.11] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -left-32 h-[340px] w-[420px] rounded-full bg-[#F59E0B]/[0.06] blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 pt-10 pb-10 sm:px-6 lg:px-8 lg:pt-14 lg:pb-12">
        {/* Two-column balanced hero split */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Focal Narrative */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
              <span className="text-[#F59E0B]">{CONTACT_INFO.domain}</span>
              <span aria-hidden="true">·</span>
              <span>Full-Service Digital Agency &amp; Software Studio</span>
              <span aria-hidden="true">·</span>
              <span>UK &amp; International Clients</span>
            </div>

            <h1 className="font-display text-[clamp(2.1rem,3.5vw,3.3rem)] leading-[1.09] font-bold tracking-tight text-white">
              Digital Craft, Creative Design &amp; Smart Business Software — All Under One Roof.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              Style Inn builds conversion-focused WordPress and Shopify stores, custom React ERP and
              CRM software, print-ready corporate branding, studio product commercials, and
              server-side Meta CAPI growth systems for ambitious businesses.
            </p>

            {/* Primary + Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onStartProject()}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#5558E6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={CONTACT_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
              >
                <MessageCircle className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Right Interactive Capability Showcase */}
          <div className="flex flex-col lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#111827]/75 p-5 backdrop-blur-xl sm:p-6">
              <div>
                {/* Interactive discipline switcher */}
                <div
                  role="tablist"
                  aria-label="Interactive capability preview"
                  className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/[0.07] bg-[#0B0F19]/80 p-1.5"
                >
                  {SHOWCASE_TRACKS.map((track) => {
                    const isSelected = track.id === activeTrack.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveTrackId(track.id)}
                        className={`truncate rounded-lg px-3 py-2 text-left text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#6366F1] ${
                          isSelected
                            ? 'bg-[#6366F1] text-white'
                            : 'text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
                        }`}
                      >
                        {track.label}
                      </button>
                    );
                  })}
                </div>

                {/* Active Track Preview Panel */}
                <div className="mt-5 flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                  <div>
                    <p className="text-xs font-medium text-slate-400">{activeTrack.subline}</p>
                    <h2 className="mt-1 font-display text-lg font-semibold text-white">
                      {activeTrack.headline}
                    </h2>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <ActiveIcon
                      className={`h-5 w-5 ${
                        activeTrack.accent === 'gold' ? 'text-[#F59E0B]' : 'text-[#818CF8]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Spec Rows */}
                <div className="mt-4 divide-y divide-white/[0.06]">
                  {activeTrack.rows.map((row) => (
                    <div key={row.title} className="flex items-center justify-between gap-3 py-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-100">{row.title}</p>
                        <p className="truncate text-xs text-slate-400">{row.detail}</p>
                      </div>
                      <span className="shrink-0 font-mono text-xs font-medium text-slate-200 tabular-nums">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer metric + quick quote action */}
              <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
                <div>
                  <p className="text-xs text-slate-400">{activeTrack.kpiLabel}</p>
                  <p
                    className={`font-mono text-base font-semibold tabular-nums ${
                      activeTrack.accent === 'gold' ? 'text-[#F59E0B]' : 'text-[#818CF8]'
                    }`}
                  >
                    {activeTrack.kpiValue}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onStartProject([activeTrack.serviceTarget])}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:border-[#6366F1]/70 hover:bg-[#6366F1]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
                >
                  <span>Quote This Track</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Capability Strip below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-4 transition-colors duration-150 hover:border-white/15"
            >
              <p className="text-xs font-medium text-slate-400">{stat.label}</p>
              <p className="mt-1 font-display text-base font-semibold text-white">{stat.value}</p>
              <p className="mt-1 text-xs text-slate-400">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Smooth Horizontal Scrolling Ticker */}
      <div
        aria-label="Core agency capabilities"
        className="overflow-hidden border-t border-white/[0.08] bg-[#0D1322]/80 py-3.5"
      >
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_CAPABILITIES, ...MARQUEE_CAPABILITIES].map((capability, index) => (
            <div
              key={`${capability}-${index}`}
              className="flex shrink-0 items-center gap-8 whitespace-nowrap text-xs font-medium text-slate-300"
            >
              <span>{capability}</span>
              <span aria-hidden="true" className="text-[#F59E0B]/70">
                /
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
