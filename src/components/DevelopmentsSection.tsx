import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, X } from 'lucide-react';
import {
  DEVELOPMENT_PROJECTS,
  DevelopmentProject,
  ProjectStage,
} from '../data/developments';
import { ArchitecturalImage } from './ArchitecturalImage';

interface DevelopmentsSectionProps {
  onRequestDossier: (projectName: string) => void;
}

const FILTER_OPTIONS: ('All Projects' | ProjectStage)[] = [
  'All Projects',
  'Pre-Sale',
  'In Construction',
  'Completed',
];

export function DevelopmentsSection({ onRequestDossier }: DevelopmentsSectionProps) {
  const [stageFilter, setStageFilter] = useState<'All Projects' | ProjectStage>('All Projects');
  const [selectedProject, setSelectedProject] = useState<DevelopmentProject | null>(null);

  const visibleProjects =
    stageFilter === 'All Projects'
      ? DEVELOPMENT_PROJECTS
      : DEVELOPMENT_PROJECTS.filter((p) => p.stage === stageFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="developments" className="py-16 lg:py-24 border-b border-zinc-200 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-2">
              Active &amp; Delivered Portfolio
            </p>
            <h2
              className="font-serif font-medium text-[#141716] tracking-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              Selected urban and coastal developments
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter developments by stage"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1F3F1] border border-zinc-200 self-start"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = stageFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStageFilter(option)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1B4332] text-white'
                      : 'text-zinc-600 hover:text-[#141716]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProjects.map((project, index) => {
            const isHeroSpan =
              stageFilter === 'All Projects' && index === 0 && visibleProjects.length >= 3;

            return (
              <article
                key={project.id}
                className={`group border border-zinc-200 bg-[#F8F9F8] flex flex-col justify-between transition-colors duration-150 hover:border-zinc-400 ${
                  isHeroSpan ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div
                    className={`w-full overflow-hidden border-b border-zinc-200 ${
                      isHeroSpan ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ArchitecturalImage
                      src={project.image}
                      alt={`${project.name} in ${project.location}`}
                      title={project.name}
                      className="w-full h-full group-hover:scale-[1.015] transition-transform duration-300"
                    />
                  </div>

                  <div className="p-6 lg:p-7">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-500 mb-3">
                      <span className="font-medium text-[#1B4332]">{project.stage}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.completion}</span>
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-[#141716] tracking-tight mb-2.5">
                      {project.name}
                    </h3>

                    <p className="text-sm text-zinc-600 leading-relaxed mb-5 max-w-[60ch]">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 lg:px-7 pb-6 pt-4 border-t border-zinc-200/80 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-5 text-xs text-zinc-600">
                    <div>
                      <span className="block text-zinc-400">Valuation</span>
                      <span className="font-mono font-medium text-[#141716] tabular-nums">
                        {project.gdv}
                      </span>
                    </div>
                    <div>
                      <span className="block text-zinc-400">Scale</span>
                      <span className="font-mono font-medium text-[#141716] tabular-nums">
                        {project.totalUnits} Units
                      </span>
                    </div>
                    <div className="hidden sm:block">
                      <span className="block text-zinc-400">GFA</span>
                      <span className="font-mono font-medium text-[#141716] tabular-nums">
                        {project.grossAreaSqFt}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4332] hover:text-[#143326] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
                  >
                    <span>View Dossier</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Development Dossier Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white border border-zinc-300 w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white border-b border-zinc-200 px-6 py-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs text-zinc-500 truncate">
                  {selectedProject.stage} · {selectedProject.location} · {selectedProject.assetClass}
                </p>
                <h3
                  id="dossier-title"
                  className="font-serif text-2xl font-medium text-[#141716] truncate"
                >
                  {selectedProject.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project dossier"
                className="w-10 h-10 inline-flex items-center justify-center border border-zinc-200 text-zinc-700 hover:bg-zinc-100 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 lg:p-8 space-y-8">
              <div className="aspect-[16/9] w-full border border-zinc-200">
                <ArchitecturalImage
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  title={selectedProject.name}
                  className="w-full h-full"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-5 border-y border-zinc-200">
                <div>
                  <p className="text-xs text-zinc-500 mb-1">Gross Dev. Value</p>
                  <p className="font-mono text-base font-medium text-[#141716] tabular-nums">
                    {selectedProject.gdv}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 mb-1">Total Area</p>
                  <p className="font-mono text-base font-medium text-[#141716] tabular-nums">
                    {selectedProject.grossAreaSqFt}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 mb-1">Residences</p>
                  <p className="font-mono text-base font-medium text-[#141716] tabular-nums">
                    {selectedProject.totalUnits} Units
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 mb-1">Delivery Target</p>
                  <p className="font-mono text-base font-medium text-[#141716] tabular-nums">
                    {selectedProject.completion}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-[#141716]">
                    Architectural Overview
                  </h4>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {selectedProject.summary}
                  </p>
                  <div className="pt-2 space-y-1 text-xs text-zinc-500">
                    <p>
                      <span className="font-medium text-zinc-700">Design Architect:</span>{' '}
                      {selectedProject.architect}
                    </p>
                    <p>
                      <span className="font-medium text-zinc-700">Envelope &amp; ESG:</span>{' '}
                      {selectedProject.sustainability}
                    </p>
                  </div>
                  <ul className="pt-2 space-y-2 text-sm text-zinc-700">
                    {selectedProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-[#1B4332] font-mono text-xs mt-1">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[#141716] mb-4">
                    Construction &amp; Entitlement Schedule
                  </h4>
                  <div className="space-y-4">
                    {selectedProject.milestones.map((m) => (
                      <div
                        key={m.phase}
                        className="pb-4 border-b border-zinc-200/80 last:border-b-0 last:pb-0 flex items-start gap-3"
                      >
                        {m.completed ? (
                          <CheckCircle2
                            className="w-4 h-4 text-[#1B4332] mt-0.5 shrink-0"
                            aria-label="Completed"
                          />
                        ) : (
                          <Clock
                            className="w-4 h-4 text-zinc-400 mt-0.5 shrink-0"
                            aria-label="Scheduled"
                          />
                        )}
                        <div>
                          <div className="flex flex-wrap items-baseline gap-x-2 text-xs text-zinc-500 mb-0.5">
                            <span className="font-mono tabular-nums">{m.date}</span>
                          </div>
                          <p className="text-sm font-medium text-[#141716]">{m.phase}</p>
                          <p className="text-xs text-zinc-600 mt-0.5 leading-relaxed">
                            {m.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-zinc-500">
                  Offering memoranda and private hard-hat site tours available by appointment.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedProject.name;
                    setSelectedProject(null);
                    onRequestDossier(name);
                  }}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-[#1B4332] hover:bg-[#143326] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Request Offering Dossier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
