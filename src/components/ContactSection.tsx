import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleComposeSubmit = (e: FormEvent) => {
    e.preventDefault();
    const finalSubject = subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`;
    const bodyLines = [
      senderName.trim() ? `Hi Dillip, I am ${senderName.trim()}.` : 'Hi Dillip,',
      '',
      message.trim(),
    ].join('\n');

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoUrl;
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 4000);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="py-20 md:py-24 border-t border-slate-800/60"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wider uppercase text-sky-400">
            Connect
          </p>
          <h2
            id="contact-title"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 text-balance"
          >
            Let&apos;s connect
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Open to student collaborations, hackathon teams, and software engineering opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-5">
            {/* Email Card */}
            <div className="rounded-2xl border border-slate-800/80 bg-[#0b1120]/82 backdrop-blur-sm p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 border border-slate-800 text-sky-400">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-slate-100">
                      Email
                    </h3>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm text-slate-300 hover:text-sky-400 transition-colors break-all"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-sky-500/60 hover:text-white cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social & Profiles Card */}
            <div className="rounded-2xl border border-slate-800/80 bg-[#0b1120]/82 backdrop-blur-sm p-6">
              <h3 className="font-display text-base font-semibold text-slate-100">
                Profiles &amp; Credentials
              </h3>
              <ul className="mt-4 divide-y divide-slate-800/80 text-sm">
                <li className="py-2.5 first:pt-0">
                  <a
                    href={PROFILE.links.linkedinClean}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-slate-300 hover:text-sky-400 transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  </a>
                </li>
                <li className="py-2.5">
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-slate-300 hover:text-sky-400 transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  </a>
                </li>
                <li className="py-2.5 last:pb-0">
                  <a
                    href={PROFILE.links.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-slate-300 hover:text-sky-400 transition-colors"
                  >
                    <span>Verified Certificate</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Location Card */}
            <div className="rounded-2xl border border-slate-800/80 bg-[#0b1120]/82 backdrop-blur-sm p-6 flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 border border-slate-800 text-sky-400 shrink-0">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-slate-100">
                  Location
                </h3>
                <address className="mt-1 not-italic text-sm text-slate-400">
                  {PROFILE.locationFull}
                </address>
              </div>
            </div>
          </div>

          {/* Interactive Message Composer */}
          <form
            onSubmit={handleComposeSubmit}
            className="lg:col-span-7 rounded-2xl border border-slate-800/80 bg-[#0b1120]/82 backdrop-blur-sm p-7 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display text-xl font-semibold text-slate-100">
                Send a message
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Draft an email directly to {PROFILE.email} using your default mail client.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Sharma"
                    className="w-full rounded-lg border border-slate-800 bg-[#060913] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Hackathon collaboration / Internship"
                    className="w-full rounded-lg border border-slate-800 bg-[#060913] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your note here..."
                  className="w-full rounded-lg border border-slate-800 bg-[#060913] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 resize-y"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Open in Mail App
              </button>

              {submittedNotice && (
                <p role="status" className="text-xs font-medium text-sky-400">
                  Mail draft opened for {PROFILE.email}.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
