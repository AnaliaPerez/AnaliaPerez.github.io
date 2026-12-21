import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { Language, SiteContent } from '../data/content';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  nav: SiteContent['nav'];
}

const LANGUAGES: Array<{ code: Language; label: string }> = [
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
  { code: 'pt', label: 'PT' },
];

export function Navbar({ lang, onChangeLang, nav }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#educacion', label: nav.education },
    { href: '#conocimientos', label: nav.skills },
    { href: '#experiencia', label: nav.experience },
    { href: '#formacion', label: nav.training },
    { href: '#contacto', label: nav.contact },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-black bg-[#cccccc]">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Classic Retro Icon + Single-line Wordmark */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border-2 border-black bg-white transition-transform duration-150 group-hover:-translate-y-0.5"
            aria-hidden="true"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="3" width="18" height="16" rx="2" stroke="#000" strokeWidth="2.2" fill="#fff" />
              <circle cx="9.2" cy="9.5" r="1.4" fill="#000" />
              <circle cx="14.8" cy="9.5" r="1.4" fill="#000" />
              <path d="M8.5 13.8C9.8 15.2 14.2 15.2 15.5 13.8" stroke="#000" strokeWidth="2" strokeLinecap="round" />
              <line x1="7" y1="21" x2="17" y2="21" stroke="#000" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-display text-base font-extrabold tracking-tight text-black sm:text-lg">
            {nav.brand}
          </span>
        </a>

        {/* Zone 2: Concise Single-Line Nav Links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex lg:gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap font-display text-sm font-bold text-black underline-offset-4 transition-colors duration-150 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Control — Trilingual Language Switcher (+ Mobile Toggle) */}
        <div className="flex shrink-0 items-center gap-2.5">
          <div
            role="group"
            aria-label={nav.languageSelectorLabel}
            className="inline-flex shrink-0 border-2 border-black bg-white divide-x-2 divide-black"
          >
            {LANGUAGES.map((item) => {
              const isActive = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  aria-pressed={isActive}
                  className={`min-h-[34px] min-w-[36px] cursor-pointer px-2.5 py-1 font-mono text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
                    isActive
                      ? 'bg-black text-white'
                      : 'bg-white text-black hover:bg-[#e5e5e5]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? nav.closeMenuLabel : nav.menuLabel}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border-2 border-black bg-white text-black transition-colors duration-150 hover:bg-black hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Retro Pull-Down Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t-2 border-black bg-white md:hidden"
        >
          <ul className="divide-y-2 divide-black">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[48px] items-center justify-between px-5 py-3 font-display text-base font-bold text-black transition-colors duration-150 hover:bg-black hover:text-white"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="font-mono text-sm">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
