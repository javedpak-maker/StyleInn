import { ArrowRight } from 'lucide-react';
import { SOLUTION_PILLARS } from '../data/agencyData';

interface SolutionsSectionProps {
  onSelectSolutionStack: (services: string[]) => void;
}

export function SolutionsSection({ onSelectSolutionStack }: SolutionsSectionProps) {
  return (
    <section id="solutions" className="border-b border-white/[0.08] bg-[#0D1322]/55 py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#818CF8]">Integrated Business Solutions</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Combine software, creative studio, and growth into one cohesive delivery.
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Instead of coordinating four separate vendors, pick an integrated solution stack tailored
            to your stage of growth.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SOLUTION_PILLARS.map((pillar, idx) => (
            <article
              key={pillar.id}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#111827]/75 p-6 transition-colors duration-150 hover:border-white/20"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="font-mono text-[#F59E0B] tabular-nums">0{idx + 1}</span>
                  <span>{pillar.audience}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {pillar.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {pillar.description}
                </p>

                <div className="mt-5 border-t border-white/[0.07] pt-4">
                  <p className="text-xs font-medium text-slate-400">Included deliverables</p>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-200">
                    {pillar.includedServices.map((item) => (
                      <li key={item} className="leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/[0.08] pt-5">
                <div>
                  <p className="text-xs text-slate-400">{pillar.metricLabel}</p>
                  <p className="font-mono text-base font-semibold text-white tabular-nums">
                    {pillar.metricValue}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectSolutionStack(pillar.includedServices)}
                  aria-label={`Quote ${pillar.title}`}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#6366F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
                >
                  <span>Quote This Stack</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
