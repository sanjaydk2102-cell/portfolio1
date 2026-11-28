import { useState } from 'react';
import { SKILLS, type SkillCategory } from '../data/portfolio';

const FILTER_TABS: { id: SkillCategory; label: string; count: number }[] = [
  { id: 'all', label: 'All Technologies', count: SKILLS.length },
  {
    id: 'programming',
    label: 'Programming',
    count: SKILLS.filter((s) => s.category === 'programming').length,
  },
  {
    id: 'web',
    label: 'Web',
    count: SKILLS.filter((s) => s.category === 'web').length,
  },
];

export function SkillsSection() {
  const [filter, setFilter] = useState<SkillCategory>('all');

  const visibleSkills =
    filter === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === filter);

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="py-20 md:py-24 border-t border-slate-800/60"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wider uppercase text-sky-400">
              Skills
            </p>
            <h2
              id="skills-title"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 text-balance"
            >
              Technologies I work with
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-[#0b1120]/82 backdrop-blur-sm p-1 self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    active
                      ? 'bg-sky-500 text-slate-950 font-semibold'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleSkills.map((skill) => (
            <div
              key={skill.id}
              className="group rounded-2xl border border-slate-800/80 bg-[#0b1120]/82 backdrop-blur-sm p-6 transition-colors duration-200 hover:border-sky-500/50"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 border border-slate-800 font-mono text-sm font-semibold text-sky-400 transition-colors group-hover:bg-sky-500 group-hover:text-slate-950 group-hover:border-sky-500">
                  {skill.glyph}
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {skill.index}
                </span>
              </div>

              <h3 className="mt-5 font-display text-lg font-semibold text-slate-100">
                {skill.name}
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                {skill.category === 'programming' ? 'Language' : 'Frontend'}
                <span aria-hidden="true" className="mx-1.5 text-slate-600">
                  ·
                </span>
                <span className="text-sky-400">{skill.level}</span>
              </p>

              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                {skill.focus}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-slate-400">
          Always learning — expanding depth across programming fundamentals and web engineering through hands-on projects.
        </p>
      </div>
    </section>
  );
}
