import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  Database,
  Film,
  Globe,
  Languages,
  Layers,
  MessageCircle,
  Palette,
  Plus,
  Receipt,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Target,
  Video,
  X,
  type LucideIcon,
} from 'lucide-react';
import {
  CONTACT_INFO,
  SERVICES,
  type ServiceItem,
  type ServiceTab,
} from '../data/agencyData';
import { filterServicesByTab } from '../utils/catalogFilters';

interface ServicesExplorerProps {
  activeTab: ServiceTab;
  onChangeTab: (tab: ServiceTab) => void;
  onBackHome: () => void;
  onRequestServiceQuote: (services: string[]) => void;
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

interface DepartmentStyle {
  category: Exclude<ServiceTab, 'All'>;
  code: string;
  shortDesc: string;
  icon: LucideIcon;
  // How-We-Work style active department selector fill
  activeDeptCard: string;
  idleDeptIcon: string;
  idleDeptHover: string;
  // Color-highlighted service cards & spotlight panel
  topStripe: string;
  cardSurface: string;
  cardHover: string;
  cardSelected: string;
  iconIdle: string;
  iconHover: string;
  iconSelected: string;
  accentText: string;
  badgeTint: string;
  spotlightPanel: string;
  primaryBtn: string;
  outlineHoverBtn: string;
}

const DEPARTMENT_STYLES: Record<Exclude<ServiceTab, 'All'>, DepartmentStyle> = {
  'Web & E-Commerce': {
    category: 'Web & E-Commerce',
    code: '01',
    shortDesc: 'WordPress, Shopify, headless WooCommerce & Cloudflare care.',
    icon: Globe,
    activeDeptCard: 'border-blue-700 bg-blue-700 text-white shadow-lg shadow-blue-900/20',
    idleDeptIcon: 'bg-blue-100 text-blue-700',
    idleDeptHover: 'hover:border-blue-400 hover:bg-blue-50/40 hover:shadow-md hover:shadow-blue-900/10',
    topStripe: 'bg-blue-600',
    cardSurface: 'border-slate-200/90 bg-white',
    cardHover:
      'hover:border-blue-400 hover:bg-gradient-to-b hover:from-blue-50/45 hover:to-white hover:shadow-lg hover:shadow-blue-900/10',
    cardSelected:
      'border-blue-600 bg-gradient-to-b from-blue-50/70 to-white ring-1 ring-blue-600/25 shadow-md shadow-blue-900/10',
    iconIdle: 'bg-blue-50 text-blue-700 border-blue-200/80',
    iconHover: 'group-hover:bg-blue-700 group-hover:text-white group-hover:border-blue-700',
    iconSelected: 'bg-blue-700 text-white border-blue-700',
    accentText: 'text-blue-700',
    badgeTint: 'bg-blue-100/80 text-blue-800',
    spotlightPanel: 'from-blue-50/80 via-white to-white border-blue-200/90',
    primaryBtn: 'bg-blue-700 hover:bg-blue-800 text-white',
    outlineHoverBtn: 'hover:border-blue-700 hover:bg-blue-700 hover:text-white',
  },
  'Software & Web Apps': {
    category: 'Software & Web Apps',
    code: '02',
    shortDesc: 'Custom React apps, ERP, CRM, accounts/billing & AI OCR.',
    icon: Layers,
    activeDeptCard: 'border-teal-700 bg-teal-700 text-white shadow-lg shadow-teal-900/20',
    idleDeptIcon: 'bg-teal-100 text-teal-700',
    idleDeptHover: 'hover:border-teal-400 hover:bg-teal-50/40 hover:shadow-md hover:shadow-teal-900/10',
    topStripe: 'bg-teal-600',
    cardSurface: 'border-slate-200/90 bg-white',
    cardHover:
      'hover:border-teal-400 hover:bg-gradient-to-b hover:from-teal-50/45 hover:to-white hover:shadow-lg hover:shadow-teal-900/10',
    cardSelected:
      'border-teal-600 bg-gradient-to-b from-teal-50/70 to-white ring-1 ring-teal-600/25 shadow-md shadow-teal-900/10',
    iconIdle: 'bg-teal-50 text-teal-700 border-teal-200/80',
    iconHover: 'group-hover:bg-teal-700 group-hover:text-white group-hover:border-teal-700',
    iconSelected: 'bg-teal-700 text-white border-teal-700',
    accentText: 'text-teal-700',
    badgeTint: 'bg-teal-100/80 text-teal-800',
    spotlightPanel: 'from-teal-50/80 via-white to-white border-teal-200/90',
    primaryBtn: 'bg-teal-700 hover:bg-teal-800 text-white',
    outlineHoverBtn: 'hover:border-teal-700 hover:bg-teal-700 hover:text-white',
  },
  'Creative & Media': {
    category: 'Creative & Media',
    code: '03',
    shortDesc: 'Corporate print, UI/UX kits, product studio & promo videos.',
    icon: Palette,
    activeDeptCard: 'border-amber-600 bg-amber-600 text-white shadow-lg shadow-amber-900/20',
    idleDeptIcon: 'bg-amber-100 text-amber-700',
    idleDeptHover: 'hover:border-amber-400 hover:bg-amber-50/45 hover:shadow-md hover:shadow-amber-900/10',
    topStripe: 'bg-amber-500',
    cardSurface: 'border-slate-200/90 bg-white',
    cardHover:
      'hover:border-amber-400 hover:bg-gradient-to-b hover:from-amber-50/50 hover:to-white hover:shadow-lg hover:shadow-amber-900/10',
    cardSelected:
      'border-amber-500 bg-gradient-to-b from-amber-50/75 to-white ring-1 ring-amber-500/30 shadow-md shadow-amber-900/10',
    iconIdle: 'bg-amber-50 text-amber-700 border-amber-200/90',
    iconHover: 'group-hover:bg-amber-600 group-hover:text-white group-hover:border-amber-600',
    iconSelected: 'bg-amber-600 text-white border-amber-600',
    accentText: 'text-amber-700',
    badgeTint: 'bg-amber-100/90 text-amber-900',
    spotlightPanel: 'from-amber-50/85 via-white to-white border-amber-200/95',
    primaryBtn: 'bg-amber-600 hover:bg-amber-700 text-white',
    outlineHoverBtn: 'hover:border-amber-600 hover:bg-amber-600 hover:text-white',
  },
  'Growth & Language': {
    category: 'Growth & Language',
    code: '04',
    shortDesc: 'Technical SEO, Meta CAPI / GTM & English–Urdu translation.',
    icon: BarChart3,
    activeDeptCard: 'border-indigo-700 bg-indigo-700 text-white shadow-lg shadow-indigo-900/20',
    idleDeptIcon: 'bg-indigo-100 text-indigo-700',
    idleDeptHover: 'hover:border-indigo-400 hover:bg-indigo-50/40 hover:shadow-md hover:shadow-indigo-900/10',
    topStripe: 'bg-indigo-600',
    cardSurface: 'border-slate-200/90 bg-white',
    cardHover:
      'hover:border-indigo-400 hover:bg-gradient-to-b hover:from-indigo-50/45 hover:to-white hover:shadow-lg hover:shadow-indigo-900/10',
    cardSelected:
      'border-indigo-600 bg-gradient-to-b from-indigo-50/70 to-white ring-1 ring-indigo-600/25 shadow-md shadow-indigo-900/10',
    iconIdle: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    iconHover: 'group-hover:bg-indigo-700 group-hover:text-white group-hover:border-indigo-700',
    iconSelected: 'bg-indigo-700 text-white border-indigo-700',
    accentText: 'text-indigo-700',
    badgeTint: 'bg-indigo-100/80 text-indigo-800',
    spotlightPanel: 'from-indigo-50/80 via-white to-white border-indigo-200/90',
    primaryBtn: 'bg-indigo-700 hover:bg-indigo-800 text-white',
    outlineHoverBtn: 'hover:border-indigo-700 hover:bg-indigo-700 hover:text-white',
  },
};

const DEPARTMENT_LIST: DepartmentStyle[] = [
  DEPARTMENT_STYLES['Web & E-Commerce'],
  DEPARTMENT_STYLES['Software & Web Apps'],
  DEPARTMENT_STYLES['Creative & Media'],
  DEPARTMENT_STYLES['Growth & Language'],
];

export function ServicesExplorer({
  activeTab,
  onChangeTab,
  onBackHome,
  onRequestServiceQuote,
}: ServicesExplorerProps) {
  const visibleServices = filterServicesByTab(activeTab, SERVICES);
  const [spotlightId, setSpotlightId] = useState<string>(visibleServices[0]?.id ?? SERVICES[0].id);
  const [selectedBundle, setSelectedBundle] = useState<string[]>([]);

  // Keep spotlight synced whenever department tab changes
  useEffect(() => {
    if (!visibleServices.some((s) => s.id === spotlightId) && visibleServices[0]) {
      setSpotlightId(visibleServices[0].id);
    }
  }, [activeTab, visibleServices, spotlightId]);

  const activeService: ServiceItem =
    visibleServices.find((s) => s.id === spotlightId) ?? visibleServices[0] ?? SERVICES[0];
  const spotlightTheme = DEPARTMENT_STYLES[activeService.category];
  const SpotlightIcon = SERVICE_ICONS[activeService.id] ?? Globe;

  const toggleServiceInBundle = (title: string) => {
    setSelectedBundle((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  return (
    <div id="services-page" className="bg-white text-slate-900">
      {/* Dedicated Services Page Hero Header */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-[#F2F6FF] via-white to-[#FFFBF2] py-12 lg:py-16">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-[420px] w-[420px] text-blue-900/[0.045]"
          viewBox="0 0 400 400"
          fill="none"
        >
          <defs>
            <pattern id="services-dot-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="400" height="400" fill="url(#services-dot-grid)" />
          <circle cx="305" cy="95" r="105" stroke="#1D4ED8" strokeOpacity="0.14" strokeWidth="1.5" />
          <circle cx="305" cy="95" r="150" stroke="#0F766E" strokeOpacity="0.13" strokeWidth="1.5" />
        </svg>

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-blue-700">
                Style Inn Services Catalog · 4 Specialized Departments
              </p>
              <h1 className="mt-2 font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-extrabold tracking-tight text-slate-950">
                Everything your business needs to build, brand, and scale.
              </h1>
              <p className="mt-3.5 text-[17px] leading-relaxed text-slate-700">
                Choose a department below to highlight its capabilities, click any service card to
                inspect deliverables, or combine multiple services for a custom WhatsApp quotation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onRequestServiceQuote(selectedBundle)}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-blue-700 px-5 py-3 text-[15px] font-semibold text-white shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <span>
                  {selectedBundle.length > 0
                    ? `Get Quote (${selectedBundle.length} Selected)`
                    : 'Request Custom Quote'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Services Explorer (How-We-Work Color-Highlighted Architecture) */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          {/* Bar Header + All-19 Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-extrabold text-slate-950 sm:text-2xl">
                Filter by Department
              </h2>
              <p className="mt-1 text-base text-slate-600">
                Showing{' '}
                <span className="font-semibold text-slate-950">{visibleServices.length}</span> of{' '}
                {SERVICES.length} services
                {activeTab !== 'All' ? ` in ${activeTab}` : ' across all departments'}.
              </p>
            </div>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'All'}
              onClick={() => onChangeTab('All')}
              className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2.5 text-[15px] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                activeTab === 'All'
                  ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 hover:bg-white hover:text-slate-950'
              }`}
            >
              <span>All Services</span>
              <span
                className={`font-mono text-xs tabular-nums ${
                  activeTab === 'All' ? 'text-amber-300' : 'text-slate-500'
                }`}
              >
                {SERVICES.length}
              </span>
            </button>
          </div>

          {/* 4 Color-Highlighted Department Selector Cards (How We Work Signature Pattern) */}
          <div className="relative mt-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-10 right-16 left-16 hidden h-0.5 bg-gradient-to-r from-blue-200 via-teal-200 via-amber-200 to-indigo-200 lg:block"
            />

            <div
              role="tablist"
              aria-label="Service departments"
              className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {DEPARTMENT_LIST.map((dept) => {
                const isSelected = activeTab === dept.category;
                const DeptIcon = dept.icon;
                const count = filterServicesByTab(dept.category, SERVICES).length;

                return (
                  <button
                    key={dept.category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onChangeTab(dept.category)}
                    className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                      isSelected
                        ? dept.activeDeptCard
                        : `border-slate-200 bg-[#F8FAFC] text-slate-700 hover:-translate-y-1 ${dept.idleDeptHover}`
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                          isSelected ? 'bg-white/20 text-white' : dept.idleDeptIcon
                        }`}
                      >
                        <DeptIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          isSelected ? 'text-white/90' : 'text-slate-500'
                        }`}
                      >
                        {dept.code} · {count} items
                      </span>
                    </div>

                    <span
                      className={`mt-4 font-display text-lg font-bold ${
                        isSelected ? 'text-white' : 'text-slate-950'
                      }`}
                    >
                      {dept.category}
                    </span>

                    <span
                      className={`mt-1.5 text-[15px] leading-relaxed ${
                        isSelected ? 'text-white/90' : 'text-slate-600'
                      }`}
                    >
                      {dept.shortDesc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Color-Tinted Service Spotlight Panel (Matches How We Work Active Panel) */}
          <div
            data-testid="service-spotlight"
            className={`mt-7 rounded-2xl border bg-gradient-to-br p-6 transition-colors duration-200 sm:p-8 ${spotlightTheme.spotlightPanel}`}
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${spotlightTheme.iconSelected}`}
                  >
                    <SpotlightIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p
                      className={`font-mono text-xs font-semibold uppercase tracking-wide tabular-nums ${spotlightTheme.accentText}`}
                    >
                      Featured Scope · Service {activeService.index} · {activeService.subDiscipline}
                    </p>
                    <div className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-slate-600">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Typical turnaround: {activeService.turnaround}</span>
                    </div>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-slate-950">
                  {activeService.title}
                </h3>

                <p className="mt-2.5 text-base leading-relaxed text-slate-700">
                  {activeService.summary}
                </p>
              </div>

              <div className="flex flex-col justify-between gap-5 border-t border-slate-200/80 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Included deliverables</p>
                  <ul className="mt-3 space-y-2.5 text-base font-medium text-slate-800">
                    {activeService.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${spotlightTheme.accentText}`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onRequestServiceQuote([activeService.title])}
                    className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-[15px] font-semibold shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${spotlightTheme.primaryBtn}`}
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleServiceInBundle(activeService.title)}
                    className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${
                      selectedBundle.includes(activeService.title)
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                        : 'border-slate-300 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    {selectedBundle.includes(activeService.title) ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>Add to Bundle</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Multi-Service Bundle Action Bar (Visible when 1+ services added) */}
          {selectedBundle.length > 0 && (
            <div
              data-testid="selected-services-bar"
              className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-blue-200 bg-[#0F172A] px-5 py-4 text-white shadow-md sm:flex-row sm:items-center"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex h-7 items-center rounded-md bg-blue-600 px-2.5 font-mono text-xs font-bold tabular-nums text-white">
                  {selectedBundle.length} Selected
                </span>
                <p className="text-sm text-slate-200">
                  {selectedBundle.slice(0, 2).join(' · ')}
                  {selectedBundle.length > 2 ? ` +${selectedBundle.length - 2} more` : ''}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedBundle([])}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear</span>
                </button>
                <button
                  type="button"
                  onClick={() => onRequestServiceQuote(selectedBundle)}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
                >
                  <span>Get Combined Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* Color-Highlighted Creative Hover Service Cards Grid */}
          <div
            data-testid="services-grid"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleServices.map((service) => {
              const Icon = SERVICE_ICONS[service.id] ?? Globe;
              const theme = DEPARTMENT_STYLES[service.category];
              const isSpotlight = service.id === activeService.id;
              const isBundled = selectedBundle.includes(service.title);

              return (
                <article
                  key={service.id}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-1.5 ${
                    isSpotlight
                      ? theme.cardSelected
                      : `${theme.cardSurface} ${theme.cardHover}`
                  }`}
                >
                  {/* Signature Department Top Accent Stripe */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 ${theme.topStripe} transition-all duration-200 ${
                      isSpotlight ? 'h-1.5' : 'h-1 group-hover:h-1.5'
                    }`}
                  />

                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 group-hover:scale-105 ${
                          isSpotlight
                            ? theme.iconSelected
                            : `${theme.iconIdle} ${theme.iconHover}`
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>

                      <div className="flex flex-col items-end gap-1 text-right">
                        <span
                          className={`inline-flex items-center rounded-md px-2 py-0.5 font-mono text-xs font-semibold tabular-nums ${theme.badgeTint}`}
                        >
                          {service.index} · {service.turnaround}
                        </span>
                        <span className={`text-xs font-semibold ${theme.accentText}`}>
                          {service.subDiscipline}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-slate-950">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                      {service.summary}
                    </p>

                    {/* Highlighted Deliverables List */}
                    <ul className="mt-4 space-y-1.5 border-t border-slate-200/75 pt-4 text-sm font-medium text-slate-700">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <CheckCircle2
                            className={`h-3.5 w-3.5 shrink-0 ${theme.accentText}`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Interactive Card Footer Actions */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onRequestServiceQuote([service.title])}
                        aria-label={`Request quote for ${service.title}`}
                        className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${theme.outlineHoverBtn}`}
                      >
                        <span>Request Quote</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleServiceInBundle(service.title)}
                        aria-pressed={isBundled}
                        aria-label={
                          isBundled
                            ? `Remove ${service.title} from quote bundle`
                            : `Add ${service.title} to quote bundle`
                        }
                        className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                          isBundled
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        {isBundled ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSpotlightId(service.id)}
                      aria-label={`Highlight details for ${service.title}`}
                      className={`text-sm font-semibold transition-colors ${
                        isSpotlight
                          ? theme.accentText
                          : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      {isSpotlight ? 'Highlighted' : 'Highlight'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Consultation CTA Band */}
      <section className="relative overflow-hidden border-t border-slate-800 bg-[#0F172A] py-16 text-white">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="services-cta-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#services-cta-grid)" />
        </svg>

        <div className="relative mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-400">Custom Package or Multi-Department Project?</p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Tell us your goals and receive a clear itemized quotation within 24 hours.
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate-300">
              Combine web development, custom ERP/CRM software, brand design, and growth tracking in
              one unified proposal.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onRequestServiceQuote(selectedBundle)}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-blue-500"
            >
              <span>Open Quote Builder</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={CONTACT_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-emerald-500/50 bg-emerald-600/20 px-5 py-3 text-[15px] font-semibold text-emerald-200 transition-colors hover:bg-emerald-600 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
