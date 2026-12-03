import { ExternalLink, MessageCircle, ShieldCheck, UserCheck } from 'lucide-react';
import { BRAND_STYLIZED, CONTENT } from '../i18n/content';
import type { Language, PublicConfig } from '../types/esports';
import { JTX_LOGO_SRC, ResilientImage } from './JtxMedia';

interface ManagementAndGroupProps {
  lang: Language;
  config: PublicConfig;
  onOpenAdmin: () => void;
}

export function ManagementAndGroup({ lang, config, onOpenAdmin }: ManagementAndGroupProps) {
  const mgmt = CONTENT[lang].management;
  const grp = CONTENT[lang].group;
  const foot = CONTENT[lang].footer;

  const hasLeaderLink = config.leaderContactEnabled && Boolean(config.leaderContactUrl);
  const hasCoLeaderLink = config.coLeaderContactEnabled && Boolean(config.coLeaderContactUrl);
  const hasGroupLink = config.whatsappGroupEnabled && Boolean(config.whatsappGroupUrl);

  return (
    <>
      {/* 9. MANAGEMENT AND CONTACT SECTION */}
      <section id="management" className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-balance text-3xl font-black tracking-tight text-white sm:text-4xl">
              {mgmt.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">{mgmt.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-[#101218] px-4 py-2 text-xs font-bold text-zinc-200 transition-colors hover:border-[#FF2020] hover:text-white"
          >
            <ShieldCheck className="h-4 w-4 text-[#FF2020]" />
            <span>{mgmt.ownerPortalBtn}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* LEADER: QOBTAN GAMING */}
          <div className="flex flex-col justify-between rounded-2xl jtx-card-surface p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-display-en text-sm font-extrabold tracking-[0.18em] text-[#FF2020]">
                  {mgmt.leaderTitle}
                </span>
                <UserCheck className="h-5 w-5 text-[#FF2020]" />
              </div>
              <h3 className="mt-3 font-display-en text-3xl font-black tracking-wide text-white">
                QOBTAN GAMING
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                {lang === 'ar'
                  ? 'المالك والقائد العام لتنظيم كلان JTx ESPORTS.'
                  : 'Clan Owner & Head of Competitive Operations.'}
              </p>
            </div>

            {hasLeaderLink && (
              <div className="mt-6">
                <a
                  href={config.leaderContactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#FF2020]/50 bg-[#FF2020]/15 px-5 py-3 text-sm font-extrabold text-white transition-colors hover:bg-[#FF2020]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{mgmt.contactLeader}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>

          {/* CO-LEADER: MARVEL */}
          <div className="flex flex-col justify-between rounded-2xl jtx-card-surface p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-display-en text-sm font-extrabold tracking-[0.18em] text-[#1677FF]">
                  {mgmt.coLeaderTitle}
                </span>
                <UserCheck className="h-5 w-5 text-[#1677FF]" />
              </div>
              <h3 className="mt-3 font-display-en text-3xl font-black tracking-wide text-white">
                MARVEL
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                {lang === 'ar'
                  ? 'نائب القائد ومنسق التقييمات والسكريمات.'
                  : 'Co-Leader, Tryout Coordinator & Scrim Operations.'}
              </p>
            </div>

            {hasCoLeaderLink && (
              <div className="mt-6">
                <a
                  href={config.coLeaderContactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#1677FF]/50 bg-[#1677FF]/15 px-5 py-3 text-sm font-extrabold text-white transition-colors hover:bg-[#1677FF]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{mgmt.contactCoLeader}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </div>

        {!hasLeaderLink && !hasCoLeaderLink && (
          <p className="mt-4 text-center text-xs font-medium text-zinc-400">
            {mgmt.noDirectLinks}
          </p>
        )}
      </section>

      {/* 10. OFFICIAL CLAN ORGANIZATION GROUP */}
      <section id="org-group" className="relative z-10 mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl jtx-dual-border p-8 text-center sm:p-12">
          <h2 className="mx-auto max-w-2xl text-balance text-3xl font-black tracking-tight text-white sm:text-4xl">
            {grp.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {grp.description}
          </p>

          {hasGroupLink ? (
            <div className="mt-8">
              <a
                href={config.whatsappGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[56px] items-center justify-center gap-3 rounded-xl jtx-neon-cta px-8 py-4 text-base font-black text-white sm:text-lg"
              >
                <MessageCircle className="h-5 w-5 shrink-0" />
                <span>{grp.cta}</span>
                <ExternalLink className="h-5 w-5 shrink-0" />
              </a>
            </div>
          ) : (
            <p className="mt-6 text-sm font-semibold text-zinc-400">{grp.disabledNotice}</p>
          )}
        </div>
      </section>

      {/* 11. FOOTER */}
      <footer className="relative z-10 mt-10 border-t border-white/10 bg-[#050608]/95 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-start lg:px-8">
          <div className="flex items-center gap-3">
            <ResilientImage
              src={JTX_LOGO_SRC}
              alt="JTx ESPORTS"
              className="h-10 w-10 rounded-lg border border-white/15 object-cover"
              fallbackTitle="JTx"
            />
            <div>
              <p className="text-lg font-black text-white">{BRAND_STYLIZED}</p>
              <p className="text-xs font-semibold text-zinc-400">{foot.tagline}</p>
            </div>
          </div>

          <div className="text-xs font-bold tracking-wider text-zinc-300">
            <p>LEADER: QOBTAN GAMING · CO-LEADER: MARVEL</p>
            <p className="mt-1 text-zinc-500">{foot.copyright}</p>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="min-h-[40px] rounded-lg border border-white/10 bg-[#101218] px-4 py-2 text-xs font-bold text-zinc-300 transition-colors hover:border-[#FF2020] hover:text-white"
          >
            {foot.adminLink}
          </button>
        </div>
      </footer>
    </>
  );
}
