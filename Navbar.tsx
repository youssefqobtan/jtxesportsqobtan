import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_STYLIZED, CONTENT } from '../i18n/content';
import type { Language } from '../types/esports';
import { JTX_LOGO_SRC, ResilientImage } from './JtxMedia';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  onOpenAdmin: () => void;
}

export function Navbar({ lang, onToggleLang, onOpenAdmin }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = CONTENT[lang].nav;

  const links = [
    { href: '#about', label: t.about },
    { href: '#requirements', label: t.requirements },
    { href: '#positions', label: t.positions },
    { href: '#apply', label: t.apply },
    { href: '#org-group', label: t.group },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#050608]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Title */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-lg font-extrabold tracking-wide text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1677FF]"
        >
          <ResilientImage
            src={JTX_LOGO_SRC}
            alt="JTx ESPORTS"
            className="h-8 w-8 rounded-md object-cover border border-white/15"
            fallbackTitle="JTx"
          />
          <span className="bg-gradient-to-r from-[#FF2020] via-white to-[#1677FF] bg-clip-text text-transparent">
            {BRAND_STYLIZED}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-zinc-300">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-white hover:underline hover:decoration-[#FF2020] hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1677FF]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#apply"
            className="hidden sm:inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-lg jtx-neon-cta px-4 py-2 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.cta}
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#101218] text-white transition-colors hover:border-[#FF2020] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#050608]/95 px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-semibold text-zinc-200 transition-colors hover:bg-[#101218] hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => {
                  onToggleLang();
                  setMobileOpen(false);
                }}
                className="flex min-h-[44px] flex-1 items-center justify-center rounded-lg border border-white/15 bg-[#101218] px-4 text-sm font-bold text-white hover:border-[#1677FF]"
              >
                {lang === 'ar' ? 'English (EN)' : 'العربية (AR)'}
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenAdmin();
                  setMobileOpen(false);
                }}
                className="flex min-h-[44px] flex-1 items-center justify-center rounded-lg border border-[#FF2020]/40 bg-[#101218] px-4 text-sm font-bold text-zinc-200 hover:border-[#FF2020]"
              >
                {t.adminAccess}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
