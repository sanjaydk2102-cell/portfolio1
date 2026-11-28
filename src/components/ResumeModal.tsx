import { useEffect, useState } from 'react';
import { Check, Copy, Printer, X } from 'lucide-react';
import { EDUCATION_HISTORY, PROFILE, PROJECTS, SKILLS } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm print:static print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="print-only-sheet w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar (hidden when printing) */}
        <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-800 bg-[#0b1120]/95 px-6 py-4 backdrop-blur-md">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-base font-semibold text-slate-100"
            >
              Curriculum Vitae — {PROFILE.name}
            </h2>
            <p className="text-xs text-slate-400">
              {PROFILE.degree} · Expected {PROFILE.expectedGraduation}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 hover:border-sky-400 cursor-pointer whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:text-white cursor-pointer shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div className="p-6 sm:p-10 space-y-7">
          <div className="border-b border-slate-800 pb-6 print:border-slate-300">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-50 print:text-slate-900">
              {PROFILE.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-sky-400 print:text-sky-700">
              {PROFILE.degree} ({PROFILE.yearOfStudy})
            </p>
            <p className="mt-2 text-xs text-slate-400 print:text-slate-600">
              {PROFILE.locationFull} · {PROFILE.email} · GitHub: github.com/sanjaydk2102-cell
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 print:text-slate-600">
              Objective
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 print:text-slate-800">
              {PROFILE.headlineIntro}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 print:text-slate-600">
              Education
            </h4>
            {EDUCATION_HISTORY.map((edu) => (
              <div key={edu.institution} className="mt-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold text-sm text-slate-100 print:text-slate-900">
                    {edu.institution}
                  </p>
                  <span className="font-mono text-xs text-slate-400 print:text-slate-600 tabular-nums">
                    {edu.timeline}
                  </span>
                </div>
                <p className="text-sm text-slate-300 print:text-slate-700">{edu.degree}</p>
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 print:text-slate-600">
              Technical Skills
            </h4>
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              {SKILLS.map((skill) => (
                <div
                  key={skill.id}
                  className="flex items-center justify-between border-b border-slate-800/70 py-1.5 print:border-slate-200"
                >
                  <span className="font-medium text-slate-100 print:text-slate-900">
                    {skill.name}
                  </span>
                  <span className="text-xs text-slate-400 print:text-slate-600">
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 print:text-slate-600">
              Hackathons &amp; Projects
            </h4>
            <div className="mt-3 space-y-4">
              {PROJECTS.map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-sm text-slate-100 print:text-slate-900">
                      {project.title}
                    </p>
                    <span className="font-mono text-xs text-slate-400 print:text-slate-600 tabular-nums">
                      {project.kind} · {project.year}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-300 print:text-slate-700">
                    {project.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4 print:border-slate-300 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400 print:text-slate-600">
            <span>Languages: {PROFILE.languages.join(', ')}</span>
            <span>Career Focus: {PROFILE.careerGoal}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
