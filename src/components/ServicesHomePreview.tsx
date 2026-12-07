import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Globe,
  Layers,
  Palette,
  type LucideIcon,
} from 'lucide-react';
import { SERVICES, type ServiceItem, type ServiceTab } from '../data/agencyData';

interface ServicesHomePreviewProps {
  onNavigateServices: (tab?: ServiceTab) => void;
}

interface DepartmentOverview {
  category: Exclude<ServiceTab, 'All'>;
  code: string;
  tagline: string;
  highlights: string[];
  icon: LucideIcon;
  topBar: string;
  cardBase: string;
  cardHover: string;
  iconIdle: string;
  iconHover: string;
  accentText: string;
  linkColor: string;
}

const DEPARTMENTS: DepartmentOverview[] = [
  {
    category: 'Web & E-Commerce',
    code: '01',
    tagline: 'WordPress, Shopify, WooCommerce & Cloudflare speed stewardship.',
    highlights: ['Custom Themes & Elementor', 'Shopify & Headless Stores', 'Cloudflare DNS & Security'],
    icon: Globe,
    topBar: 'bg-blue-600',
    cardBase: 'border-blue-200/85 bg-gradient-to-b from-[#F2F7FF] to-white',
    cardHover: 'hover:border-blue-600 hover:shadow-lg hover:shadow-blue-900/10',
    iconIdle: 'bg-blue-100 text-blue-700',
    iconHover: 'group-hover:bg-blue-700 group-hover:text-white',
    accentText: 'text-blue-700',
    linkColor: 'text-blue-700 group-hover:text-blue-800',
  },
  {
    category: 'Software & Web Apps',
    code: '02',
    tagline: 'Custom React applications, ERP, sales CRM, billing & AI OCR tools.',
    highlights: ['Custom ERP & Multi-Branch', 'Sales CRM & Order Tracking', 'Accounts, Billing & OCR'],
    icon: Layers,
    topBar: 'bg-teal-600',
    cardBase: 'border-teal-200/85 bg-gradient-to-b from-[#EFFBF8] to-white',
    cardHover: 'hover:border-teal-600 hover:shadow-lg hover:shadow-teal-900/10',
    iconIdle: 'bg-teal-100 text-teal-700',
    iconHover: 'group-hover:bg-teal-700 group-hover:text-white',
    accentText: 'text-teal-700',
    linkColor: 'text-teal-700 group-hover:text-teal-800',
  },
  {
    category: 'Creative & Media',
    code: '03',
    tagline: 'Corporate print profiles, UI/UX kits, product visuals & promo videos.',
    highlights: ['Profiles & Print-Ready PDFs', 'Product Studio & Retouching', 'Commercial Video & Reels'],
    icon: Palette,
    topBar: 'bg-amber-500',
    cardBase: 'border-amber-200/90 bg-gradient-to-b from-[#FFF9EC] to-white',
    cardHover: 'hover:border-amber-500 hover:shadow-lg hover:shadow-amber-900/10',
    iconIdle: 'bg-amber-100 text-amber-700',
    iconHover: 'group-hover:bg-amber-600 group-hover:text-white',
    accentText: 'text-amber-700',
    linkColor: 'text-amber-700 group-hover:text-amber-800',
  },
  {
    category: 'Growth & Language',
    code: '04',
    tagline: 'Technical SEO, Meta CAPI / GTM attribution & English–Urdu translation.',
    highlights: ['On-Page & Technical SEO', 'Meta Pixel, CAPI & GTM', 'English & Urdu Localization'],
    icon: BarChart3,
    topBar: 'bg-indigo-600',
    cardBase: 'border-indigo-200/85 bg-gradient-to-b from-[#F3F4FF] to-white',
    cardHover: 'hover:border-indigo-600 hover:shadow-lg hover:shadow-indigo-900/10',
    iconIdle: 'bg-indigo-100 text-indigo-700',
    iconHover: 'group-hover:bg-indigo-700 group-hover:text-white',
    accentText: 'text-indigo-700',
    linkColor: 'text-indigo-700 group-hover:text-indigo-800',
  },
];

function getCount(category: ServiceItem['category']): number {
  return SERVICES.filter((s) => s.category === category).length;
}

export function ServicesHomePreview({ onNavigateServices }: ServicesHomePreviewProps) {
  return (
    <section id="services" className="border-b border-slate-200 bg-white py-16 text-slate-900 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700">Our Services · 4 Departments</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Explore 19 specialized services on our dedicated catalog page.
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-slate-600">
              Select a department below to jump straight into its interactive deliverables, timelines,
              and instant quotation options.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigateServices('All')}
            className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg bg-blue-700 px-5 py-3 text-[15px] font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 lg:self-auto"
          >
            <span>Explore All 19 Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Compact Color-Highlighted 4-Department Cards with Desktop Connector */}
        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-16 left-16 hidden h-0.5 bg-gradient-to-r from-blue-200 via-teal-200 via-amber-200 to-indigo-200 lg:block"
          />

          <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DEPARTMENTS.map((dept) => {
              const Icon = dept.icon;
              const count = getCount(dept.category);
              return (
                <button
                  key={dept.category}
                  type="button"
                  onClick={() => onNavigateServices(dept.category)}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 text-left transition-all duration-200 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${dept.cardBase} ${dept.cardHover}`}
                >
                  {/* Top Color Highlight Stripe */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 ${dept.topBar} transition-all duration-200 group-hover:h-1.5`}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-200 group-hover:scale-105 ${dept.iconIdle} ${dept.iconHover}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className={`font-mono text-xs font-semibold tabular-nums ${dept.accentText}`}>
                        {dept.code} · {count} Services
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-slate-950">
                      {dept.category}
                    </h3>

                    <p className="mt-2 text-base leading-relaxed text-slate-600">{dept.tagline}</p>

                    <ul className="mt-4 space-y-1.5 border-t border-slate-200/70 pt-3.5 text-sm font-medium text-slate-700">
                      {dept.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${dept.topBar}`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${dept.linkColor}`}>
                    <span>Open {dept.category}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
