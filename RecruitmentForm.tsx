import { useMemo, useState } from 'react';
import { AlertTriangle, Check, CheckCircle2, Lock, Send, ShieldAlert, Users } from 'lucide-react';
import { CONTENT } from '../i18n/content';
import type {
  ApplicationType,
  DeviceType,
  EvaluationMethod,
  FpsOption,
  Language,
  PositionKey,
  PublicConfig,
} from '../types/esports';

interface RecruitmentFormProps {
  lang: Language;
  config: PublicConfig;
  selectedPosition: PositionKey;
  onSelectPosition: (pos: PositionKey) => void;
  onSubmitted: () => void;
}

export function RecruitmentForm({
  lang,
  config,
  selectedPosition,
  onSelectPosition,
  onSubmitted,
}: RecruitmentFormProps) {
  const t = CONTENT[lang].form;
  const reqItems = CONTENT[lang].requirements.items;

  const [checkedReqs, setCheckedReqs] = useState<boolean[]>(() =>
    Array(reqItems.length).fill(false)
  );
  const [ign, setIgn] = useState('');
  const [age, setAge] = useState('');
  const [deviceType, setDeviceType] = useState<DeviceType>('Android');
  const [fps, setFps] = useState<FpsOption>('90');
  const [deviceModel, setDeviceModel] = useState('');
  const [appType, setAppType] = useState<ApplicationType>('SOLO');
  const [gameId, setGameId] = useState('');
  const [evaluationMethod, setEvaluationMethod] = useState<EvaluationMethod>('in_game_trial');
  const [contactNumber, setContactNumber] = useState('');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{ id: string; type: ApplicationType } | null>(null);

  const allReqsConfirmed = checkedReqs.every(Boolean);

  const handleDeviceChange = (nextDevice: DeviceType) => {
    setDeviceType(nextDevice);
    if (nextDevice === 'Android' && fps === '60') {
      setFps('90');
    }
  };

  const toggleReq = (index: number) => {
    setCheckedReqs((prev) => prev.map((val, i) => (i === index ? !val : val)));
  };

  const confirmAllReqs = () => {
    setCheckedReqs(Array(reqItems.length).fill(true));
  };

  const progressPercent = useMemo(() => {
    const reqScore = checkedReqs.filter(Boolean).length;
    const ageNum = Number(age);
    const fieldChecks = [
      ign.trim().length >= 2,
      Number.isInteger(ageNum) && ageNum >= 15 && ageNum <= 60,
      deviceModel.trim().length >= 2,
      Boolean(deviceType),
      Boolean(fps),
      Boolean(selectedPosition),
    ];
    const total = reqItems.length + fieldChecks.length;
    const completed = reqScore + fieldChecks.filter(Boolean).length;
    return Math.round((completed / total) * 100);
  }, [checkedReqs, ign, age, deviceModel, deviceType, fps, selectedPosition, reqItems.length]);

  const submitApplication = async (submitType: ApplicationType) => {
    setErrorMsg(null);
    if (!config.recruitmentOpen) {
      setErrorMsg(t.errors.closed);
      return;
    }
    if (!allReqsConfirmed) {
      setErrorMsg(t.errors.checklistRequired);
      return;
    }
    if (ign.trim().length < 2) {
      setErrorMsg(t.errors.ignRequired);
      return;
    }
    const ageNum = Number(age);
    if (!Number.isInteger(ageNum) || ageNum < 15 || ageNum > 60) {
      setErrorMsg(t.errors.ageInvalid);
      return;
    }
    if (deviceType === 'Android' && fps === '60') {
      setErrorMsg(t.errors.androidFps);
      return;
    }
    if (deviceModel.trim().length < 2) {
      setErrorMsg(t.errors.deviceModelRequired);
      return;
    }

    setAppType(submitType);
    setSubmitting(true);
    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ign: ign.trim(),
          age: ageNum,
          deviceType,
          fps,
          deviceModel: deviceModel.trim(),
          type: submitType,
          position: selectedPosition,
          gameId: gameId.trim(),
          evaluationMethod,
          contactNumber: contactNumber.trim(),
          notes: notes.trim(),
          requirementsConfirmed: true,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        id?: string;
        type?: ApplicationType;
        error?: string;
      };

      if (!response.ok || !data.ok || !data.id) {
        setErrorMsg(data.error || t.errors.generic);
        return;
      }

      setSuccessData({ id: data.id, type: submitType });
      setIgn('');
      setAge('');
      setDeviceModel('');
      setGameId('');
      setContactNumber('');
      setNotes('');
      setCheckedReqs(Array(reqItems.length).fill(false));
      onSubmitted();
    } catch {
      setErrorMsg(t.errors.generic);
    } finally {
      setSubmitting(false);
    }
  };

  const closedMessage =
    lang === 'ar' ? config.closedMessageAr : config.closedMessageEn;

  return (
    <section id="apply" className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl jtx-dual-border p-6 sm:p-10">
        {/* Header + Status */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <h2 className="text-balance text-3xl font-black tracking-tight text-white sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {t.subtitle}
            </p>
          </div>

          <div className="shrink-0">
            {config.recruitmentOpen ? (
              <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                <span>{t.statusOpenBadge}</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#FF2020]/50 bg-[#FF2020]/10 px-4 py-2 text-xs font-bold text-[#FF2020]">
                <Lock className="h-4 w-4" />
                <span>{t.statusClosedBadge}</span>
              </div>
            )}
          </div>
        </div>

        {/* Recruitment Closed Gate */}
        {!config.recruitmentOpen ? (
          <div className="mt-8 rounded-xl border border-[#FF2020]/40 bg-[#FF2020]/10 p-6 text-center sm:p-10">
            <ShieldAlert className="mx-auto h-12 w-12 text-[#FF2020]" />
            <p className="mt-4 text-xl font-extrabold text-white sm:text-2xl">
              {closedMessage}
            </p>
          </div>
        ) : successData ? (
          <div className="mt-8 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-6 text-center sm:p-10">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
            <h3 className="mt-4 text-2xl font-black text-white">{t.successTitle}</h3>
            <p className="mt-2 text-sm text-zinc-300 sm:text-base">{t.successBody}</p>
            <div className="mt-5 inline-flex items-center gap-3 rounded-lg border border-white/15 bg-[#050608] px-5 py-3">
              <span className="text-xs font-semibold text-zinc-400">{t.refCode}:</span>
              <span className="font-tabular text-base font-bold text-[#1677FF]">
                {successData.id} ({successData.type})
              </span>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => setSuccessData(null)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 bg-[#101218] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:border-[#1677FF]"
              >
                {t.submitAnother}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-8">
            {/* Live Progress Bar */}
            <div className="rounded-xl border border-white/10 bg-[#050608] p-4">
              <div className="flex items-center justify-between gap-4 text-xs font-bold">
                <span className="text-zinc-300">{t.progressLabel}</span>
                <span className="font-tabular text-sm text-[#1677FF]">{progressPercent}%</span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FF2020] to-[#1677FF] transition-transform duration-300 origin-left"
                  style={{
                    transform: `scaleX(${Math.max(0.02, progressPercent / 100)})`,
                    transformOrigin: lang === 'ar' ? 'right' : 'left',
                  }}
                />
              </div>
            </div>

            {/* 7 Requirements Confirmation Checklist */}
            <div className="rounded-xl border border-white/10 bg-[#050608] p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-base font-extrabold text-white sm:text-lg">
                  {t.checklistTitle}
                </h3>
                <button
                  type="button"
                  onClick={confirmAllReqs}
                  className="min-h-[36px] rounded-lg border border-[#1677FF]/40 bg-[#1677FF]/10 px-3 py-1.5 text-xs font-bold text-[#1677FF] transition-colors hover:bg-[#1677FF]/20"
                >
                  {t.checklistConfirmAll}
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {reqItems.map((req, idx) => {
                  const checked = checkedReqs[idx];
                  return (
                    <label
                      key={req.num}
                      className={`flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors ${
                        checked
                          ? 'border-[#1677FF]/50 bg-[#1677FF]/10 text-white'
                          : 'border-white/10 bg-[#101218] text-zinc-300 hover:border-white/25'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleReq(idx)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                          checked
                            ? 'border-[#1677FF] bg-[#1677FF] text-white'
                            : 'border-white/30 bg-[#050608]'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span className="text-xs font-semibold leading-relaxed sm:text-sm">
                        <span className="font-tabular text-[#FF2020]">{req.num}</span> — {req.text}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* 11 Form Fields */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitApplication(appType);
              }}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* 1. IGN */}
                <div>
                  <label htmlFor="jtx-ign" className="mb-2 block text-sm font-bold text-zinc-200">
                    {t.fields.ign} <span className="text-[#FF2020]">*</span>
                  </label>
                  <input
                    id="jtx-ign"
                    type="text"
                    required
                    maxLength={60}
                    value={ign}
                    onChange={(e) => setIgn(e.target.value)}
                    placeholder={t.fields.ignPlaceholder}
                    className="min-h-[46px] w-full rounded-xl border border-white/15 bg-[#050608] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#1677FF] focus:outline-none"
                  />
                </div>

                {/* 2. Age */}
                <div>
                  <label htmlFor="jtx-age" className="mb-2 block text-sm font-bold text-zinc-200">
                    {t.fields.age} <span className="text-[#FF2020]">*</span>
                  </label>
                  <input
                    id="jtx-age"
                    type="number"
                    required
                    min={15}
                    max={60}
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder={t.fields.agePlaceholder}
                    className="font-tabular min-h-[46px] w-full rounded-xl border border-white/15 bg-[#050608] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#1677FF] focus:outline-none"
                  />
                </div>

                {/* 3. Device Type */}
                <div>
                  <span className="mb-2 block text-sm font-bold text-zinc-200">
                    {t.fields.deviceType} <span className="text-[#FF2020]">*</span>
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Android', 'iPhone', 'PC'] as DeviceType[]).map((dev) => (
                      <button
                        key={dev}
                        type="button"
                        onClick={() => handleDeviceChange(dev)}
                        className={`min-h-[46px] rounded-xl border px-3 text-sm font-bold transition-colors ${
                          deviceType === dev
                            ? 'border-[#FF2020] bg-[#FF2020]/15 text-white'
                            : 'border-white/15 bg-[#050608] text-zinc-400 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {dev}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. FPS */}
                <div>
                  <span className="mb-2 block text-sm font-bold text-zinc-200">
                    {t.fields.fps} <span className="text-[#FF2020]">*</span>
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['60', '90', '120'] as FpsOption[]).map((opt) => {
                      const disabledForAndroid = deviceType === 'Android' && opt === '60';
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={disabledForAndroid}
                          onClick={() => setFps(opt)}
                          className={`font-tabular min-h-[46px] rounded-xl border px-3 text-sm font-bold transition-colors ${
                            disabledForAndroid
                              ? 'cursor-not-allowed border-white/5 bg-[#050608]/50 text-zinc-600 line-through'
                              : fps === opt
                                ? 'border-[#1677FF] bg-[#1677FF]/15 text-white'
                                : 'border-white/15 bg-[#050608] text-zinc-400 hover:border-white/30 hover:text-white'
                          }`}
                        >
                          {opt} FPS
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5. Device Model */}
                <div>
                  <label htmlFor="jtx-model" className="mb-2 block text-sm font-bold text-zinc-200">
                    {t.fields.deviceModel} <span className="text-[#FF2020]">*</span>
                  </label>
                  <input
                    id="jtx-model"
                    type="text"
                    required
                    maxLength={80}
                    value={deviceModel}
                    onChange={(e) => setDeviceModel(e.target.value)}
                    placeholder={t.fields.deviceModelPlaceholder}
                    className="min-h-[46px] w-full rounded-xl border border-white/15 bg-[#050608] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#1677FF] focus:outline-none"
                  />
                </div>

                {/* 6. Application Type */}
                <div>
                  <span className="mb-2 block text-sm font-bold text-zinc-200">
                    {t.fields.applicationType} <span className="text-[#FF2020]">*</span>
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(['SOLO', 'ROSTER'] as ApplicationType[]).map((kind) => (
                      <button
                        key={kind}
                        type="button"
                        onClick={() => setAppType(kind)}
                        className={`min-h-[46px] rounded-xl border px-4 text-sm font-extrabold tracking-wide transition-colors ${
                          appType === kind
                            ? 'border-[#1677FF] bg-[#1677FF]/15 text-white'
                            : 'border-white/15 bg-[#050608] text-zinc-400 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {kind}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 7. Desired Position */}
                <div>
                  <label htmlFor="jtx-pos" className="mb-2 block text-sm font-bold text-zinc-200">
                    {t.fields.position} <span className="text-[#FF2020]">*</span>
                  </label>
                  <select
                    id="jtx-pos"
                    value={selectedPosition}
                    onChange={(e) => onSelectPosition(e.target.value as PositionKey)}
                    className="min-h-[46px] w-full rounded-xl border border-white/15 bg-[#050608] px-4 py-2.5 text-sm font-bold text-white focus:border-[#1677FF] focus:outline-none"
                  >
                    <option value="IGL">IGL</option>
                    <option value="FRAGGER">FRAGGER</option>
                    <option value="FREE MAN">FREE MAN</option>
                    <option value="SUPPORTER">SUPPORTER</option>
                  </select>
                </div>

                {/* 8. Game ID (Optional) */}
                <div>
                  <label htmlFor="jtx-gid" className="mb-2 block text-sm font-bold text-zinc-200">
                    {t.fields.gameId}{' '}
                    <span className="text-xs font-normal text-zinc-400">({t.optionalTag})</span>
                  </label>
                  <input
                    id="jtx-gid"
                    type="text"
                    maxLength={32}
                    value={gameId}
                    onChange={(e) => setGameId(e.target.value)}
                    placeholder={t.fields.gameIdPlaceholder}
                    className="font-tabular min-h-[46px] w-full rounded-xl border border-white/15 bg-[#050608] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#1677FF] focus:outline-none"
                  />
                </div>

                {/* 9. Evaluation Method */}
                <div>
                  <span className="mb-2 block text-sm font-bold text-zinc-200">
                    {t.fields.evaluationMethod} <span className="text-[#FF2020]">*</span>
                  </span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setEvaluationMethod('in_game_trial')}
                      className={`min-h-[46px] rounded-xl border px-3 text-xs font-bold transition-colors sm:text-sm ${
                        evaluationMethod === 'in_game_trial'
                          ? 'border-[#FF2020] bg-[#FF2020]/15 text-white'
                          : 'border-white/15 bg-[#050608] text-zinc-400 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {t.fields.evalTrial}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEvaluationMethod('gameplay_video')}
                      className={`min-h-[46px] rounded-xl border px-3 text-xs font-bold transition-colors sm:text-sm ${
                        evaluationMethod === 'gameplay_video'
                          ? 'border-[#1677FF] bg-[#1677FF]/15 text-white'
                          : 'border-white/15 bg-[#050608] text-zinc-400 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {t.fields.evalVideo}
                    </button>
                  </div>
                </div>

                {/* 10. Contact Number (Optional) */}
                <div>
                  <label htmlFor="jtx-contact" className="mb-2 block text-sm font-bold text-zinc-200">
                    {t.fields.contactNumber}{' '}
                    <span className="text-xs font-normal text-zinc-400">({t.optionalTag})</span>
                  </label>
                  <input
                    id="jtx-contact"
                    type="text"
                    maxLength={32}
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder={t.fields.contactNumberPlaceholder}
                    className="font-tabular min-h-[46px] w-full rounded-xl border border-white/15 bg-[#050608] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#1677FF] focus:outline-none"
                  />
                </div>
              </div>

              {/* 11. Notes */}
              <div>
                <label htmlFor="jtx-notes" className="mb-2 block text-sm font-bold text-zinc-200">
                  {t.fields.notes}{' '}
                  <span className="text-xs font-normal text-zinc-400">({t.optionalTag})</span>
                </label>
                <textarea
                  id="jtx-notes"
                  rows={3}
                  maxLength={600}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.fields.notesPlaceholder}
                  className="w-full rounded-xl border border-white/15 bg-[#050608] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#1677FF] focus:outline-none"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-center gap-3 rounded-xl border border-[#FF2020]/50 bg-[#FF2020]/10 px-4 py-3 text-sm font-bold text-[#FF2020]"
                >
                  <AlertTriangle className="h-5 w-5 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Two Separate Submission Options: SOLO & ROSTER */}
              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => submitApplication('SOLO')}
                  className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl border border-[#FF2020]/70 bg-[#FF2020]/15 px-6 py-3.5 text-sm font-extrabold text-white transition-all hover:bg-[#FF2020] hover:shadow-[0_0_28px_rgba(255,32,32,0.45)] disabled:opacity-50 sm:text-base"
                >
                  <Send className="h-4 w-4 shrink-0" />
                  <span>{submitting && appType === 'SOLO' ? t.submitting : t.submitSolo}</span>
                </button>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => submitApplication('ROSTER')}
                  className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl border border-[#1677FF]/70 bg-[#1677FF]/15 px-6 py-3.5 text-sm font-extrabold text-white transition-all hover:bg-[#1677FF] hover:shadow-[0_0_28px_rgba(22,119,255,0.45)] disabled:opacity-50 sm:text-base"
                >
                  <Users className="h-4 w-4 shrink-0" />
                  <span>{submitting && appType === 'ROSTER' ? t.submitting : t.submitRoster}</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
