import {
  Award,
  CheckSquare,
  Crosshair,
  Flame,
  Shield,
  Swords,
  Target,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import { CONTENT } from '../i18n/content';
import type { Language, PositionKey } from '../types/esports';
import { ROSTER_BANNER_SRC, ResilientImage } from './JtxMedia';

interface ClanSectionsProps {
  lang: Language;
  selectedPosition: PositionKey;
  onSelectPosition: (pos: PositionKey) => void;
}

export function ClanSections({ lang, selectedPosition, onSelectPosition }: ClanSectionsProps) {
  const c = CONTENT[lang];

  const aboutIcons = [Swords, Trophy, Shield, Users];
  const positionIcons: Record<PositionKey, typeof Crosshair> = {
    IGL: Target,
    FRAGGER: Flame,
    'FREE MAN': Zap,
    SUPPORTER: Shield,
  };
  const benefitIcons = [Swords, Shield, CheckSquare, Trophy, Flame, Award];

  const handlePositionClick = (pos: PositionKey) => {
    onSelectPosition(pos);
    const el = document.getElementById('apply');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative z-10 space-y-20 py-10 sm:space-y-24 sm:py-14">
      {/* 4. ABOUT THE CLAN */}
      <section id="about" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-balance text-3xl font-black tracking-tight text-white sm:text-4xl">
            {c.about.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">{c.about.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {c.about.cards.map((card, index) => {
            const Icon = aboutIcons[index % aboutIcons.length];
            const isRed = index % 2 === 0;
            return (
              <article
                key={card.num}
                className="group rounded-2xl jtx-card-surface p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`font-tabular text-2xl font-bold ${
                      isRed ? 'text-[#FF2020]' : 'text-[#1677FF]'
                    }`}
                  >
                    {card.num}
                  </span>
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                      isRed
                        ? 'border-[#FF2020]/30 bg-[#FF2020]/10 text-[#FF2020]'
                        : 'border-[#1677FF]/30 bg-[#1677FF]/10 text-[#1677FF]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-white">{card.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {card.desc}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. RECRUITMENT REQUIREMENTS */}
      <section id="requirements" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-balance text-3xl font-black tracking-tight text-white sm:text-4xl">
            {c.requirements.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">{c.requirements.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.requirements.items.map((item, idx) => (
            <div
              key={item.num}
              className={`rounded-xl jtx-card-surface p-5 ${
                idx === c.requirements.items.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-tabular text-lg font-bold text-[#FF2020]">{item.num}</span>
                <span className="h-px flex-1 bg-gradient-to-r from-[#FF2020]/50 to-[#1677FF]/30" />
              </div>
              <p className="mt-3 text-sm font-semibold leading-relaxed text-zinc-100 sm:text-base">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. AVAILABLE POSITIONS */}
      <section id="positions" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-balance text-3xl font-black tracking-tight text-white sm:text-4xl">
              {c.positions.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">{c.positions.subtitle}</p>
          </div>
          <p className="text-xs font-semibold text-zinc-400">{c.positions.selectHint}</p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.positions.cards.map((pos, idx) => {
            const Icon = positionIcons[pos.key];
            const isSelected = selectedPosition === pos.key;
            const accentBlue = idx % 2 === 1;
            return (
              <button
                key={pos.key}
                type="button"
                onClick={() => handlePositionClick(pos.key)}
                className={`group flex flex-col justify-between rounded-2xl p-6 text-start transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1677FF] ${
                  isSelected
                    ? 'jtx-dual-border shadow-[0_0_28px_rgba(255,32,32,0.2)]'
                    : 'jtx-card-surface hover:-translate-y-0.5'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-tabular text-sm font-bold ${
                        accentBlue ? 'text-[#1677FF]' : 'text-[#FF2020]'
                      }`}
                    >
                      {pos.num}
                    </span>
                    <Icon
                      className={`h-5 w-5 ${
                        accentBlue ? 'text-[#1677FF]' : 'text-[#FF2020]'
                      }`}
                    />
                  </div>
                  <h3 className="mt-4 font-display-en text-2xl font-extrabold tracking-wide text-white">
                    {pos.title}
                  </h3>
                  <p className="mt-1 text-xs font-bold text-zinc-400">{pos.roleTag}</p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">{pos.desc}</p>
                </div>
                <div className="mt-5 border-t border-white/10 pt-3 text-xs font-bold text-[#1677FF] group-hover:text-white">
                  {isSelected
                    ? lang === 'ar'
                      ? 'تم الاختيار في الاستمارة'
                      : 'Selected in Form'
                    : lang === 'ar'
                      ? 'اختر هذا المركز'
                      : 'Select Role'}
                </div>
              </button>
            );
          })}
        </div>

        {/* Highlighted All Positions Open Card */}
        <div className="mt-6 overflow-hidden rounded-2xl jtx-dual-border">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
              <h3 className="text-2xl font-black text-white sm:text-3xl">
                {c.positions.highlightTitle}
              </h3>
              <p className="mt-2.5 text-base font-medium text-zinc-200 sm:text-lg">
                {c.positions.highlightDesc}
              </p>
              <div className="mt-6">
                <a
                  href="#apply"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl jtx-neon-cta px-6 py-2.5 text-sm font-extrabold text-white whitespace-nowrap shrink-0"
                >
                  {c.positions.highlightCta}
                </a>
              </div>
            </div>
            <div className="relative h-56 lg:col-span-5 lg:h-full">
              <ResilientImage
                src={ROSTER_BANNER_SRC}
                alt="JTx ESPORTS Roster Formation"
                className="h-full w-full object-cover object-top"
                fallbackTitle="SOLO & ROSTERS"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101218] via-transparent to-transparent lg:bg-gradient-to-r" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLAN BENEFITS */}
      <section id="benefits" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-balance text-3xl font-black tracking-tight text-white sm:text-4xl">
            {c.benefits.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">{c.benefits.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.benefits.items.map((benefit, idx) => {
            const Icon = benefitIcons[idx % benefitIcons.length];
            const isBlue = idx % 2 === 1;
            return (
              <div
                key={benefit.num}
                className="flex items-start gap-4 rounded-xl jtx-card-surface p-5"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                    isBlue
                      ? 'border-[#1677FF]/35 bg-[#1677FF]/10 text-[#1677FF]'
                      : 'border-[#FF2020]/35 bg-[#FF2020]/10 text-[#FF2020]'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-tabular text-xs font-bold text-zinc-400">
                    {benefit.num}
                  </span>
                  <p className="mt-1 text-base font-bold text-white">{benefit.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
