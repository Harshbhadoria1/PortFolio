import { ExternalLink, Eye, Github } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  PROJECTS_DATA,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';

interface FeaturedProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'data-ml', label: 'Machine Learning' },
  { id: 'data-engineering', label: 'Data Warehousing' },
  { id: 'fullstack', label: 'Web & Full Stack' },
];

export function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const filteredProjects = filterProjects(PROJECTS_DATA, activeFilter);

  return (
    <section id="projects" className="section-cv relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 2xl:max-w-[1440px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs text-emerald-300">Featured Projects</p>
            <h2 className="font-hero mt-2 text-[1.85rem] font-bold leading-[1.2] text-white text-balance sm:text-4xl lg:text-[2.65rem]">
              Data pipelines,{' '}
              <span className="font-editorial shimmer-text text-[2.2rem] font-normal italic sm:text-[2.95rem]">
                ML models
              </span>{' '}
              &amp; production builds.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Inspect architecture pipelines inside any project card or jump straight to the GitHub repository.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter Featured Projects"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-slate-950/80 p-1"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-slate-950' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-emerald-400 to-sky-400 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {filteredProjects.map((project) => {
            const isHeroBento = project.featuredWide && activeFilter === 'all';
            return (
              <article
                key={project.id}
                className={`glass-surface glass-surface-hover sheen-card group flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-7 ${
                  isHeroBento ? 'lg:col-span-12 lg:grid lg:grid-cols-12 lg:gap-8' : 'lg:col-span-4'
                }`}
              >
                <div className={`flex flex-1 flex-col justify-between ${isHeroBento ? 'lg:col-span-7' : ''}`}>
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-xs text-slate-400">
                        {project.timeframe} <span aria-hidden="true">·</span> {project.teamLabel}
                      </p>
                      <span className="font-mono text-[11px] font-medium text-emerald-300">
                        {project.impactMetric}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-sky-300">{project.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                    {!isHeroBento && (
                      <div className="mt-4 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-slate-300">
                        {project.architectureFlow.map((node, i) => (
                          <span key={node} className="inline-flex items-center gap-1.5">
                            <span className="rounded-lg border border-white/10 bg-slate-950/70 px-2 py-1">
                              {node}
                            </span>
                            {i < project.architectureFlow.length - 1 && (
                              <span aria-hidden="true" className="text-emerald-400">→</span>
                            )}
                          </span>
                        ))}
                      </div>
                    )}

                    <p className="mt-4 font-mono text-xs text-slate-400">
                      {project.stack.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-all hover:scale-[1.02] hover:bg-white/20 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                      View Project
                    </button>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition-all hover:scale-[1.02] hover:border-emerald-300/45 hover:text-white active:scale-[0.97] whitespace-nowrap shrink-0"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub Repo
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-sky-400 px-4 py-2 text-xs font-bold text-slate-950 transition-all hover:scale-[1.02] hover:opacity-95 active:scale-[0.97] whitespace-nowrap shrink-0"
                      >
                        Live Demo
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {isHeroBento && (
                  <div className="mt-6 flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-950/75 p-5 lg:col-span-5 lg:mt-0">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                        Pipeline Architecture
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {project.architectureFlow.map((node, idx) => (
                          <div
                            key={node}
                            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-xs text-slate-200"
                          >
                            <span className="text-[10px] font-bold text-sky-400">
                              0{idx + 1}
                            </span>
                            <span className="truncate">{node}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs leading-relaxed text-slate-300">
                      {project.highlights.slice(0, 2).map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
