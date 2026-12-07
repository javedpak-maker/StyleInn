import { SERVICE_TABS, type ServiceTab } from '../data/agencyData';

export type AppPage = 'home' | 'services';

export interface ParsedRoute {
  page: AppPage;
  serviceTab: ServiceTab;
  sectionId: string | null;
}

const VALID_TABS = new Set<string>(SERVICE_TABS);

const TAB_SLUG_MAP: Record<string, ServiceTab> = {
  all: 'All',
  'web-ecommerce': 'Web & E-Commerce',
  'software-apps': 'Software & Web Apps',
  'creative-media': 'Creative & Media',
  'growth-language': 'Growth & Language',
};

const TAB_TO_SLUG: Record<ServiceTab, string> = {
  All: 'all',
  'Web & E-Commerce': 'web-ecommerce',
  'Software & Web Apps': 'software-apps',
  'Creative & Media': 'creative-media',
  'Growth & Language': 'growth-language',
};

export function getSlugForServiceTab(tab: ServiceTab): string {
  return TAB_TO_SLUG[tab] ?? 'all';
}

export function parseRouteFromHash(hash: string): ParsedRoute {
  const cleaned = (hash || '').replace(/^#/, '').trim();

  if (!cleaned || cleaned === '/' || cleaned === 'top') {
    return { page: 'home', serviceTab: 'All', sectionId: null };
  }

  if (cleaned === '/services' || cleaned === 'services' || cleaned.startsWith('/services?')) {
    const queryIndex = cleaned.indexOf('?');
    let serviceTab: ServiceTab = 'All';

    if (queryIndex !== -1) {
      const params = new URLSearchParams(cleaned.slice(queryIndex + 1));
      const rawTab = params.get('tab') ?? '';
      if (TAB_SLUG_MAP[rawTab]) {
        serviceTab = TAB_SLUG_MAP[rawTab];
      } else if (VALID_TABS.has(rawTab)) {
        serviceTab = rawTab as ServiceTab;
      }
    }

    return { page: 'services', serviceTab, sectionId: null };
  }

  const sectionId = cleaned.replace(/^\/+/, '');
  return {
    page: 'home',
    serviceTab: 'All',
    sectionId: sectionId || null,
  };
}

export function buildServicesHash(tab: ServiceTab = 'All'): string {
  if (tab === 'All') {
    return '#/services';
  }
  return `#/services?tab=${encodeURIComponent(getSlugForServiceTab(tab))}`;
}

export function buildHomeHash(sectionId?: string): string {
  if (!sectionId || sectionId === 'top') {
    return '#top';
  }
  return `#${sectionId.replace(/^#/, '')}`;
}
