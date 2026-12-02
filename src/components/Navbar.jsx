import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { personal, contact } = portfolioData;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-[#090d16]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 text-xs font-bold text-slate-950 shadow-sm">
            MS
          </span>
          <span className="text-sm font-semibold tracking-tight text-white">
            {personal.name}
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-slate-800 bg-slate-900/60 p-1.5 backdrop-blur-md md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-all duration-200 hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </a>
          ))}

          {contact.resumeUrl ? (
            <a
              href={contact.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="ml-1 inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-3.5 py-1.5 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-400/25"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <a
              href={`mailto:${contact.email}`}
              className="ml-1 inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-3.5 py-1.5 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-400/25"
            >
              Hire Me
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-xl border border-slate-800 p-2 text-slate-300 transition-colors hover:bg-slate-800/60 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-slate-800/80 bg-[#0c1220] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-slate-300 hover:text-emerald-400"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
