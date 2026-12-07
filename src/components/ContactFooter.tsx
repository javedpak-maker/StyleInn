import type { MouseEvent } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/agencyData';
import { buildHomeHash, buildServicesHash } from '../utils/navigation';

interface ContactFooterProps {
  onOpenQuote: () => void;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateServices: () => void;
  compactFooterOnly?: boolean;
}

const FOOTER_LINKS = [
  { label: 'Services', type: 'services' as const, sectionId: undefined },
  { label: 'Solutions', type: 'home' as const, sectionId: 'solutions' },
  { label: 'Portfolio', type: 'home' as const, sectionId: 'portfolio' },
  { label: 'Process', type: 'home' as const, sectionId: 'process' },
  { label: 'Quick Quote', type: 'home' as const, sectionId: 'quote' },
];

export function ContactFooter({
  onOpenQuote,
  onNavigateHome,
  onNavigateServices,
  compactFooterOnly = false,
}: ContactFooterProps) {
  const handleFooterLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    link: (typeof FOOTER_LINKS)[number]
  ) => {
    event.preventDefault();
    if (link.type === 'services') {
      onNavigateServices();
    } else {
      onNavigateHome(link.sectionId);
    }
  };

  return (
    <>
      {!compactFooterOnly && (
        <section id="contact" className="bg-white py-20 text-slate-900 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-blue-700">Direct Contact</p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                  Talk to our team directly.
                </h2>
                <p className="mt-3 text-[17px] leading-relaxed text-slate-600">
                  Call, message us on WhatsApp, or email your project brief and references. We reply
                  promptly with clear recommendations and pricing.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg bg-blue-700 px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-blue-800 lg:self-auto"
              >
                <span>Open Quote Builder</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* 3 Color-Coded Corporate Contact Cards */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <a
                href={CONTACT_INFO.phoneHref}
                className="group flex flex-col justify-between rounded-xl border border-blue-200/80 bg-blue-50/40 p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-500 hover:bg-white hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-blue-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-800"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-blue-800">Phone / Call</p>
                  <p className="mt-1 font-mono text-xl font-semibold text-slate-950 tabular-nums">
                    {CONTACT_INFO.phoneDisplay}
                  </p>
                  <p className="mt-1.5 text-base text-slate-600">Direct studio consultation line</p>
                </div>
              </a>

              <a
                href={CONTACT_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-emerald-200/80 bg-emerald-50/45 p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-emerald-600 hover:bg-white hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-700 text-white">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-emerald-600 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-800"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-emerald-800">WhatsApp</p>
                  <p className="mt-1 font-mono text-xl font-semibold text-slate-950 tabular-nums">
                    {CONTACT_INFO.phoneDisplay}
                  </p>
                  <p className="mt-1.5 text-base text-slate-600">Share project briefs &amp; references</p>
                </div>
              </a>

              <a
                href={CONTACT_INFO.emailHref}
                className="group flex flex-col justify-between rounded-xl border border-amber-200/90 bg-amber-50/45 p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-amber-500 hover:bg-white hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-600 text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-amber-600 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-800"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-amber-800">Email</p>
                  <p className="mt-1 font-mono text-lg font-semibold text-slate-950 sm:text-xl">
                    {CONTACT_INFO.email}
                  </p>
                  <p className="mt-1.5 text-base text-slate-600">RFPs, documentation &amp; partnerships</p>
                </div>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Grounded Corporate Navy Footer */}
      <footer className="border-t border-slate-800 bg-[#0F172A] py-12 text-slate-300">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <a
              href="#top"
              onClick={(event) => {
                event.preventDefault();
                onNavigateHome('top');
              }}
              className="font-display text-lg font-extrabold tracking-tight text-white hover:opacity-90"
            >
              Style Inn
            </a>
            <p className="mt-1 text-sm text-slate-400">
              {CONTACT_INFO.domain} · Digital Craft, Creative Design &amp; Smart Business Software
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {FOOTER_LINKS.map((link) => {
              const href =
                link.type === 'services'
                  ? buildServicesHash('All')
                  : buildHomeHash(link.sectionId);
              return (
                <a
                  key={link.label}
                  href={href}
                  onClick={(event) => handleFooterLinkClick(event, link)}
                  className="text-sm font-medium text-slate-300 transition-colors hover:text-amber-400"
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} Style Inn. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
