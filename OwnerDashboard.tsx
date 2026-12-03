import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Eye,
  Link2,
  Lock,
  LogOut,
  MessageCircle,
  RefreshCw,
  RotateCcw,
  Search,
  Shield,
  Trash2,
  Unlock,
  Users,
  X,
} from 'lucide-react';
import { CONTENT } from '../i18n/content';
import type {
  AdminAuthStatus,
  AdminSettings,
  ApplicationRecord,
  ApplicationStatus,
  Language,
} from '../types/esports';

interface OwnerDashboardProps {
  lang: Language;
  token: string | null;
  onSetToken: (token: string | null) => void;
  onClose: () => void;
  onConfigUpdated: () => void;
  onToggleLang: () => void;
}

type AdminTab = 'recruitment' | 'applications' | 'links';

function isValidHttpsUrl(raw: string, whatsappOnly = false): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return false;
    if (whatsappOnly) {
      const allowed = ['chat.whatsapp.com', 'wa.me', 'api.whatsapp.com', 'whatsapp.com', 'www.whatsapp.com'];
      return allowed.includes(parsed.hostname.toLowerCase());
    }
    return true;
  } catch {
    return false;
  }
}

export function OwnerDashboard({
  lang,
  token,
  onSetToken,
  onClose,
  onConfigUpdated,
  onToggleLang,
}: OwnerDashboardProps) {
  const t = CONTENT[lang].admin;

  const [authStatus, setAuthStatus] = useState<AdminAuthStatus | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('recruitment');
  const [settings, setSettings] = useState<AdminSettings | null>(null);
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const [typeFilter, setTypeFilter] = useState<'ALL' | 'SOLO' | 'ROSTER'>('ALL');
  const [statusFilter, setStatusFilter] = useState<'all' | ApplicationStatus>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const checkStatus = useCallback(async () => {
    setAuthLoading(true);
    try {
      const headers: Record<string, string> = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch('/api/admin/status', { headers });
      const data = (await res.json()) as AdminAuthStatus;
      setAuthStatus(data);
      if (token && !data.authenticated) {
        onSetToken(null);
      }
    } catch {
      setAuthError('Unable to reach server.');
    } finally {
      setAuthLoading(false);
    }
  }, [token, onSetToken]);

  const loadAdminData = useCallback(async (activeToken: string) => {
    setDataLoading(true);
    setActionError(null);
    try {
      const headers = { Authorization: `Bearer ${activeToken}` };
      const [settingsRes, appsRes] = await Promise.all([
        fetch('/api/admin/settings', { headers }),
        fetch('/api/admin/applications', { headers }),
      ]);
      if (settingsRes.status === 401 || appsRes.status === 401) {
        onSetToken(null);
        return;
      }
      const settingsData = (await settingsRes.json()) as AdminSettings;
      const appsData = (await appsRes.json()) as { applications: ApplicationRecord[] };
      setSettings(settingsData);
      setApplications(Array.isArray(appsData.applications) ? appsData.applications : []);
    } catch {
      setActionError('Failed to load admin data.');
    } finally {
      setDataLoading(false);
    }
  }, [onSetToken]);

  useEffect(() => {
    checkStatus();
  }, [checkStatus]);

  useEffect(() => {
    if (token && authStatus?.authenticated) {
      loadAdminData(token);
    }
  }, [token, authStatus?.authenticated, loadAdminData]);

  const handleClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (password.length < 8) {
      setAuthError(lang === 'ar' ? 'كلمة المرور يجب أن تكون 8 أحرف على الأقل.' : 'Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError(lang === 'ar' ? 'كلمتا المرور غير متطابقتين.' : 'Passwords do not match.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Failed to activate owner password.');
        return;
      }
      setPassword('');
      setConfirmPassword('');
      onSetToken(data.token);
    } catch {
      setAuthError('Network error.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Invalid credentials.');
        return;
      }
      setPassword('');
      onSetToken(data.token);
    } catch {
      setAuthError('Network error.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const saveSettings = async (next: AdminSettings) => {
    if (!token) return;
    setActionError(null);
    setActionSuccess(null);

    if (!isValidHttpsUrl(next.whatsappGroupUrl, true)) {
      setActionError(t.linksPanel.invalidUrlError);
      return;
    }
    if (!isValidHttpsUrl(next.leaderContactUrl, false) || !isValidHttpsUrl(next.coLeaderContactUrl, false)) {
      setActionError(t.linksPanel.invalidUrlError);
      return;
    }

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(next),
      });
      const data = (await res.json()) as AdminSettings & { error?: string };
      if (!res.ok) {
        setActionError(data.error || 'Failed to save settings.');
        return;
      }
      setSettings(data);
      setActionSuccess(t.recruitmentControl.savedNotice);
      onConfigUpdated();
    } catch {
      setActionError('Network error while saving.');
    }
  };

  const handleToggleRecruitmentInstant = async (open: boolean) => {
    if (!settings) return;
    const updated = { ...settings, recruitmentOpen: open };
    setSettings(updated);
    await saveSettings(updated);
  };

  const handleResetDefaults = async () => {
    if (!token) return;
    setActionError(null);
    setActionSuccess(null);
    try {
      const res = await fetch('/api/admin/settings/reset', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = (await res.json()) as AdminSettings & { error?: string };
      if (!res.ok) {
        setActionError(data.error || 'Failed to restore defaults.');
        return;
      }
      setSettings(data);
      setActionSuccess(t.recruitmentControl.savedNotice);
      onConfigUpdated();
    } catch {
      setActionError('Network error.');
    }
  };

  const updateAppStatus = async (id: string, status: ApplicationStatus) => {
    if (!token) return;
    setActionError(null);
    try {
      const res = await fetch(`/api/admin/applications/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      const data = (await res.json()) as { application?: ApplicationRecord; error?: string };
      if (!res.ok || !data.application) {
        setActionError(data.error || 'Unable to update application.');
        return;
      }
      setApplications((prev) =>
        prev.map((app) => (app.id === id ? data.application! : app))
      );
      onConfigUpdated();
    } catch {
      setActionError('Network error.');
    }
  };

  const deleteApplication = async (id: string) => {
    if (!token) return;
    setActionError(null);
    try {
      const res = await fetch(`/api/admin/applications/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setActionError(data.error || 'Unable to delete application.');
        return;
      }
      setApplications((prev) => prev.filter((app) => app.id !== id));
      onConfigUpdated();
    } catch {
      setActionError('Network error.');
    }
  };

  const filteredApps = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return applications.filter((app) => {
      if (typeFilter !== 'ALL' && app.type !== typeFilter) return false;
      if (statusFilter !== 'all' && app.status !== statusFilter) return false;
      if (!q) return true;
      return (
        app.ign.toLowerCase().includes(q) ||
        app.deviceModel.toLowerCase().includes(q) ||
        app.id.toLowerCase().includes(q) ||
        app.position.toLowerCase().includes(q)
      );
    });
  }, [applications, typeFilter, statusFilter, searchTerm]);

  const counts = useMemo(() => {
    return {
      total: applications.length,
      solo: applications.filter((a) => a.type === 'SOLO').length,
      roster: applications.filter((a) => a.type === 'ROSTER').length,
      pending: applications.filter((a) => a.status === 'pending').length,
      accepted: applications.filter((a) => a.status === 'accepted').length,
      rejected: applications.filter((a) => a.status === 'rejected').length,
    };
  }, [applications]);

  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <div className="relative z-20 min-h-screen bg-[#050608] pb-16 pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div className="flex items-center gap-2.5">
              <Shield className="h-6 w-6 text-[#FF2020]" />
              <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                {t.title}
              </h1>
            </div>
            <p className="mt-1.5 text-sm text-zinc-400">{t.subtitle}</p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleLang}
              className="min-h-[40px] rounded-lg border border-white/15 bg-[#101218] px-3.5 text-xs font-bold text-white hover:border-[#1677FF]"
            >
              {lang === 'ar' ? 'EN' : 'AR'}
            </button>
            {token && authStatus?.authenticated && (
              <button
                type="button"
                onClick={() => onSetToken(null)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#FF2020]/40 bg-[#101218] px-3.5 text-xs font-bold text-zinc-200 hover:bg-[#FF2020]/20 hover:text-white"
              >
                <LogOut className="h-4 w-4 text-[#FF2020]" />
                <span>{t.logout}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#101218] px-4 text-xs font-bold text-white hover:border-[#1677FF]"
            >
              <BackIcon className="h-4 w-4" />
              <span>{t.backToSite}</span>
            </button>
          </div>
        </div>

        {/* Auth Gate */}
        {authLoading ? (
          <div className="rounded-2xl jtx-card-surface p-10 text-center text-sm font-semibold text-zinc-400">
            Loading owner verification...
          </div>
        ) : !token || !authStatus?.authenticated ? (
          <div className="mx-auto max-w-md rounded-2xl jtx-dual-border p-6 sm:p-8">
            {authStatus?.needsClaim ? (
              <form onSubmit={handleClaim} className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1677FF]/40 bg-[#1677FF]/15 text-[#1677FF]">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-white">{t.claimTitle}</h2>
                    <p className="text-xs font-bold text-[#FF2020]">OWNER: QOBTAN GAMING</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-zinc-300">{t.claimDesc}</p>
                <p className="text-xs text-zinc-400">{t.claimHint}</p>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-zinc-300">
                    {t.passwordLabel}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#050608] px-4 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-zinc-300">
                    {t.confirmPasswordLabel}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#050608] px-4 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                  />
                </div>

                {authError && (
                  <p className="rounded-lg border border-[#FF2020]/50 bg-[#FF2020]/10 px-3 py-2 text-xs font-bold text-[#FF2020]">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="min-h-[46px] w-full rounded-xl jtx-neon-cta px-5 text-sm font-extrabold text-white disabled:opacity-50"
                >
                  {t.claimBtn}
                </button>
              </form>
            ) : (
              <form onSubmit={handleLogin} className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF2020]/40 bg-[#FF2020]/15 text-[#FF2020]">
                    <Lock className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-white">{t.loginTitle}</h2>
                    <p className="text-xs font-bold text-[#1677FF]">OWNER: QOBTAN GAMING</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-zinc-300">{t.loginDesc}</p>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-zinc-300">
                    {t.passwordLabel}
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#050608] px-4 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                  />
                </div>

                {authError && (
                  <p className="rounded-lg border border-[#FF2020]/50 bg-[#FF2020]/10 px-3 py-2 text-xs font-bold text-[#FF2020]">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="min-h-[46px] w-full rounded-xl jtx-neon-cta px-5 text-sm font-extrabold text-white disabled:opacity-50"
                >
                  {t.loginBtn}
                </button>
              </form>
            )}
          </div>
        ) : (
          /* Authenticated Owner Console */
          <div className="space-y-6">
            {/* Summary Metrics Strip */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              <div className="rounded-xl jtx-card-surface p-4">
                <p className="text-xs text-zinc-400">{t.apps.filterAll}</p>
                <p className="mt-1 font-tabular text-2xl font-bold text-white">{counts.total}</p>
              </div>
              <div className="rounded-xl jtx-card-surface p-4">
                <p className="text-xs text-zinc-400">SOLO</p>
                <p className="mt-1 font-tabular text-2xl font-bold text-[#FF2020]">{counts.solo}</p>
              </div>
              <div className="rounded-xl jtx-card-surface p-4">
                <p className="text-xs text-zinc-400">ROSTER</p>
                <p className="mt-1 font-tabular text-2xl font-bold text-[#1677FF]">{counts.roster}</p>
              </div>
              <div className="rounded-xl jtx-card-surface p-4">
                <p className="text-xs text-zinc-400">{t.apps.statusPending}</p>
                <p className="mt-1 font-tabular text-2xl font-bold text-amber-400">{counts.pending}</p>
              </div>
              <div className="rounded-xl jtx-card-surface p-4">
                <p className="text-xs text-zinc-400">{t.apps.statusAccepted}</p>
                <p className="mt-1 font-tabular text-2xl font-bold text-emerald-400">{counts.accepted}</p>
              </div>
              <div className="rounded-xl jtx-card-surface p-4">
                <p className="text-xs text-zinc-400">{t.apps.statusRejected}</p>
                <p className="mt-1 font-tabular text-2xl font-bold text-zinc-400">{counts.rejected}</p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-xl border border-white/10 bg-[#101218] p-1">
                {(['recruitment', 'applications', 'links'] as AdminTab[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab);
                      setActionError(null);
                      setActionSuccess(null);
                    }}
                    className={`min-h-[40px] rounded-lg px-4 text-xs font-extrabold transition-colors sm:text-sm ${
                      activeTab === tab
                        ? 'bg-gradient-to-r from-[#FF2020] to-[#1677FF] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {t.tabs[tab]}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => token && loadAdminData(token)}
                disabled={dataLoading}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#101218] px-3.5 text-xs font-bold text-zinc-300 hover:border-[#1677FF] hover:text-white"
              >
                <RefreshCw className={`h-4 w-4 ${dataLoading ? 'animate-spin' : ''}`} />
                <span>{lang === 'ar' ? 'تحديث' : 'Refresh'}</span>
              </button>
            </div>

            {actionError && (
              <div className="flex items-center gap-3 rounded-xl border border-[#FF2020]/50 bg-[#FF2020]/10 px-4 py-3 text-sm font-bold text-[#FF2020]">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <span>{actionError}</span>
              </div>
            )}

            {actionSuccess && (
              <div className="flex items-center gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm font-bold text-emerald-400">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>{actionSuccess}</span>
              </div>
            )}

            {/* TAB 1: RECRUITMENT CONTROL */}
            {activeTab === 'recruitment' && settings && (
              <div className="rounded-2xl jtx-card-surface p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                  <div>
                    <h2 className="text-xl font-extrabold text-white">
                      {t.recruitmentControl.heading}
                    </h2>
                    <p
                      className={`mt-2 inline-flex items-center gap-2 text-sm font-bold ${
                        settings.recruitmentOpen ? 'text-emerald-400' : 'text-[#FF2020]'
                      }`}
                    >
                      {settings.recruitmentOpen ? (
                        <Unlock className="h-4 w-4" />
                      ) : (
                        <Lock className="h-4 w-4" />
                      )}
                      <span>
                        {settings.recruitmentOpen
                          ? t.recruitmentControl.statusOpen
                          : t.recruitmentControl.statusClosed}
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleToggleRecruitmentInstant(true)}
                      className={`min-h-[44px] rounded-xl border px-5 text-sm font-extrabold transition-colors ${
                        settings.recruitmentOpen
                          ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
                          : 'border-white/15 bg-[#050608] text-zinc-400 hover:border-emerald-500/50 hover:text-white'
                      }`}
                    >
                      {t.recruitmentControl.toggleToOpen}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleRecruitmentInstant(false)}
                      className={`min-h-[44px] rounded-xl border px-5 text-sm font-extrabold transition-colors ${
                        !settings.recruitmentOpen
                          ? 'border-[#FF2020] bg-[#FF2020]/20 text-[#FF2020]'
                          : 'border-white/15 bg-[#050608] text-zinc-400 hover:border-[#FF2020]/50 hover:text-white'
                      }`}
                    >
                      {t.recruitmentControl.toggleToClosed}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-bold text-zinc-300">
                      {t.recruitmentControl.closedMsgArLabel}
                    </label>
                    <textarea
                      rows={3}
                      maxLength={300}
                      value={settings.closedMessageAr}
                      onChange={(e) =>
                        setSettings({ ...settings, closedMessageAr: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#050608] p-3 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-bold text-zinc-300">
                      {t.recruitmentControl.closedMsgEnLabel}
                    </label>
                    <textarea
                      rows={3}
                      maxLength={300}
                      value={settings.closedMessageEn}
                      onChange={(e) =>
                        setSettings({ ...settings, closedMessageEn: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#050608] p-3 text-sm text-white focus:border-[#1677FF] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => saveSettings(settings)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl jtx-neon-cta px-6 text-sm font-extrabold text-white"
                >
                  <Check className="h-4 w-4" />
                  <span>{t.recruitmentControl.saveControl}</span>
                </button>
              </div>
            )}

            {/* TAB 2: APPLICATIONS */}
            {activeTab === 'applications' && (
              <div className="space-y-4 rounded-2xl jtx-card-surface p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <h2 className="flex items-center gap-2 text-lg font-extrabold text-white">
                    <Users className="h-5 w-5 text-[#1677FF]" />
                    <span>{t.apps.heading}</span>
                  </h2>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex rounded-lg border border-white/10 bg-[#050608] p-1">
                      {(['ALL', 'SOLO', 'ROSTER'] as const).map((kind) => (
                        <button
                          key={kind}
                          type="button"
                          onClick={() => setTypeFilter(kind)}
                          className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${
                            typeFilter === kind
                              ? 'bg-[#1677FF] text-white'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          {kind === 'ALL' ? t.apps.filterAll : kind}
                        </button>
                      ))}
                    </div>

                    <select
                      value={statusFilter}
                      onChange={(e) =>
                        setStatusFilter(e.target.value as 'all' | ApplicationStatus)
                      }
                      className="min-h-[36px] rounded-lg border border-white/15 bg-[#050608] px-3 text-xs font-bold text-white"
                    >
                      <option value="all">{t.apps.statusAll}</option>
                      <option value="pending">{t.apps.statusPending}</option>
                      <option value="accepted">{t.apps.statusAccepted}</option>
                      <option value="rejected">{t.apps.statusRejected}</option>
                    </select>

                    <div className="relative">
                      <Search className="pointer-events-none absolute top-2.5 start-3 h-4 w-4 text-zinc-500" />
                      <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder={t.apps.searchPlaceholder}
                        className="min-h-[36px] rounded-lg border border-white/15 bg-[#050608] ps-9 pe-3 text-xs text-white placeholder-zinc-500 focus:border-[#1677FF] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {filteredApps.length === 0 ? (
                  <p className="py-12 text-center text-sm font-semibold text-zinc-400">
                    {t.apps.empty}
                  </p>
                ) : (
                  <div className="space-y-3">
                    {filteredApps.map((app) => (
                      <div
                        key={app.id}
                        className="rounded-xl border border-white/10 bg-[#050608] p-4 sm:p-5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                              <span className="font-tabular text-zinc-400">{app.id}</span>
                              <span aria-hidden="true" className="text-zinc-600">·</span>
                              <span
                                className={
                                  app.type === 'ROSTER' ? 'text-[#1677FF]' : 'text-[#FF2020]'
                                }
                              >
                                {app.type}
                              </span>
                              <span aria-hidden="true" className="text-zinc-600">·</span>
                              <span
                                className={
                                  app.status === 'accepted'
                                    ? 'text-emerald-400'
                                    : app.status === 'rejected'
                                      ? 'text-[#FF2020]'
                                      : 'text-amber-400'
                                }
                              >
                                {app.status === 'accepted'
                                  ? t.apps.statusAccepted
                                  : app.status === 'rejected'
                                    ? t.apps.statusRejected
                                    : t.apps.statusPending}
                              </span>
                            </div>
                            <h3 className="mt-1 text-lg font-black text-white">{app.ign}</h3>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {app.status !== 'accepted' && (
                              <button
                                type="button"
                                onClick={() => updateAppStatus(app.id, 'accepted')}
                                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 text-xs font-bold text-emerald-300 hover:bg-emerald-500/30"
                              >
                                <Check className="h-3.5 w-3.5" />
                                <span>{t.apps.accept}</span>
                              </button>
                            )}
                            {app.status !== 'rejected' && (
                              <button
                                type="button"
                                onClick={() => updateAppStatus(app.id, 'rejected')}
                                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#FF2020]/40 bg-[#FF2020]/15 px-3 text-xs font-bold text-[#FF2020] hover:bg-[#FF2020]/30"
                              >
                                <X className="h-3.5 w-3.5" />
                                <span>{t.apps.reject}</span>
                              </button>
                            )}
                            {app.status !== 'pending' && (
                              <button
                                type="button"
                                onClick={() => updateAppStatus(app.id, 'pending')}
                                className="min-h-[36px] rounded-lg border border-white/15 bg-[#101218] px-3 text-xs font-bold text-zinc-300 hover:text-white"
                              >
                                {t.apps.resetPending}
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => deleteApplication(app.id)}
                              aria-label={t.apps.delete}
                              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-white/10 bg-[#101218] px-3 text-xs font-bold text-zinc-400 hover:border-[#FF2020] hover:text-[#FF2020]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>{t.apps.delete}</span>
                            </button>
                          </div>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-3 text-xs sm:grid-cols-4">
                          <div>
                            <span className="text-zinc-500">{t.apps.details.age}: </span>
                            <span className="font-tabular font-bold text-zinc-200">{app.age}</span>
                          </div>
                          <div>
                            <span className="text-zinc-500">{t.apps.details.device}: </span>
                            <span className="font-bold text-zinc-200">
                              {app.deviceType} ({app.fps} FPS)
                            </span>
                          </div>
                          <div>
                            <span className="text-zinc-500">{t.apps.details.model}: </span>
                            <span className="font-bold text-zinc-200">{app.deviceModel}</span>
                          </div>
                          <div>
                            <span className="text-zinc-500">{t.apps.details.role}: </span>
                            <span className="font-bold text-[#1677FF]">{app.position}</span>
                          </div>
                          <div>
                            <span className="text-zinc-500">{t.apps.details.eval}: </span>
                            <span className="font-bold text-zinc-200">
                              {app.evaluationMethod === 'in_game_trial'
                                ? CONTENT[lang].form.fields.evalTrial
                                : CONTENT[lang].form.fields.evalVideo}
                            </span>
                          </div>
                          <div>
                            <span className="text-zinc-500">{t.apps.details.gameId}: </span>
                            <span className="font-tabular font-bold text-zinc-200">
                              {app.gameId || '—'}
                            </span>
                          </div>
                          <div>
                            <span className="text-zinc-500">{t.apps.details.contact}: </span>
                            <span className="font-tabular font-bold text-zinc-200">
                              {app.contactNumber || '—'}
                            </span>
                          </div>
                          <div>
                            <span className="text-zinc-500">{t.apps.details.submitted}: </span>
                            <span className="font-tabular text-zinc-300">
                              {new Date(app.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        {app.notes && (
                          <p className="mt-2.5 rounded-lg bg-[#101218] px-3 py-2 text-xs text-zinc-300">
                            <span className="font-bold text-zinc-400">
                              {t.apps.details.notes}:{' '}
                            </span>
                            {app.notes}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: WHATSAPP & MANAGEMENT LINKS */}
            {activeTab === 'links' && settings && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-5 rounded-2xl jtx-card-surface p-6 lg:col-span-7">
                  <h2 className="flex items-center gap-2 text-lg font-extrabold text-white">
                    <Link2 className="h-5 w-5 text-[#1677FF]" />
                    <span>{t.linksPanel.heading}</span>
                  </h2>

                  {/* WhatsApp Organization Group */}
                  <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#050608] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <label className="text-xs font-bold text-zinc-200">
                        {t.linksPanel.groupUrlLabel}
                      </label>
                      {settings.whatsappGroupUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setSettings({
                              ...settings,
                              whatsappGroupUrl: '',
                              whatsappGroupEnabled: false,
                            })
                          }
                          className="text-xs font-bold text-[#FF2020] hover:underline"
                        >
                          {lang === 'ar' ? 'حذف الرابط' : 'Clear Link'}
                        </button>
                      )}
                    </div>
                    <input
                      type="url"
                      dir="ltr"
                      value={settings.whatsappGroupUrl}
                      onChange={(e) =>
                        setSettings({ ...settings, whatsappGroupUrl: e.target.value })
                      }
                      placeholder="https://chat.whatsapp.com/..."
                      className="min-h-[44px] w-full rounded-lg border border-white/15 bg-[#101218] px-3 text-xs text-white focus:border-[#1677FF] focus:outline-none"
                    />
                    <p className="text-[11px] text-zinc-400">{t.linksPanel.groupUrlHint}</p>
                    <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-xs font-bold text-zinc-200">
                      <input
                        type="checkbox"
                        checked={settings.whatsappGroupEnabled}
                        onChange={(e) =>
                          setSettings({ ...settings, whatsappGroupEnabled: e.target.checked })
                        }
                        className="h-4 w-4 accent-[#1677FF]"
                      />
                      <span>{t.linksPanel.groupEnableLabel}</span>
                    </label>
                  </div>

                  {/* Leader Contact */}
                  <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#050608] p-4">
                    <label className="block text-xs font-bold text-zinc-200">
                      {t.linksPanel.leaderUrlLabel}
                    </label>
                    <input
                      type="url"
                      dir="ltr"
                      value={settings.leaderContactUrl}
                      onChange={(e) =>
                        setSettings({ ...settings, leaderContactUrl: e.target.value })
                      }
                      placeholder="https://wa.me/..."
                      className="min-h-[44px] w-full rounded-lg border border-white/15 bg-[#101218] px-3 text-xs text-white focus:border-[#1677FF] focus:outline-none"
                    />
                    <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-xs font-bold text-zinc-200">
                      <input
                        type="checkbox"
                        checked={settings.leaderContactEnabled}
                        onChange={(e) =>
                          setSettings({ ...settings, leaderContactEnabled: e.target.checked })
                        }
                        className="h-4 w-4 accent-[#FF2020]"
                      />
                      <span>{t.linksPanel.leaderEnableLabel}</span>
                    </label>
                  </div>

                  {/* Co-Leader Contact */}
                  <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#050608] p-4">
                    <label className="block text-xs font-bold text-zinc-200">
                      {t.linksPanel.coLeaderUrlLabel}
                    </label>
                    <input
                      type="url"
                      dir="ltr"
                      value={settings.coLeaderContactUrl}
                      onChange={(e) =>
                        setSettings({ ...settings, coLeaderContactUrl: e.target.value })
                      }
                      placeholder="https://wa.me/..."
                      className="min-h-[44px] w-full rounded-lg border border-white/15 bg-[#101218] px-3 text-xs text-white focus:border-[#1677FF] focus:outline-none"
                    />
                    <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-xs font-bold text-zinc-200">
                      <input
                        type="checkbox"
                        checked={settings.coLeaderContactEnabled}
                        onChange={(e) =>
                          setSettings({ ...settings, coLeaderContactEnabled: e.target.checked })
                        }
                        className="h-4 w-4 accent-[#1677FF]"
                      />
                      <span>{t.linksPanel.coLeaderEnableLabel}</span>
                    </label>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => saveSettings(settings)}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-xl jtx-neon-cta px-6 text-sm font-extrabold text-white"
                    >
                      <Check className="h-4 w-4" />
                      <span>{t.linksPanel.saveBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleResetDefaults}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/15 bg-[#050608] px-5 text-xs font-bold text-zinc-300 hover:border-white/35 hover:text-white"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>{t.linksPanel.resetBtn}</span>
                    </button>
                  </div>
                </div>

                {/* Live Preview Before Saving */}
                <div className="space-y-4 rounded-2xl jtx-dual-border p-6 lg:col-span-5">
                  <h3 className="flex items-center gap-2 text-base font-extrabold text-white">
                    <Eye className="h-4 w-4 text-[#FF2020]" />
                    <span>{t.linksPanel.previewHeading}</span>
                  </h3>

                  <div className="space-y-4 rounded-xl border border-white/10 bg-[#050608] p-4">
                    <div>
                      <p className="mb-2 text-xs font-bold text-zinc-400">
                        {CONTENT[lang].group.title}
                      </p>
                      {settings.whatsappGroupEnabled &&
                      settings.whatsappGroupUrl.trim() &&
                      isValidHttpsUrl(settings.whatsappGroupUrl, true) ? (
                        <div className="inline-flex items-center gap-2 rounded-xl jtx-neon-cta px-4 py-2.5 text-xs font-extrabold text-white">
                          <MessageCircle className="h-4 w-4" />
                          <span>{CONTENT[lang].group.cta}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </div>
                      ) : (
                        <p className="text-xs font-semibold text-zinc-500">
                          {t.linksPanel.hiddenPreview}
                        </p>
                      )}
                    </div>

                    <div className="border-t border-white/10 pt-3">
                      <p className="mb-2 text-xs font-bold text-zinc-400">QOBTAN GAMING</p>
                      {settings.leaderContactEnabled &&
                      settings.leaderContactUrl.trim() &&
                      isValidHttpsUrl(settings.leaderContactUrl, false) ? (
                        <div className="inline-flex items-center gap-2 rounded-lg border border-[#FF2020]/50 bg-[#FF2020]/15 px-3 py-2 text-xs font-bold text-white">
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>{CONTENT[lang].management.contactLeader}</span>
                        </div>
                      ) : (
                        <p className="text-xs font-semibold text-zinc-500">
                          {t.linksPanel.hiddenPreview}
                        </p>
                      )}
                    </div>

                    <div className="border-t border-white/10 pt-3">
                      <p className="mb-2 text-xs font-bold text-zinc-400">MARVEL</p>
                      {settings.coLeaderContactEnabled &&
                      settings.coLeaderContactUrl.trim() &&
                      isValidHttpsUrl(settings.coLeaderContactUrl, false) ? (
                        <div className="inline-flex items-center gap-2 rounded-lg border border-[#1677FF]/50 bg-[#1677FF]/15 px-3 py-2 text-xs font-bold text-white">
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>{CONTENT[lang].management.contactCoLeader}</span>
                        </div>
                      ) : (
                        <p className="text-xs font-semibold text-zinc-500">
                          {t.linksPanel.hiddenPreview}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
