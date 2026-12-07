import { ArrowRight, Building2, Layers, ShoppingBag } from 'lucide-react';
import { SOLUTION_PILLARS } from '../data/agencyData';

interface SolutionsSectionProps {
  onSelectSolutionStack: (services: string[]) => void;
}

const PILLAR_STYLES = [
  {
    icon: ShoppingBag,
    topBorder: 'border-t-blue-500',
    iconClass: 'bg-blue-500/15 text-blue-300 border-blue-400/30',
    metricColor: 'text-blue-300',
    ctaClass: 'bg-blue-600 text-white hover:bg-blue-500',
  },
  {
    icon: Layers,
    topBorder: 'border-t-teal-400',
    iconClass: 'bg-teal-500/15 text-teal-300 border-teal-400/30',
    metricColor: 'text-teal-300',
    ctaClass: 'bg-teal-600 text-white hover:bg-teal-500',
  },
  {
    icon: Building2,
    topBorder: 'border-t-amber-400',
    iconClass: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
    metricColor: 'text-amber-300',
    ctaClass: 'bg-amber-500 text-slate-950 hover:bg-amber-400',
  },
];

export function SolutionsSection({ onSelectSolutionStack }: SolutionsSectionProps) {
  return (
    <section
      id="solutions"
      className="relative overflow-hidden bg-[#0F172A] py-20 text-white lg:py-24"
    >
      {/* Subtle geometric blueprint grid graphic */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.03]"
        fill="none"
      >
        <defs>
          <pattern id="solutions-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#solutions-grid)" />
      </svg>

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-amber-400">Integrated Solutions</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            One accountable partner instead of four separate vendors.
          </h2>
          <p className="mt-3 text-[17px] leading-relaxed text-slate-300">
            Many clients come to us needing software, branding, and marketing to work together from
            day one. Choose a combined solution below to request a single joined-up quotation.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SOLUTION_PILLARS.map((pillar, idx) => {
            const style = PILLAR_STYLES[idx % PILLAR_STYLES.length];
            const Icon = style.icon;
            return (
              <article
                key={pillar.id}
                className={`flex flex-col justify-between rounded-xl border border-slate-700/80 border-t-4 ${style.topBorder} bg-[#162238]/95 p-6 transition-colors duration-150 hover:border-slate-500`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${style.iconClass}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-slate-300">{pillar.audience}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white">{pillar.title}</h3>

                  <p className="mt-2.5 text-base leading-relaxed text-slate-300">
                    {pillar.description}
                  </p>

                  <div className="mt-5 border-t border-slate-700/80 pt-4">
                    <p className="text-sm font-semibold text-slate-400">What is included</p>
                    <ul className="mt-2.5 space-y-2 text-[15px] text-slate-100">
                      {pillar.includedServices.map((item) => (
                        <li key={item} className="leading-snug">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex items-end justify-between gap-4 border-t border-slate-700/80 pt-5">
                  <div>
                    <p className="text-sm text-slate-400">{pillar.metricLabel}</p>
                    <p
                      className={`font-mono text-base font-semibold tabular-nums ${style.metricColor}`}
                    >
                      {pillar.metricValue}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectSolutionStack(pillar.includedServices)}
                    aria-label={`Quote ${pillar.title}`}
                    className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${style.ctaClass}`}
                  >
                    <span>Quote Package</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
