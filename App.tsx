import { useCallback, useEffect, useState } from 'react';
import { ClanSections } from './components/ClanSections';
import { FAQSection } from './components/FAQSection';
import { HeroSection } from './components/HeroSection';
import { ManagementAndGroup } from './components/ManagementAndGroup';
import { Navbar } from './components/Navbar';
import { OwnerDashboard } from './components/OwnerDashboard';
import { ParticlesCanvas } from './components/ParticlesCanvas';
import { RecruitmentForm } from './components/RecruitmentForm';
import type { Language, PositionKey, PublicConfig } from './types/esports';

const INITIAL_CONFIG: PublicConfig = {
  recruitmentOpen: true,
  closedMessageAr: 'التقديم مغلق حاليًا، تابعنا لمعرفة موعد فتح التقديم القادم.',
  closedMessageEn: 'Recruitment is currently closed. Follow us for the next opening announcement.',
  whatsappGroupUrl: '',
  whatsappGroupEnabled: false,
  leaderContactUrl: '',
  leaderContactEnabled: false,
  coLeaderContactUrl: '',
  coLeaderContactEnabled: false,
  stats: {
    totalApplications: 0,
    acceptedCount: 0,
  },
  updatedAt: '',
};

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [config, setConfig] = useState<PublicConfig>(INITIAL_CONFIG);
  const [selectedPosition, setSelectedPosition] = useState<PositionKey>('IGL');
  const [adminView, setAdminView] = useState(false);
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const fetchPublicConfig = useCallback(async () => {
    try {
      const res = await fetch('/api/public/config', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as PublicConfig;
        setConfig(data);
      }
    } catch {
      // Keep current config state if transient network error occurs
    }
  }, []);

  useEffect(() => {
    fetchPublicConfig();
  }, [fetchPublicConfig]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="relative min-h-screen bg-[#050608] text-white"
    >
      <ParticlesCanvas />

      {/* Subtle Ambient Red & Blue Radial Backlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-48 start-[-10%] h-[420px] w-[420px] rounded-full bg-[#FF2020]/10 blur-[130px]" />
        <div className="absolute top-[35%] end-[-12%] h-[460px] w-[460px] rounded-full bg-[#1677FF]/10 blur-[140px]" />
      </div>

      <Navbar
        lang={lang}
        onToggleLang={toggleLanguage}
        onOpenAdmin={() => {
          setAdminView(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {adminView ? (
        <OwnerDashboard
          lang={lang}
          token={adminToken}
          onSetToken={setAdminToken}
          onClose={() => {
            setAdminView(false);
            fetchPublicConfig();
          }}
          onConfigUpdated={fetchPublicConfig}
          onToggleLang={toggleLanguage}
        />
      ) : (
        <main className="relative z-10">
          <HeroSection
            lang={lang}
            config={config}
            onToggleLang={toggleLanguage}
            onOpenAdmin={() => {
              setAdminView(true);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />

          <ClanSections
            lang={lang}
            selectedPosition={selectedPosition}
            onSelectPosition={setSelectedPosition}
          />

          <RecruitmentForm
            lang={lang}
            config={config}
            selectedPosition={selectedPosition}
            onSelectPosition={setSelectedPosition}
            onSubmitted={fetchPublicConfig}
          />

          <FAQSection lang={lang} />

          <ManagementAndGroup
            lang={lang}
            config={config}
            onOpenAdmin={() => {
              setAdminView(true);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </main>
      )}
    </div>
  );
}
