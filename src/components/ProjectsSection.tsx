import { ArrowUpRight, Compass } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="py-20 md:py-24 border-t border-slate-800/60"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wider uppercase text-sky-400">
            Hackathons &amp; Projects
          </p>
          <h2
            id="projects-title"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 text-balance"
          >
            Hands-on experience
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Team projects and competitions that shaped how I design, build, and present solutions.
          </p>
        </div>

        {/* 2-Column Project Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group text-left rounded-2xl border border-slate-800/80 bg-[#0b1120]/82 backdrop-blur-sm p-7 sm:p-8 transition-colors duration-200 hover:border-sky-500/50 cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-sky-400 tabular-nums">
                    {project.kind}
                    <span aria-hidden="true" className="mx-1.5 text-slate-600">
                      ·
                    </span>
                    {project.year}
                  </span>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {project.index}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl sm:text-2xl font-semibold text-slate-50 group-hover:text-sky-300 transition-colors">
                  {project.title}
                </h3>

                <p className="mt-1.5 text-xs font-medium text-slate-400">
                  {project.teamOrEvent}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-slate-800/80 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-400 truncate">
                  {project.focusAreas.slice(0, 3).join(' · ')}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 shrink-0">
                  View details
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Career Focus & Certificate Strip */}
        <div className="mt-8 rounded-2xl border border-slate-800/80 bg-[#0b1120]/82 backdrop-blur-sm p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 border border-slate-800 text-sky-400 shrink-0">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-slate-100">
                Career interest: {PROFILE.careerGoal}
              </h3>
              <p className="mt-1.5 max-w-[64ch] text-sm leading-relaxed text-slate-400">
                Focused on building strong fundamentals and real project experience to grow into a software engineer.
              </p>
            </div>
          </div>

          <a
            href={PROFILE.links.certificate}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-xs font-semibold text-slate-100 transition-colors hover:border-sky-400 hover:text-sky-300 whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            View Certificate
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
