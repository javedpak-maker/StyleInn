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

function getCategoryAccent(category: PortfolioItem['category']) {
  switch (category) {
    case 'E-Commerce':
      return { text: 'text-blue-700', metric: 'text-blue-800' };
    case 'Software/CRM':
      return { text: 'text-teal-700', metric: 'text-teal-800' };
    case 'Graphic & Product Design':
      return { text: 'text-amber-700', metric: 'text-amber-800' };
    case 'Video':
      return { text: 'text-rose-700', metric: 'text-rose-800' };
    case 'Websites':
      return { text: 'text-indigo-700', metric: 'text-indigo-800' };
  }
}

function ProjectVisual({ project, compact = false }: { project: PortfolioItem; compact?: boolean }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.visualType === 'image' && project.image && !imgFailed) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-slate-900">
        <img
          src={project.image}
          alt={`${project.title} — ${project.client}`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  // Clean corporate web platform graphic preview (zero broken images, also acts as fallback)
  return (
    <div className="flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0F244A] via-[#162C54] to-[#0F172A] p-5 text-white">
      <div className="flex items-center justify-between border-b border-blue-400/20 pb-3">
        <div className="flex items-center gap-2 font-mono text-xs text-blue-100">
          <Globe className="h-4 w-4 text-amber-400" aria-hidden="true" />
          <span>harbouradvisory.co.uk</span>
        </div>
        <span className="font-mono text-xs text-amber-400 tabular-nums">98 / 100 CWV</span>
      </div>

      <div className="my-auto grid grid-cols-12 gap-3 py-4">
        <div className="col-span-7 space-y-2.5">
          <div className="h-2 w-20 rounded bg-amber-400" />
          <div className="h-3.5 w-full rounded bg-white/90" />
          <div className="h-3.5 w-4/5 rounded bg-white/75" />
          <div className="h-2 w-11/12 rounded bg-blue-200/40" />
          {!compact && (
            <div className="flex gap-2 pt-2">
              <div className="h-6 w-20 rounded bg-blue-500" />
              <div className="h-6 w-20 rounded border border-blue-300/40" />
            </div>
          )}
        </div>
        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-blue-400/25 bg-[#0B1730]/85 p-3">
          <div className="flex items-center justify-between">
            <Layers className="h-4 w-4 text-teal-400" aria-hidden="true" />
            <span className="font-mono text-[11px] text-blue-200">Cloudflare</span>
          </div>
          <div className="mt-3 space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[11px] text-blue-100">
              <span>Organic Leads</span>
              <span className="text-amber-400">+115%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded bg-blue-950">
              <div className="h-full w-4/5 rounded bg-gradient-to-r from-blue-400 to-teal-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-blue-400/20 pt-2.5 text-xs text-blue-200">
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
    <section
      id="portfolio"
      className="border-b border-slate-200 bg-[#F4F6FA] py-20 text-slate-900 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700">Selected Work</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Recent work for businesses across retail, industry, and services.
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-slate-600">
              Filter by project type and click any case study to review the challenge, deliverables,
              and measurable results.
            </p>
          </div>
          <p className="shrink-0 font-mono text-sm text-slate-500 tabular-nums">
            {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="mt-8 flex flex-wrap items-center gap-2.5 border-b border-slate-200 pb-6"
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
                className={`shrink-0 whitespace-nowrap rounded-lg px-4 py-2.5 text-[15px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                  isSelected
                    ? 'bg-blue-700 text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-900'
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
          {visibleProjects.map((project) => {
            const accent = getCategoryAccent(project.category);
            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-150 hover:border-blue-200 hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-100">
                  <ProjectVisual project={project} compact />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-sm text-slate-500">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <span className={`shrink-0 font-semibold ${accent.text}`}>
                          {project.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{project.client}</span>
                      </div>
                      <span className="shrink-0 font-mono text-xs tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-slate-950">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <p className={`font-mono text-sm font-medium tabular-nums ${accent.metric}`}>
                      {project.metric}
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`View case study for ${project.title}`}
                      className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-blue-700 transition-colors hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      <span>View Case Highlights</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Case Study Preview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <span className="font-semibold text-blue-700">{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.client}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-xs tabular-nums">{selectedProject.year}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-[16/9] w-full border-b border-slate-200">
              <ProjectVisual project={selectedProject} />
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="portfolio-modal-title"
                className="font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-2 font-mono text-sm font-semibold text-amber-700 tabular-nums">
                {selectedProject.metric}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-sm font-semibold text-slate-500">Client Challenge</h4>
                  <p className="mt-2 text-base leading-relaxed text-slate-700">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-500">What We Delivered</h4>
                  <p className="mt-2 text-base leading-relaxed text-slate-700">
                    {selectedProject.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-sm font-semibold text-slate-500">Key Deliverables</h4>
                  <p className="mt-2 text-base text-slate-800">
                    {selectedProject.deliverables.join(' · ')}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-500">Tools &amp; Stack</h4>
                  <p className="mt-2 font-mono text-sm text-slate-600">
                    {selectedProject.stack.join(' / ')}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-6">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-[15px] font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950"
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
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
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
