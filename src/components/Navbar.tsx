import { useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppPage } from '../utils/navigation';
import { buildHomeHash, buildServicesHash } from '../utils/navigation';

interface NavbarProps {
  currentPage: AppPage;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateServices: () => void;
  onOpenQuote: (services?: string[]) => void;
}

const NAV_LINKS = [
  { label: 'Services', type: 'services' as const, sectionId: undefined },
  { label: 'Solutions', type: 'home' as const, sectionId: 'solutions' },
  { label: 'Portfolio', type: 'home' as const, sectionId: 'portfolio' },
  { label: 'Process', type: 'home' as const, sectionId: 'process' },
  { label: 'Contact', type: 'home' as const, sectionId: 'contact' },
];

export function Navbar({
  currentPage,
  onNavigateHome,
  onNavigateServices,
  onOpenQuote,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    link: (typeof NAV_LINKS)[number]
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    if (link.type === 'services') {
      onNavigateServices();
    } else {
      onNavigateHome(link.sectionId);
    }
  };

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigateHome('top');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Corporate Brand Wordmark with Royal Blue + Amber Geometric Mark */}
        <a
          href="#top"
          onClick={handleBrandClick}
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-xl font-extrabold tracking-tight text-slate-900 transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          <span
            aria-hidden="true"
            className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-700 to-indigo-800 text-xs font-extrabold tracking-normal text-white shadow-xs"
          >
            SI
            <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-sm bg-amber-400 ring-2 ring-white" />
          </span>
          <span>Style Inn</span>
        </a>

        {/* Zone 2: 5 Clean Single-Line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const isActiveServices = link.type === 'services' && currentPage === 'services';
            const href =
              link.type === 'services'
                ? buildServicesHash('All')
                : buildHomeHash(link.sectionId);
            return (
              <a
                key={link.label}
                href={href}
                aria-current={isActiveServices ? 'page' : undefined}
                onClick={(event) => handleLinkClick(event, link)}
                className={`relative shrink-0 whitespace-nowrap py-1 text-[15px] font-medium transition-colors duration-150 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-blue-700 after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 ${
                  isActiveServices
                    ? 'font-semibold text-blue-700 after:scale-x-100'
                    : 'text-slate-700 after:scale-x-0 hover:text-blue-700 hover:after:scale-x-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Corporate Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-blue-700 px-5 py-2.5 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:inline-flex"
          >
            Get a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActiveServices = link.type === 'services' && currentPage === 'services';
              const href =
                link.type === 'services'
                  ? buildServicesHash('All')
                  : buildHomeHash(link.sectionId);
              return (
                <a
                  key={link.label}
                  href={href}
                  aria-current={isActiveServices ? 'page' : undefined}
                  onClick={(event) => handleLinkClick(event, link)}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    isActiveServices
                      ? 'bg-blue-50 font-semibold text-blue-800'
                      : 'text-slate-700 hover:bg-blue-50 hover:text-blue-800'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="mt-3 w-full rounded-lg bg-blue-700 px-4 py-3 text-center text-base font-semibold text-white transition-colors hover:bg-blue-800"
            >
              Get a Quote
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
