import { EDUCATION_HISTORY, PROFILE, QUICK_FACTS } from '../data/portfolio';

export function AboutSection() {
  return (
    <>
      {/* About Section */}
      <section id="about" aria-labelledby="about-title" className="py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-wider uppercase text-sky-400">
              About Me
            </p>
            <h2
              id="about-title"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 text-balance"
            >
              Learning, building, and growing
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Narrative */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-800/80 bg-[#0b1120]/82 backdrop-blur-sm p-7 sm:p-9">
              <h3 className="font-display text-xl font-semibold text-slate-100">
                Who I am
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-300">
                {PROFILE.aboutLead}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-400">
                {PROFILE.aboutSecondary}
              </p>
            </div>

            {/* Quick Facts Ledger */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-800/80 bg-[#0b1120]/82 backdrop-blur-sm p-7 sm:p-9">
              <h3 className="font-display text-xl font-semibold text-slate-100">
                Quick facts
              </h3>
              <dl className="mt-5 divide-y divide-slate-800/80">
                {QUICK_FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0 text-sm"
                  >
                    <dt className="text-slate-400">{fact.label}</dt>
                    <dd className="font-medium text-slate-100 text-right tabular-nums">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        aria-labelledby="edu-title"
        className="py-20 md:py-24 border-t border-slate-800/60"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-wider uppercase text-sky-400">
              Education
            </p>
            <h2
              id="edu-title"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 text-balance"
            >
              Academic background
            </h2>
          </div>

          <div className="space-y-6">
            {EDUCATION_HISTORY.map((edu) => (
              <article
                key={edu.institution}
                className="rounded-2xl border border-slate-800/80 bg-[#0b1120]/82 backdrop-blur-sm p-7 sm:p-9"
              >
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-50">
                    {edu.institution}
                  </h3>
                  <span className="font-mono text-xs text-sky-400 tabular-nums shrink-0">
                    {edu.timeline}
                  </span>
                </div>

                <p className="mt-2 text-base font-medium text-slate-200">
                  {edu.degree}
                </p>

                <p className="mt-4 max-w-[70ch] text-sm leading-relaxed text-slate-400">
                  {edu.description}
                </p>

                {/* Unboxed metadata with typographic separators */}
                <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                  {edu.disciplines.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-3">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                      )}
                      <span className="text-slate-300">{item}</span>
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
