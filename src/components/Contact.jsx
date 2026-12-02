import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { personal, contact } = portfolioData;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t border-slate-800/70 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
          Contact
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Let&apos;s connect
        </h2>

        <div className="mt-8 flex flex-col justify-between gap-6 rounded-3xl border border-slate-800/90 bg-gradient-to-br from-slate-900/90 to-slate-900/50 p-6 shadow-xl shadow-black/20 backdrop-blur-sm sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
              I&apos;m open to software developer roles working with Java, Spring Boot,
              Microservices, and React.js. Feel free to reach out by email or phone.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-6 text-sm text-slate-300">
              <a
                href={`tel:${contact.phone}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-emerald-400"
              >
                <Phone className="h-4 w-4 text-emerald-400" />
                {contact.phone}
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-emerald-400"
              >
                <Linkedin className="h-4 w-4 text-emerald-400" />
                LinkedIn
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-emerald-400"
              >
                <Github className="h-4 w-4 text-emerald-400" />
                GitHub
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all duration-200 hover:brightness-105"
            >
              <Mail className="h-4 w-4" />
              {contact.email}
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-emerald-400/40 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>

        <footer className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-slate-800/70 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {personal.name}
          </p>
          <p>Built with React &amp; Tailwind CSS</p>
        </footer>
      </div>
    </section>
  );
}
