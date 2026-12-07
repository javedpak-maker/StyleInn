import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_TABS, SERVICES, type ServiceTab } from '../data/agencyData';
import { filterServicesByTab } from '../utils/catalogFilters';

interface ServicesExplorerProps {
  onRequestServiceQuote: (serviceTitle: string) => void;
}

export function ServicesExplorer({ onRequestServiceQuote }: ServicesExplorerProps) {
  const [activeTab, setActiveTab] = useState<ServiceTab>('All');
  const visibleServices = filterServicesByTab(activeTab, SERVICES);

  return (
    <section id="services" className="border-b border-white/[0.08] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#F59E0B]">Capabilities &amp; Services</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Nineteen specialized services, engineered under one studio team.
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Filter by discipline to explore our web, software, creative print, studio media, and
              growth capabilities—or request a tailored quotation directly from any card.
            </p>
          </div>
          <p className="shrink-0 font-mono text-xs text-slate-400 tabular-nums">
            Showing {visibleServices.length} of {SERVICES.length} services
          </p>
        </div>

        {/* Interactive 5-Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-6"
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
                className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] ${
                  isSelected
                    ? 'bg-[#6366F1] text-white'
                    : 'border border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isSelected ? 'text-indigo-100' : 'text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Bento Grid */}
        <div
          data-testid="services-grid"
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleServices.map((service) => {
            const spanClass =
              activeTab === 'All' && service.featured ? 'lg:col-span-2' : 'lg:col-span-1';

            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#111827]/65 p-6 backdrop-blur-sm transition-colors duration-150 hover:border-white/20 hover:bg-[#131C30]/85 ${spanClass}`}
              >
                <div>
                  {/* Clean unboxed metadata top row */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span
                      className={`font-mono font-medium tabular-nums ${
                        service.accent === 'gold' ? 'text-[#F59E0B]' : 'text-[#818CF8]'
                      }`}
                    >
                      {service.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{service.subDiscipline}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{service.turnaround}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{service.summary}</p>
                </div>

                {/* Deliverables + Direct Quote CTA */}
                <div className="mt-6 border-t border-white/[0.07] pt-4">
                  <p className="text-xs text-slate-400">
                    {service.deliverables.join(' · ')}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onRequestServiceQuote(service.title)}
                      aria-label={`Request quote for ${service.title}`}
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:border-[#6366F1] hover:bg-[#6366F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
                    >
                      <span>Request Quote</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
