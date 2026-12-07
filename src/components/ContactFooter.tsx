import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/agencyData';

interface ContactFooterProps {
  onOpenQuote: () => void;
}

const FOOTER_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Quick Quote', href: '#quote' },
];

export function ContactFooter({ onOpenQuote }: ContactFooterProps) {
  return (
    <>
      <section id="contact" className="border-b border-white/[0.08] bg-[#0D1322]/55 py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#818CF8]">Direct Contact</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Speak directly with Style Inn.
              </h2>
              <p className="mt-3 text-base text-slate-300">
                Reach us by phone, WhatsApp, or email with your brief and references—we respond
                promptly with clear next steps.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg bg-[#6366F1] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5558E6] lg:self-auto"
            >
              <span>Open Quote Builder</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* 3 Direct Contact Cards */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            <a
              href={CONTACT_INFO.phoneHref}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#111827]/75 p-6 transition-colors duration-150 hover:border-[#6366F1]/60 hover:bg-[#131C30]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#818CF8]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-6">
                <p className="text-xs font-medium text-slate-400">Phone / Call</p>
                <p className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                  {CONTACT_INFO.phoneDisplay}
                </p>
                <p className="mt-1 text-xs text-slate-400">Direct studio consultation line</p>
              </div>
            </a>

            <a
              href={CONTACT_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#111827]/75 p-6 transition-colors duration-150 hover:border-[#F59E0B]/60 hover:bg-[#131C30]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#F59E0B]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-6">
                <p className="text-xs font-medium text-slate-400">WhatsApp</p>
                <p className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                  {CONTACT_INFO.phoneDisplay}
                </p>
                <p className="mt-1 text-xs text-slate-400">Share project briefs &amp; references</p>
              </div>
            </a>

            <a
              href={CONTACT_INFO.emailHref}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#111827]/75 p-6 transition-colors duration-150 hover:border-[#6366F1]/60 hover:bg-[#131C30]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#818CF8]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-6">
                <p className="text-xs font-medium text-slate-400">Email</p>
                <p className="mt-1 font-mono text-base font-semibold text-white sm:text-lg">
                  {CONTACT_INFO.email}
                </p>
                <p className="mt-1 text-xs text-slate-400">RFPs, documentation &amp; partnerships</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#080B13] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <a
              href="#top"
              className="font-display text-base font-bold tracking-tight text-white hover:opacity-90"
            >
              Style Inn
            </a>
            <p className="mt-1 text-xs text-slate-400">
              {CONTACT_INFO.domain} · Digital Craft, Creative Design &amp; Smart Business Software
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-slate-400 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Style Inn. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
