import { ArrowDown, CheckCircle2, Globe, Lock, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { CONTENT } from '../i18n/content';
import type { Language, PublicConfig } from '../types/esports';
import { HERO_ARENA_SRC, JTX_LOGO_SRC, ResilientImage } from './JtxMedia';

interface HeroSectionProps {
  lang: Language;
  config: PublicConfig;
  onToggleLang: () => void;
  onOpenAdmin: () => void;
}

export function HeroSection({ lang, config, onToggleLang, onOpenAdmin }: HeroSectionProps) {
  const t = CONTENT[lang].hero;
  const navT = CONTENT[lang].nav;

  return (
    <section id="top" className="relative z-10 pt-24 pb-12 sm:pt-28 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Utility Action Strip (Language Switcher, Live Status, Owner Dashboard) */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5 text-sm font-bold">
            {config.recruitmentOpen ? (
              <span className="inline-flex items-center gap-2 text-emerald-400">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{t.statusOpen}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 text-[#FF2020]">
                <Lock className="h-4 w-4 shrink-0" />
                <span>{t.statusClosed}</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#101218] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:border-[#1677FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1677FF] whitespace-nowrap shrink-0"
            >
              <Globe className="h-4 w-4 text-[#1677FF]" />
              <span>{lang === 'ar' ? 'English (EN)' : 'العربية (AR)'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#FF2020]/35 bg-[#101218] px-3.5 py-2 text-xs font-bold text-zinc-200 transition-colors hover:border-[#FF2020] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2020] whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="h-4 w-4 text-[#FF2020]" />
              <span>{navT.adminAccess}</span>
            </button>
          </div>
        </div>

        {/* Main Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl jtx-dual-border p-6 sm:p-10 lg:col-span-7"
          >
            <div>
              <div className="mb-6 flex items-center gap-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#FF2020]/35 bg-[#050608] shadow-[0_0_24px_rgba(255,32,32,0.3)] sm:h-28 sm:w-28">
                  <ResilientImage
                    src={JTX_LOGO_SRC}
                    alt="JTx ESPORTS Official Logo"
                    className="h-full w-full object-cover"
                    fallbackTitle="JTx"
                  />
                </div>
                <div>
                  <p className="font-display-en text-sm font-bold tracking-[0.2em] text-[#1677FF] uppercase">
                    {t.subtitle}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-zinc-400">
                    PUBG MOBILE ESPORTS ORGANIZATION
                  </p>
                </div>
              </div>

              <h1 className="max-w-2xl text-balance text-4xl font-black leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                {t.headline}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {t.description}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#apply"
                className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-xl jtx-neon-cta px-7 py-3.5 text-base font-extrabold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{t.cta}</span>
                <ArrowDown className="h-5 w-5" />
              </a>

              <a
                href="#positions"
                className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/15 bg-[#050608] px-6 py-3.5 text-sm font-bold text-zinc-200 transition-colors hover:border-[#1677FF] hover:text-white whitespace-nowrap shrink-0"
              >
                {t.secondaryCta}
              </a>
            </div>
          </motion.div>

          {/* Hero Visual Arena Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101218] lg:col-span-5"
          >
            <ResilientImage
              src={HERO_ARENA_SRC}
              alt="JTx ESPORTS Championship Arena"
              className="h-72 w-full object-cover sm:h-96 lg:h-full"
              fallbackTitle="JTx ESPORTS ARENA"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050608] via-[#050608]/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
              <div>
                <p className="font-display-en text-lg font-extrabold tracking-wider text-white">
                  COMPETITIVE DIVISION
                </p>
                <p className="text-xs font-medium text-zinc-300">
                  {t.leaderLabel} · {t.coLeaderLabel}
                </p>
              </div>
              <div className="h-1 w-16 rounded-full bg-gradient-to-r from-[#FF2020] to-[#1677FF]" />
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Summary Strip Below Hero Split */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl jtx-card-surface px-5 py-4">
            <p className="text-xs font-semibold text-zinc-400">CLAN LEADER</p>
            <p className="mt-1 font-display-en text-xl font-extrabold tracking-wide text-white">
              QOBTAN GAMING
            </p>
          </div>
          <div className="rounded-xl jtx-card-surface px-5 py-4">
            <p className="text-xs font-semibold text-zinc-400">CO-LEADER</p>
            <p className="mt-1 font-display-en text-xl font-extrabold tracking-wide text-white">
              MARVEL
            </p>
          </div>
          <div className="rounded-xl jtx-card-surface px-5 py-4">
            <p className="text-xs font-semibold text-zinc-400">
              {lang === 'ar' ? 'نطاق التقديم' : 'RECRUITMENT TRACKS'}
            </p>
            <p className="mt-1 font-display-en text-xl font-extrabold tracking-wide text-[#1677FF]">
              SOLO & ROSTERS
            </p>
          </div>
          <div className="rounded-xl jtx-card-surface px-5 py-4">
            <p className="text-xs font-semibold text-zinc-400">
              {lang === 'ar' ? 'حالة التجنيد' : 'RECRUITMENT STATUS'}
            </p>
            <p
              className={`mt-1 font-display-en text-xl font-extrabold tracking-wide ${
                config.recruitmentOpen ? 'text-emerald-400' : 'text-[#FF2020]'
              }`}
            >
              {config.recruitmentOpen ? 'OPEN' : 'CLOSED'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
