import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileCode2,
  MousePointerClick,
  Play,
  ShieldAlert,
  SlidersHorizontal,
  Square,
} from 'lucide-react';
import type { TranslationDictionary } from '../i18n/translations';
import {
  ClickType,
  RepeatMode,
  type ClickRipple,
  type ClickerConfig,
} from '../types/clicker';
import {
  applyHumanizerDelay,
  applyHumanizerOffset,
  calculateTotalIntervalMs,
  computeCpsStats,
  createTimerWorkerScript,
} from '../utils/clickerEngine';
import {
  generateWindowsAhkScript,
  generateWindowsPs1Script,
} from '../utils/windowsScripts';

interface ClickerArenaProps {
  config: ClickerConfig;
  onConfigChange: (next: ClickerConfig) => void;
  isRunning: boolean;
  onRunningChange: (running: boolean) => void;
  onTelemetryTick: (payload: {
    totalClicks: number;
    currentCps: number;
    peakCps: number;
    consistencyPercent: number;
    elapsedMs: number;
    workerActive: boolean;
  }) => void;
  resetSignal: number;
  t: TranslationDictionary;
}

export function ClickerArena({
  config,
  onConfigChange,
  isRunning,
  onRunningChange,
  onTelemetryTick,
  resetSignal,
  t,
}: ClickerArenaProps) {
  const padRef = useRef<HTMLDivElement | null>(null);
  const workerRef = useRef<Worker | null>(null);
  const workerBlobUrlRef = useRef<string | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);
  const runningRef = useRef(isRunning);
  const configRef = useRef(config);
  const autoRunCountRef = useRef(0);
  const runStartTimeRef = useRef<number | null>(null);
  const rippleIdRef = useRef(0);

  const [manualClicks, setManualClicks] = useState(0);
  const [autoClicks, setAutoClicks] = useState(0);
  const [timestamps, setTimestamps] = useState<number[]>([]);
  const [peakCps, setPeakCps] = useState(0);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);
  const [rightClickNotice, setRightClickNotice] = useState(false);
  const [workerReady, setWorkerReady] = useState(false);
  const [nowTick, setNowTick] = useState(() => Date.now());
  const [accumulatedElapsedMs, setAccumulatedElapsedMs] = useState(0);

  runningRef.current = isRunning;
  configRef.current = config;

  const baseIntervalMs = useMemo(
    () => calculateTotalIntervalMs(config.interval),
    [config.interval]
  );

  // Rolling CPS & consistency stats
  const stats = useMemo(
    () => computeCpsStats(timestamps, nowTick),
    [timestamps, nowTick]
  );

  // Keep peak CPS updated
  useEffect(() => {
    if (stats.currentCps > peakCps) {
      setPeakCps(stats.currentCps);
    }
  }, [stats.currentCps, peakCps]);

  // Refresh rolling CPS window smoothly (10Hz) while running or while recent clicks are decaying
  useEffect(() => {
    const hasRecent = timestamps.length > 0 && nowTick - timestamps[timestamps.length - 1] < 3500;
    if (!isRunning && !hasRecent) return;

    const id = window.setInterval(() => {
      setNowTick(Date.now());
    }, 100);
    return () => window.clearInterval(id);
  }, [isRunning, timestamps, nowTick]);

  // Sync telemetry upward
  useEffect(() => {
    const activeSlice =
      isRunning && runStartTimeRef.current !== null
        ? Math.max(0, nowTick - runStartTimeRef.current)
        : 0;
    onTelemetryTick({
      totalClicks: manualClicks + autoClicks,
      currentCps: stats.currentCps,
      peakCps: Math.max(peakCps, stats.currentCps),
      consistencyPercent: stats.consistencyPercent,
      elapsedMs: accumulatedElapsedMs + activeSlice,
      workerActive: workerReady,
    });
  }, [
    manualClicks,
    autoClicks,
    stats.currentCps,
    stats.consistencyPercent,
    peakCps,
    isRunning,
    nowTick,
    accumulatedElapsedMs,
    workerReady,
    onTelemetryTick,
  ]);

  // Reset session when parent triggers reset
  useEffect(() => {
    if (resetSignal === 0) return;
    setManualClicks(0);
    setAutoClicks(0);
    setTimestamps([]);
    setPeakCps(0);
    setRipples([]);
    setRightClickNotice(false);
    setAccumulatedElapsedMs(0);
    autoRunCountRef.current = 0;
    runStartTimeRef.current = null;
  }, [resetSignal]);

  const spawnRipple = useCallback(
    (x: number, y: number, source: 'manual' | 'auto', clickType: ClickType) => {
      const id = ++rippleIdRef.current;
      setRipples((prev) => [...prev.slice(-14), { id, x, y, source, clickType }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 420);
    },
    []
  );

  const recordClick = useCallback(
    (source: 'manual' | 'auto', x: number, y: number, clickType: ClickType) => {
      const ts = Date.now();
      setNowTick(ts);
      setTimestamps((prev) => [...prev.slice(-240), ts]);
      if (source === 'manual') {
        setManualClicks((c) => c + 1);
      } else {
        setAutoClicks((c) => c + 1);
      }
      if (clickType === ClickType.Right) {
        setRightClickNotice(true);
      }
      spawnRipple(x, y, source, clickType);
    },
    [spawnRipple]
  );

  const scheduleNextAutoTick = useCallback(() => {
    if (!runningRef.current) return;
    const cfg = configRef.current;
    const baseMs = calculateTotalIntervalMs(cfg.interval);
    const delayMs = cfg.humanizer.enabled
      ? applyHumanizerDelay(baseMs, cfg.humanizer.jitterPercent)
      : baseMs;

    if (workerRef.current) {
      workerRef.current.postMessage({ type: 'schedule', delayMs });
    } else {
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
      fallbackTimerRef.current = window.setTimeout(() => {
        if (!runningRef.current) return;
        handleAutoTick();
      }, delayMs);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAutoTick = useCallback(() => {
    if (!runningRef.current) return;
    const cfg = configRef.current;

    if (cfg.repeatMode === RepeatMode.Finite && autoRunCountRef.current >= cfg.repeatCount) {
      onRunningChange(false);
      return;
    }

    autoRunCountRef.current += 1;

    const rect = padRef.current?.getBoundingClientRect();
    const width = rect?.width || 320;
    const height = rect?.height || 240;
    const baseX = width / 2;
    const baseY = height / 2;
    const coords = cfg.humanizer.enabled
      ? applyHumanizerOffset(baseX, baseY, cfg.humanizer.offsetPx, { width, height })
      : { x: baseX, y: baseY };

    const countIncrement = cfg.clickType === ClickType.Double ? 2 : 1;
    for (let i = 0; i < countIncrement; i += 1) {
      recordClick('auto', coords.x, coords.y, cfg.clickType);
    }

    if (cfg.repeatMode === RepeatMode.Finite && autoRunCountRef.current >= cfg.repeatCount) {
      onRunningChange(false);
      return;
    }

    scheduleNextAutoTick();
  }, [onRunningChange, recordClick, scheduleNextAutoTick]);

  // Initialize inline Web Worker on mount & clean up on unmount
  useEffect(() => {
    try {
      const script = createTimerWorkerScript();
      const blob = new Blob([script], { type: 'application/javascript' });
      const url = URL.createObjectURL(blob);
      const worker = new Worker(url);
      workerBlobUrlRef.current = url;
      workerRef.current = worker;
      setWorkerReady(true);

      worker.onmessage = (event) => {
        if (event.data?.type === 'tick') {
          handleAutoTick();
        }
      };

      worker.onerror = () => {
        setWorkerReady(false);
      };
    } catch {
      setWorkerReady(false);
    }

    return () => {
      if (workerRef.current) {
        workerRef.current.postMessage({ type: 'cancel' });
        workerRef.current.terminate();
        workerRef.current = null;
      }
      if (workerBlobUrlRef.current) {
        URL.revokeObjectURL(workerBlobUrlRef.current);
        workerBlobUrlRef.current = null;
      }
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
    };
  }, [handleAutoTick]);

  // Start / Stop side effect
  useEffect(() => {
    if (isRunning) {
      autoRunCountRef.current = 0;
      runStartTimeRef.current = Date.now();
      scheduleNextAutoTick();
    } else {
      if (runStartTimeRef.current !== null) {
        const delta = Math.max(0, Date.now() - runStartTimeRef.current);
        setAccumulatedElapsedMs((prev) => prev + delta);
        runStartTimeRef.current = null;
      }
      if (workerRef.current) {
        workerRef.current.postMessage({ type: 'cancel' });
      }
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
    }
  }, [isRunning, scheduleNextAutoTick]);

  const handlePadClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX > 0 ? e.clientX - rect.left : rect.width / 2;
    const y = e.clientY > 0 ? e.clientY - rect.top : rect.height / 2;
    recordClick('manual', x, y, ClickType.Single);
  };

  const handlePadContextMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX > 0 ? e.clientX - rect.left : rect.width / 2;
    const y = e.clientY > 0 ? e.clientY - rect.top : rect.height / 2;
    recordClick('manual', x, y, ClickType.Right);
  };

  const maxBucket = Math.max(1, ...stats.buckets);

  const updateIntervalField = (field: keyof ClickerConfig['interval'], raw: string) => {
    const parsed = Math.max(0, Math.floor(Number(raw) || 0));
    onConfigChange({
      ...config,
      interval: {
        ...config.interval,
        [field]: parsed,
      },
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive Target Pad & Live CPS Telemetry */}
      <div className="lg:col-span-7 liquid-glass rounded-3xl p-6 flex flex-col justify-between gap-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">{t.clicker.arenaTitle}</h2>
            <p className="mt-1 text-sm text-slate-600">{t.clicker.arenaHint}</p>
          </div>

          <div className="text-end shrink-0">
            <div className="font-mono text-3xl font-semibold tracking-tight text-slate-950 tabular-nums">
              {stats.currentCps.toFixed(1)}
            </div>
            <div className="text-xs font-medium text-slate-500">{t.clicker.liveCps}</div>
          </div>
        </div>

        {/* Interactive Click Surface */}
        <div ref={padRef} className="relative">
          <button
            type="button"
            data-testid="cps-target-pad"
            onClick={handlePadClick}
            onContextMenu={handlePadContextMenu}
            aria-label={t.clicker.tapHere}
            className={`group relative w-full min-h-[250px] rounded-2xl border transition-all duration-150 overflow-hidden cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              isRunning
                ? 'border-sky-500/45 bg-gradient-to-b from-sky-50/90 to-white/95 shadow-inner'
                : 'border-slate-200/90 bg-gradient-to-b from-slate-50/80 to-white/95 hover:border-slate-300'
            }`}
          >
            <div className="relative z-10 flex flex-col items-center justify-center gap-3 px-6 py-10">
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl border transition-transform duration-150 group-active:scale-95 ${
                  isRunning
                    ? 'border-sky-200 bg-sky-500/10 text-sky-700'
                    : 'border-slate-200 bg-white text-slate-700 shadow-sm'
                }`}
              >
                <MousePointerClick className="h-6 w-6" aria-hidden="true" />
              </div>

              <span className="text-base font-semibold text-slate-900">{t.clicker.tapHere}</span>

              <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
                <span>
                  {t.clicker.manualSource}: {manualClicks}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {t.clicker.autoSource}: {autoClicks}
                </span>
              </div>
            </div>

            <AnimatePresence>
              {ripples.map((ripple) => (
                <motion.span
                  key={ripple.id}
                  initial={{ opacity: 0.55, scale: 0.25 }}
                  animate={{ opacity: 0, scale: 2.3 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    left: ripple.x - 28,
                    top: ripple.y - 28,
                    width: 56,
                    height: 56,
                  }}
                  aria-hidden="true"
                  className={`pointer-events-none absolute rounded-full border-2 ${
                    ripple.clickType === ClickType.Right
                      ? 'border-amber-500/70 bg-amber-400/15'
                      : ripple.source === 'auto'
                        ? 'border-sky-600/70 bg-sky-400/15'
                        : 'border-slate-700/50 bg-slate-400/15'
                  }`}
                />
              ))}
            </AnimatePresence>
          </button>

          {rightClickNotice && (
            <p className="mt-2 text-xs font-medium text-amber-700">
              {t.clicker.lastRightClickNotice}
            </p>
          )}
        </div>

        {/* 3-Second Cadence Sparkline */}
        <div className="border-t border-slate-200/70 pt-4">
          <div className="flex items-center justify-between text-xs text-slate-600 mb-3">
            <span className="font-medium">{t.clicker.consistencyChartTitle}</span>
            <span className="font-mono tabular-nums">
              {t.telemetry.consistency}: {stats.consistencyPercent}%
            </span>
          </div>
          <div
            className="grid grid-cols-12 items-end gap-1.5 h-14"
            role="img"
            aria-label={`${t.clicker.consistencyChartTitle}: ${stats.consistencyPercent}%`}
          >
            {stats.buckets.map((count, index) => {
              const heightPct = count === 0 ? 10 : Math.max(18, Math.round((count / maxBucket) * 100));
              return (
                <div
                  key={index}
                  className="h-full flex items-end"
                  title={`${count} clicks`}
                >
                  <div
                    className={`w-full rounded-md transition-all duration-150 ${
                      count > 0 ? 'bg-sky-600/75' : 'bg-slate-200/80'
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Controls Column */}
      <div className="lg:col-span-5 liquid-glass rounded-3xl p-6 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          {/* Interval Section */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-semibold text-slate-900">{t.clicker.intervalTitle}</h3>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {t.clicker.effectiveRate}: {baseIntervalMs} ms
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              {(
                [
                  ['hours', t.clicker.hours],
                  ['minutes', t.clicker.minutes],
                  ['seconds', t.clicker.seconds],
                  ['milliseconds', t.clicker.milliseconds],
                ] as const
              ).map(([field, label]) => (
                <div key={field}>
                  <label
                    htmlFor={`interval-${field}`}
                    className="block text-xs font-medium text-slate-600 mb-1"
                  >
                    {label}
                  </label>
                  <input
                    id={`interval-${field}`}
                    type="number"
                    min={0}
                    value={config.interval[field]}
                    onChange={(e) => updateIntervalField(field, e.target.value)}
                    className="liquid-input w-full rounded-xl px-2.5 py-2 text-sm font-mono tabular-nums text-slate-900"
                  />
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-500">{t.clicker.minIntervalNote}</p>
          </div>

          {/* Click Behavior & Repeat */}
          <div className="border-t border-slate-200/70 pt-5 space-y-4">
            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-2">
                {t.clicker.clickType}
              </span>
              <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100/90 border border-slate-200/70">
                {(
                  [
                    [ClickType.Single, t.clicker.singleClick],
                    [ClickType.Double, t.clicker.doubleClick],
                    [ClickType.Right, t.clicker.rightClick],
                  ] as const
                ).map(([typeValue, label]) => (
                  <button
                    key={typeValue}
                    type="button"
                    onClick={() => onConfigChange({ ...config, clickType: typeValue })}
                    className={`rounded-lg px-2.5 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      config.clickType === typeValue
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-2">
                {t.clicker.repeatTitle}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex-1 grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100/90 border border-slate-200/70">
                  <button
                    type="button"
                    onClick={() =>
                      onConfigChange({ ...config, repeatMode: RepeatMode.Infinite })
                    }
                    className={`rounded-lg px-2.5 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      config.repeatMode === RepeatMode.Infinite
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.clicker.infiniteLoop}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onConfigChange({ ...config, repeatMode: RepeatMode.Finite })
                    }
                    className={`rounded-lg px-2.5 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      config.repeatMode === RepeatMode.Finite
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.clicker.finiteCount}
                  </button>
                </div>

                {config.repeatMode === RepeatMode.Finite && (
                  <div className="w-24">
                    <label htmlFor="repeat-count-input" className="sr-only">
                      {t.clicker.repeatPlaceholder}
                    </label>
                    <input
                      id="repeat-count-input"
                      type="number"
                      min={1}
                      value={config.repeatCount}
                      onChange={(e) =>
                        onConfigChange({
                          ...config,
                          repeatCount: Math.max(1, Math.floor(Number(e.target.value) || 1)),
                        })
                      }
                      className="liquid-input w-full rounded-xl px-3 py-2 text-sm font-mono tabular-nums text-slate-900"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Anti-Detection Humanizer */}
          <div className="border-t border-slate-200/70 pt-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-slate-700" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-slate-900">
                    {t.clicker.humanizerTitle}
                  </h3>
                </div>
                <p className="mt-1 text-xs text-slate-600">{t.clicker.humanizerDesc}</p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={config.humanizer.enabled}
                aria-label={t.clicker.humanizerTitle}
                onClick={() =>
                  onConfigChange({
                    ...config,
                    humanizer: {
                      ...config.humanizer,
                      enabled: !config.humanizer.enabled,
                    },
                  })
                }
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
                  config.humanizer.enabled
                    ? 'bg-slate-900 border-slate-900'
                    : 'bg-slate-200 border-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                    config.humanizer.enabled
                      ? 'translate-x-6 rtl:-translate-x-6'
                      : 'translate-x-1 rtl:-translate-x-1'
                  }`}
                />
              </button>
            </div>

            {config.humanizer.enabled && (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="jitter-slider" className="font-medium text-slate-700">
                      {t.clicker.jitterLabel}
                    </label>
                    <span className="font-mono tabular-nums text-slate-900">
                      ±{config.humanizer.jitterPercent}%
                    </span>
                  </div>
                  <input
                    id="jitter-slider"
                    type="range"
                    min={0}
                    max={35}
                    value={config.humanizer.jitterPercent}
                    onChange={(e) =>
                      onConfigChange({
                        ...config,
                        humanizer: {
                          ...config.humanizer,
                          jitterPercent: Number(e.target.value),
                        },
                      })
                    }
                    className="liquid-slider w-full"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="offset-slider" className="font-medium text-slate-700">
                      {t.clicker.offsetLabel}
                    </label>
                    <span className="font-mono tabular-nums text-slate-900">
                      ±{config.humanizer.offsetPx} px
                    </span>
                  </div>
                  <input
                    id="offset-slider"
                    type="range"
                    min={0}
                    max={16}
                    value={config.humanizer.offsetPx}
                    onChange={(e) =>
                      onConfigChange({
                        ...config,
                        humanizer: {
                          ...config.humanizer,
                          offsetPx: Number(e.target.value),
                        },
                      })
                    }
                    className="liquid-slider w-full"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Primary Action & Hotkey Footer */}
        <div className="border-t border-slate-200/70 pt-5 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="stop-hotkey-select" className="text-xs font-medium text-slate-600">
              {t.clicker.stopHotkeyLabel}
            </label>
            <select
              id="stop-hotkey-select"
              value={config.stopHotkey}
              onChange={(e) => onConfigChange({ ...config, stopHotkey: e.target.value })}
              className="liquid-input rounded-lg px-2.5 py-1.5 text-xs font-mono text-slate-800 cursor-pointer"
            >
              <option value="Escape">Esc</option>
              <option value="F6">Esc + F6</option>
              <option value="F8">Esc + F8</option>
            </select>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            onClick={() => onRunningChange(!isRunning)}
            className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-2xl px-6 py-3 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              isRunning
                ? 'bg-rose-600 text-white hover:bg-rose-700 shadow-lg shadow-rose-600/15'
                : 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/15'
            }`}
          >
            {isRunning ? (
              <>
                <Square className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>{t.clicker.stopAutoClicker}</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>{t.clicker.startAutoClicker}</span>
              </>
            )}
          </motion.button>

          <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
            <ShieldAlert className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span>{t.telemetry.emergencyStopHint}: Esc</span>
          </p>

          {/* Export configured simulator settings as Windows .ahk or .ps1 script */}
          <div className="border-t border-slate-200/70 pt-3.5 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
              <FileCode2 className="h-3.5 w-3.5 text-sky-700 shrink-0" aria-hidden="true" />
              <span>{t.simulator.exportWindowsScript}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  const content = generateWindowsAhkScript(config);
                  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
                  const url = URL.createObjectURL(blob);
                  const link = document.createElement('a');
                  link.href = url;
                  link.download = 'pulseclick-autoclicker.ahk';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                  URL.revokeObjectURL(url);
                }}
                className="rounded-xl border border-slate-200 bg-white/85 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.simulator.exportAhk}
              </button>
              <button
                type="button"
                onClick={() => {
                  const content = generateWindowsPs1Script(config);
                  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
                  const url = URL.createObjectURL(blob);
                  const link = document.createElement('a');
                  link.href = url;
                  link.download = 'pulseclick-autoclicker.ps1';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                  URL.revokeObjectURL(url);
                }}
                className="rounded-xl border border-slate-200 bg-white/85 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.simulator.exportPs1}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
