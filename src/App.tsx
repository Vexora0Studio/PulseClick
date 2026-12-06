import { useCallback, useEffect, useState } from 'react';
import { Eye, EyeOff, RotateCcw, Square } from 'lucide-react';
import { AnySiteGenerator } from './components/AnySiteGenerator';
import { ClickerArena } from './components/ClickerArena';
import { Header } from './components/Header';
import { LandingSections } from './components/LandingSections';
import { MacroStudio } from './components/MacroStudio';
import { SponsorSlot } from './components/SponsorSlot';
import { WindowsDownloadCard } from './components/WindowsDownloadCard';
import { BRAND_NAME } from './config/brand';
import { TRANSLATIONS } from './i18n/translations';
import {
  ClickType,
  RepeatMode,
  WorkspaceTab,
  type ClickerConfig,
  type Locale,
  type SponsorSlotsConfig,
} from './types/clicker';
import { formatDurationMs } from './utils/clickerEngine';

const LOCALE_STORAGE_KEY = 'pulseclick_locale_v1';
const SPONSOR_STORAGE_KEY = 'pulseclick_sponsors_v1';

function loadInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  if (stored === 'en' || stored === 'ar' || stored === 'pt-BR' || stored === 'fr') {
    return stored;
  }
  return 'en';
}

