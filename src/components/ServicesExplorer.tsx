import { useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Camera,
  Code2,
  Cpu,
  Database,
  Film,
  Globe,
  Languages,
  Layers,
  Palette,
  Receipt,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Target,
  Video,
  type LucideIcon,
} from 'lucide-react';
import { SERVICE_TABS, SERVICES, type ServiceItem, type ServiceTab } from '../data/agencyData';
import { filterServicesByTab } from '../utils/catalogFilters';

interface ServicesExplorerProps {
  onRequestServiceQuote: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, LucideIcon> = {
  'wordpress-development': Globe,
  'shopify-store-design': ShoppingBag,
  'woocommerce-headless': Store,
  'speed-security-cloudflare': ShieldCheck,
  'custom-web-apps': Code2,
  'custom-erp': Database,
  'crm-applications': Layers,
  'accounts-billing': Receipt,
  'ai-automation-ocr': Cpu,
  'graphic-design': Palette,
  'corporate-profiles-brochures': BookOpen,
  'social-media-creatives': Share2,
  'ui-ux-brand-kits': Sparkles,
  'product-image-studio': Camera,
  'product-promo-videos': Film,
  'professional-video-editing': Video,
  'seo-services': BarChart3,
  'meta-ads-capi-gtm': Target,
  'translation-services': Languages,
};

function getDepartmentTheme(category: ServiceItem['category']) {
  switch (category) {
    case 'Web & E-Commerce':
      return {
        iconTile: 'bg-blue-50 text-blue-700 border-blue-200/70',
        metaColor: 'text-blue-700',
        hoverBorder: 'hover:border-blue-300',
        ctaHover: 'hover:border-blue-700 hover:bg-blue-700 hover:text-white',
      };
    case 'Software & Web Apps':
      return {
        iconTile: 'bg-teal-50 text-teal-700 border-teal-200/70',
        metaColor: 'text-teal-700',
        hoverBorder: 'hover:border-teal-300',
        ctaHover: 'hover:border-teal-700 hover:bg-teal-700 hover:text-white',
      };
    case 'Creative & Media':
      return {
        iconTile: 'bg-amber-50 text-amber-700 border-amber-200/80',
        metaColor: 'text-amber-700',
        hoverBorder: 'hover:border-amber-300',
        ctaHover: 'hover:border-amber-600 hover:bg-amber-600 hover:text-white',
      };
    case 'Growth & Language':
      return {
        iconTile: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
        metaColor: 'text-indigo-700',
        hoverBorder: 'hover:border-indigo-300',
        ctaHover: 'hover:border-indigo-700 hover:bg-indigo-700 hover:text-white',
      };
  }
}

export function ServicesExplorer({ onRequestServiceQuote }: ServicesExplorerProps) {
  const [activeTab, setActiveTab] = useState<ServiceTab>('All');
  const visibleServices = filterServicesByTab(activeTab, SERVICES);

  return (
    <section id="services" className="bg-white py-20 text-slate-900 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700">Our Services</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Everything your business needs to build, brand, and grow.
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-slate-600">
              Browse by department below to see how we help with websites, custom business software,
              corporate print, product media, and search or paid growth.
            </p>
          </div>
          <p className="shrink-0 font-mono text-sm text-slate-500 tabular-nums">
            Showing {visibleServices.length} of {SERVICES.length} services
          </p>
        </div>

        {/* Interactive 5-Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="mt-8 flex flex-wrap items-center gap-2.5 border-b border-slate-200 pb-6"
        >
          {SERVICE_TABS.map((tab) => {
            const count = filterServicesByTab(tab, SERVICES).length;
            const isSelected = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab)}
                className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-[15px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                  isSelected
                    ? 'bg-blue-700 text-white shadow-xs'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-900'
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isSelected ? 'text-blue-100' : 'text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Structured Bento Grid with Color-Coded Department Graphics & 16px Body Copy */}
        <div
          data-testid="services-grid"
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleServices.map((service) => {
            const spanClass =
              activeTab === 'All' && service.featured ? 'lg:col-span-2' : 'lg:col-span-1';
            const Icon = SERVICE_ICONS[service.id] ?? Globe;
            const theme = getDepartmentTheme(service.category);

            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 transition-all duration-150 hover:bg-white hover:shadow-sm ${theme.hoverBorder} ${spanClass}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${theme.iconTile}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-wrap items-center justify-end gap-1.5 text-sm text-slate-500">
                      <span className={`font-semibold ${theme.metaColor}`}>
                        {service.subDiscipline}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-xs tabular-nums">{service.turnaround}</span>
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-slate-950">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                    {service.summary}
                  </p>
                </div>

                {/* Deliverables + Action */}
                <div className="mt-6 border-t border-slate-200/80 pt-4">
                  <p className="text-sm leading-relaxed text-slate-600">
                    {service.deliverables.join(' · ')}
                  </p>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => onRequestServiceQuote(service.title)}
                      aria-label={`Request quote for ${service.title}`}
                      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${theme.ctaHover}`}
                    >
                      <span>Request Quote</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
