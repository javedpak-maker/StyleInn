import { useEffect, useState } from 'react';
import { ArrowUpRight, Globe, Layers, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/agencyData';
import { filterPortfolioByCategory } from '../utils/catalogFilters';

interface PortfolioSectionProps {
  onRequestSimilarProject: (serviceTitle: string) => void;
}

function ProjectVisual({ project, compact = false }: { project: PortfolioItem; compact?: boolean }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.visualType === 'image' && project.image && !imgFailed) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0E1525]">
        <img
          src={project.image}
          alt={`${project.title} — ${project.client}`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F19]/85 via-[#0B0F19]/20 to-transparent"
        />
      </div>
    );
  }

  // Bespoke vector/CSS architectural web platform showcase (zero broken images, also acts as fallback)
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#121A2E] via-[#0E1526] to-[#0B0F19] p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#6366F1]/20 blur-3xl"
      />
      <div className="relative flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
          <Globe className="h-3.5 w-3.5 text-[#818CF8]" aria-hidden="true" />
          <span>harbouradvisory.co.uk</span>
        </div>
        <span className="font-mono text-[11px] text-[#F59E0B] tabular-nums">98 / 100 CWV</span>
      </div>

      <div className="relative my-auto grid grid-cols-12 gap-3 py-4">
        <div className="col-span-7 space-y-2.5">
          <div className="h-2 w-20 rounded bg-[#6366F1]/70" />
          <div className="h-3.5 w-full rounded bg-white/85" />
          <div className="h-3.5 w-4/5 rounded bg-white/75" />
          <div className="h-2 w-11/12 rounded bg-slate-400/35" />
          {!compact && (
            <div className="flex gap-2 pt-2">
              <div className="h-6 w-20 rounded bg-[#6366F1]" />
              <div className="h-6 w-20 rounded border border-white/20" />
            </div>
          )}
        </div>
        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-white/10 bg-[#0B0F19]/75 p-3">
          <div className="flex items-center justify-between">
            <Layers className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
            <span className="font-mono text-[10px] text-slate-400">Cloudflare</span>
          </div>
          <div className="mt-3 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-300">
              <span>Organic Leads</span>
              <span className="text-[#F59E0B]">+115%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded bg-white/10">
              <div className="h-full w-4/5 rounded bg-[#6366F1]" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-slate-400">
        <span>WordPress Custom Theme</span>
        <span className="font-mono tabular-nums">0.6s LCP</span>
      </div>
    </div>
  );
}

export function PortfolioSection({ onRequestSimilarProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const visibleProjects = filterPortfolioByCategory(activeCategory, PORTFOLIO_ITEMS);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="portfolio" className="border-b border-white/[0.08] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#F59E0B]">Selected Work</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Craft proven across storefronts, software, print, and commercial film.
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Explore recent Style Inn builds by discipline and open any project to review
              deliverables, technical stack, and measured results.
            </p>
          </div>
          <p className="shrink-0 font-mono text-xs text-slate-400 tabular-nums">
            {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-6"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] ${
                  isSelected
                    ? 'bg-[#6366F1] text-white'
                    : 'border border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div
          data-testid="portfolio-grid"
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111827]/70 transition-colors duration-150 hover:border-white/25"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08]">
                <ProjectVisual project={project} compact />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <span className="shrink-0 text-[#818CF8]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{project.client}</span>
                    </div>
                    <span className="shrink-0 font-mono tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.summary}</p>
                </div>

                <div className="mt-5 border-t border-white/[0.07] pt-4">
                  <p className="font-mono text-xs font-medium text-[#F59E0B] tabular-nums">
                    {project.metric}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View case study for ${project.title}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#818CF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
                  >
                    <span>View Case Highlights</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Preview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060911]/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#111827] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="text-[#818CF8]">{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.client}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{selectedProject.year}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-[16/9] w-full border-b border-white/10">
              <ProjectVisual project={selectedProject} />
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="portfolio-modal-title"
                className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-2 font-mono text-sm font-medium text-[#F59E0B] tabular-nums">
                {selectedProject.metric}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold text-slate-400">Client Challenge</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400">Execution &amp; Outcome</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {selectedProject.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold text-slate-400">Key Deliverables</h4>
                  <p className="mt-2 text-sm text-slate-200">
                    {selectedProject.deliverables.join(' · ')}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400">Tools &amp; Architecture</h4>
                  <p className="mt-2 font-mono text-xs text-slate-300">
                    {selectedProject.stack.join(' / ')}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const service = selectedProject.relatedService;
                    setSelectedProject(null);
                    onRequestSimilarProject(service);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#6366F1] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5558E6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
                >
                  <span>Request Similar Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
