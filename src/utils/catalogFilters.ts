import {
  PORTFOLIO_ITEMS,
  SERVICES,
  type PortfolioCategory,
  type PortfolioItem,
  type ServiceItem,
  type ServiceTab,
} from '../data/agencyData';

export function filterServicesByTab(
  tab: ServiceTab,
  items: ServiceItem[] = SERVICES
): ServiceItem[] {
  if (tab === 'All') {
    return items;
  }
  return items.filter((service) => service.category === tab);
}

export function filterPortfolioByCategory(
  category: PortfolioCategory,
  items: PortfolioItem[] = PORTFOLIO_ITEMS
): PortfolioItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((project) => project.category === category);
}

export function toggleSelectedService(current: string[], serviceTitle: string): string[] {
  if (current.includes(serviceTitle)) {
    return current.filter((item) => item !== serviceTitle);
  }
  return [...current, serviceTitle];
}