function loadInitialSponsors(): SponsorSlotsConfig {
  if (typeof window === 'undefined') {
    return { topLeaderboard: true, sidebarBox: true, bottomBanner: true };
  }
  try {
    const raw = window.localStorage.getItem(SPONSOR_STORAGE_KEY);
    if (!raw) return { topLeaderboard: true, sidebarBox: true, bottomBanner: true };
    const parsed = JSON.parse(raw);
    return {
      topLeaderboard: Boolean(parsed.topLeaderboard),
      sidebarBox: Boolean(parsed.sidebarBox),
      bottomBanner: Boolean(parsed.bottomBanner),
    };
  } catch {
    return { topLeaderboard: true, sidebarBox: true, bottomBanner: true };
  }
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(loadInitialLocale);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>(WorkspaceTab.Clicker);
  const [sponsors, setSponsors] = useState<SponsorSlotsConfig>(loadInitialSponsors);

  const [clickerConfig, setClickerConfig] = useState<ClickerConfig>({
    interval: { hours: 0, minutes: 0, seconds: 0, milliseconds: 100 },
    clickType: ClickType.Single,
    repeatMode: RepeatMode.Infinite,
    repeatCount: 25,
    humanizer: {
      enabled: true,
      jitterPercent: 15,
      offsetPx: 4,
    },
    stopHotkey: 'Escape',
  });

  const [isClickerRunning, setIsClickerRunning] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [macroClicksCount, setMacroClicksCount] = useState(0);

  const [telemetry, setTelemetry] = useState({
    totalClicks: 0,
    currentCps: 0,
    peakCps: 0,
    consistencyPercent: 0,
    elapsedMs: 0,
    workerActive: false,
  });

  const t = TRANSLATIONS[locale];

  // Apply RTL/LTR and lang attribute immediately & persist locale
  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage quota issues
    }
  }, [locale, t.dir]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SPONSOR_STORAGE_KEY, JSON.stringify(sponsors));
    } catch {
      // Ignore storage quota issues
    }
  }, [sponsors]);

  // Global Emergency Stop & Hotkey listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsClickerRunning(false);
        return;
      }
      if (
        (clickerConfig.stopHotkey === 'F6' && e.key === 'F6') ||
        (clickerConfig.stopHotkey === 'F8' && e.key === 'F8')
      ) {
        e.preventDefault();
        setIsClickerRunning((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [clickerConfig.stopHotkey]);

  const handleTelemetryTick = useCallback(
    (payload: {
      totalClicks: number;
      currentCps: number;
      peakCps: number;
      consistencyPercent: number;
      elapsedMs: number;
      workerActive: boolean;
    }) => {
      setTelemetry(payload);
    },
    []
  );

  const handleMacroClickFired = useCallback(() => {
    setMacroClicksCount((c) => c + 1);
  }, []);

  const anySponsorVisible =
    sponsors.topLeaderboard || sponsors.sidebarBox || sponsors.bottomBanner;

  const toggleAllSponsors = () => {
    const next = !anySponsorVisible;
    setSponsors({
      topLeaderboard: next,
      sidebarBox: next,
      bottomBanner: next,
    });
  };

  const handleResetAll = () => {
    setIsClickerRunning(false);
    setMacroClicksCount(0);
    setResetSignal((n) => n + 1);
  };

  const combinedTotalClicks = telemetry.totalClicks + macroClicksCount;

  return (
    <div className="daylight-canvas min-h-screen text-slate-900">
      <Header locale={locale} onLocaleChange={setLocale} t={t} />

      <main id="workspace" className="mx-auto max-w-7xl px-4 py-5 sm:px-6 space-y-5">
        {/* Top Leaderboard Sponsor Slot */}
        <SponsorSlot
          variant="leaderboard"
          visible={sponsors.topLeaderboard}
          onHide={() => setSponsors((s) => ({ ...s, topLeaderboard: false }))}
          t={t}
        />

        {/* Hero Split: Editorial Headline + Windows (.exe) Download Card */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-1">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-3">
            <h1
              className="font-bold tracking-tight text-slate-950 text-balance"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.65rem)', lineHeight: 1.12 }}
            >
              {t.hero.headline}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 max-w-xl">
              {t.hero.subtitle}
            </p>
          </div>

          <div className="lg:col-span-6">
            <WindowsDownloadCard t={t} />
          </div>
        </section>

        {/* Live Browser Preview / Simulator Header */}
        <div className="border-t border-slate-200/70 pt-5 space-y-4">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-950">
              {t.simulator.heading}
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">{t.simulator.subtext}</p>
          </div>

          {/* Workspace Controls Bar: Module Tabs + Sponsor Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Workspace tools"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl liquid-glass-subtle"
          >
            {(
              [
                [WorkspaceTab.Clicker, t.tabs.clicker],
                [WorkspaceTab.Macro, t.tabs.macro],
                [WorkspaceTab.Generator, t.tabs.generator],
              ] as const
            ).map(([tabValue, label]) => {
              const selected = activeTab === tabValue;
              return (
                <button
                  key={tabValue}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tabValue)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-white/60'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleAllSponsors}
            aria-pressed={anySponsorVisible}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/80 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {anySponsorVisible ? (
              <Eye className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
            ) : (
              <EyeOff className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            )}
            <span>{t.sponsors.toggleLabel}</span>
          </button>
          </div>
        </div>

        {/* Real-Time Telemetry & Safety Strip */}
        <section
          aria-label="Live Telemetry"
          className="liquid-glass rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-semibold">
              {isClickerRunning && (
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full bg-emerald-600"
                />
              )}
              <span className={isClickerRunning ? 'text-emerald-700' : 'text-slate-700'}>
                {isClickerRunning ? t.telemetry.statusRunning : t.telemetry.statusIdle}
              </span>
            </div>

            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>

            <div className="font-mono tabular-nums text-slate-700">
              <span className="text-slate-500 me-1.5">{t.telemetry.elapsed}:</span>
              <span className="font-semibold text-slate-950">
                {formatDurationMs(telemetry.elapsedMs)}
              </span>
            </div>

            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>

            <div className="font-mono tabular-nums text-slate-700">
              <span className="text-slate-500 me-1.5">{t.telemetry.totalClicks}:</span>
              <span data-testid="telemetry-total-clicks" className="font-semibold text-slate-950">
                {combinedTotalClicks}
              </span>
            </div>

            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>

            <div className="font-mono tabular-nums text-slate-700">
              <span className="text-slate-500 me-1.5">{t.telemetry.peakCps}:</span>
              <span className="font-semibold text-slate-950">{telemetry.peakCps.toFixed(1)}</span>
            </div>

            {telemetry.workerActive && (
              <>
                <span aria-hidden="true" className="hidden md:inline text-slate-300">
                  ·
                </span>
                <span className="hidden md:inline text-xs text-slate-500">
                  {t.telemetry.workerActive}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isClickerRunning && (
              <button
                type="button"
                onClick={() => setIsClickerRunning(false)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer whitespace-nowrap"
              >
                <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                <span>{t.telemetry.stopNow} (Esc)</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/85 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-white cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.telemetry.resetSession}</span>
            </button>
          </div>
        </section>

        {/* Active Workspace + Optional Sidebar Sponsor Box */}
        <div
          className={
            sponsors.sidebarBox
              ? 'grid grid-cols-1 xl:grid-cols-12 gap-6 items-start'
              : 'block'
          }
        >
          <div className={sponsors.sidebarBox ? 'xl:col-span-9' : ''}>
            {activeTab === WorkspaceTab.Clicker && (
              <ClickerArena
                config={clickerConfig}
                onConfigChange={setClickerConfig}
                isRunning={isClickerRunning}
                onRunningChange={setIsClickerRunning}
                onTelemetryTick={handleTelemetryTick}
                resetSignal={resetSignal}
                t={t}
              />
            )}

            {activeTab === WorkspaceTab.Macro && (
              <MacroStudio onMacroClickFired={handleMacroClickFired} t={t} />
            )}

            {activeTab === WorkspaceTab.Generator && (
              <AnySiteGenerator clickerConfig={clickerConfig} t={t} />
            )}
          </div>

          {sponsors.sidebarBox && (
            <div className="xl:col-span-3">
              <SponsorSlot
                variant="sidebar"
                visible={sponsors.sidebarBox}
                onHide={() => setSponsors((s) => ({ ...s, sidebarBox: false }))}
                t={t}
              />
            </div>
          )}
        </div>

        {/* Bottom Banner Sponsor Slot */}
        <SponsorSlot
          variant="banner"
          visible={sponsors.bottomBanner}
          onHide={() => setSponsors((s) => ({ ...s, bottomBanner: false }))}
          t={t}
        />

        {/* Educational & Trust Sections */}
        <LandingSections t={t} />
      </main>

      <footer className="mt-16 border-t border-slate-200/70 bg-white/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 py-6 sm:px-6 text-xs text-slate-500">
          <div className="font-semibold text-slate-800">
            {BRAND_NAME} · {t.footer.localExecution}
          </div>
          <p className="text-center sm:text-end">{t.footer.privacyNote}</p>
        </div>
      </footer>
    </div>
  );
}
