import { useState } from 'react';
import { ArrowUpRight, FileText, GraduationCap, Code2, MapPin, Target } from 'lucide-react';
import { HERO_HIGHLIGHTS, PROFILE } from '../data/portfolio';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const [imageLoaded, setImageLoaded] = useState(true);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-sky-400 mb-4">
                {PROFILE.yearOfStudy} <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span> {PROFILE.degreeShort} <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span> Class of {PROFILE.expectedGraduation}
              </p>

              <h1
                id="hero-title"
                className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight text-slate-50 leading-[1.08] text-balance"
              >
                {PROFILE.name}
              </h1>

              <p className="mt-4 font-display text-lg sm:text-xl font-medium text-slate-300">
                {PROFILE.degree}
              </p>

              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-slate-400">
                {PROFILE.headlineIntro}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2.5 rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-sky-400 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  View Resume
                </button>

                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/60 px-5 py-3 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-sky-400/60 hover:text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  Connect With Me
                </button>
              </div>
            </div>

            {/* External Profile Links as clean unboxed typography */}
            <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-sky-400 transition-colors"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-slate-700">·</span>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-sky-400 transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-slate-700">·</span>
              <a
                href={PROFILE.links.certificate}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-sky-400 transition-colors"
              >
                Certificate
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Matching-height Visual Showcase Card */}
          <aside
            aria-label="Quick profile"
            className="lg:col-span-5 relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1120] min-h-[360px] lg:h-full flex flex-col justify-between"
          >
            {/* Atmospheric Background Media Layer with Fallback */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0d1933] via-[#091022] to-[#060913]">
              {imageLoaded && (
                <img
                  src={PROFILE.backgroundImage}
                  alt="Atmospheric architectural backdrop"
                  referrerPolicy="no-referrer"
                  onError={() => setImageLoaded(false)}
                  className="h-full w-full object-cover opacity-50"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060913] via-[#060913]/80 to-[#060913]/40"
              />
            </div>

            {/* Card Top Bar */}
            <div className="relative z-10 p-7 flex items-center justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-sky-500 text-slate-950 font-display text-xl font-extrabold tracking-tight">
                {PROFILE.initials}
              </div>
              <span className="font-mono text-xs text-slate-300 tabular-nums">
                {PROFILE.degreeShort} · {PROFILE.expectedGraduation}
              </span>
            </div>

            {/* Card Bottom Profile Summary */}
            <div className="relative z-10 p-7 pt-10">
              <h2 className="font-display text-xl font-semibold text-slate-50">
                {PROFILE.name}
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                {PROFILE.institution}
              </p>

              <ul className="mt-6 space-y-3 border-t border-slate-700/60 pt-5 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <GraduationCap className="h-4 w-4 mt-0.5 text-sky-400 shrink-0" aria-hidden="true" />
                  <span>{PROFILE.degree}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Code2 className="h-4 w-4 mt-0.5 text-sky-400 shrink-0" aria-hidden="true" />
                  <span>Python, Java, C, C++, HTML, CSS, JavaScript</span>
                </li>
                <li className="flex items-start gap-3">
                  <Target className="h-4 w-4 mt-0.5 text-sky-400 shrink-0" aria-hidden="true" />
                  <span>Focused on {PROFILE.careerGoal}</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-0.5 text-sky-400 shrink-0" aria-hidden="true" />
                  <span>{PROFILE.locationShort}</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        {/* Full-Width 4-Column Summary Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-slate-800/80 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/80">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="py-5 px-4 first:pl-0 last:pr-0">
              <p className="text-xs text-slate-400">{item.label}</p>
              <p className="mt-1.5 font-display text-xl font-semibold text-slate-100 tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
