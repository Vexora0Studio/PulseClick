import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Download,
  FolderOpen,
  Play,
  PlusCircle,
  Save,
  Square,
  Trash2,
  Upload,
} from 'lucide-react';
import type { TranslationDictionary } from '../i18n/translations';
import { ClickType, type MacroPreset, type MacroStep } from '../types/clicker';
import {
  exportMacroPresetJson,
  loadSavedMacros,
  normalizeMacroSteps,
  saveMacroPresets,
  validateMacroPresetJson,
} from '../utils/macroStorage';

interface MacroStudioProps {
  onMacroClickFired: () => void;
  t: TranslationDictionary;
}

export function MacroStudio({ onMacroClickFired, t }: MacroStudioProps) {
  const [presets, setPresets] = useState<MacroPreset[]>(() => loadSavedMacros());
  const [steps, setSteps] = useState<MacroStep[]>(() => loadSavedMacros()[0]?.steps || []);
  const [presetName, setPresetName] = useState<string>(
    () => loadSavedMacros()[0]?.name || 'Custom Macro'
  );
  const [loopCount, setLoopCount] = useState<number>(
    () => loadSavedMacros()[0]?.loopCount ?? 2
  );

  const [isPlaying, setIsPlaying] = useState(false);
  const [activeStepId, setActiveStepId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState('');
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; text: string } | null>(
    null
  );

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const playingRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const stepsRef = useRef(steps);
  const loopCountRef = useRef(loopCount);

  stepsRef.current = steps;
  loopCountRef.current = loopCount;
  playingRef.current = isPlaying;

  // Persist preset list whenever presets change
  useEffect(() => {
    saveMacroPresets(presets);
  }, [presets]);

  // Escape key emergency stop for Macro playback
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && playingRef.current) {
        setIsPlaying(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Playback engine
  const stopPlayback = useCallback(() => {
    setIsPlaying(false);
    setActiveStepId(null);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setActiveStepId(null);
      return;
    }

    const currentSteps = stepsRef.current;
    if (currentSteps.length === 0) {
      setIsPlaying(false);
      return;
    }

    let stepIndex = 0;
    let completedLoops = 0;

    const runStep = () => {
      if (!playingRef.current) return;
      const list = stepsRef.current;
      if (list.length === 0) {
        stopPlayback();
        return;
      }

      if (stepIndex >= list.length) {
        completedLoops += 1;
        const maxLoops = loopCountRef.current;
        if (maxLoops > 0 && completedLoops >= maxLoops) {
          stopPlayback();
          return;
        }
        stepIndex = 0;
      }

      const step = list[stepIndex];
      setActiveStepId(step.id);
      onMacroClickFired();

      stepIndex += 1;
      timerRef.current = window.setTimeout(runStep, Math.max(10, step.waitAfterMs));
    };

    runStep();

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPlaying, onMacroClickFired, stopPlayback]);

  // Canvas click drops a new numbered target pin
  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (draggingId || isPlaying) return;
    if ((e.target as HTMLElement).closest('button[data-macro-pin="true"]')) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const xPercent = Math.round(((e.clientX - rect.left) / rect.width) * 1000) / 10;
    const yPercent = Math.round(((e.clientY - rect.top) / rect.height) * 1000) / 10;

    const nextOrder = steps.length + 1;
    const newStep: MacroStep = {
      id: `step-${Date.now()}-${nextOrder}`,
      order: nextOrder,
      xPercent: Math.max(4, Math.min(96, xPercent)),
      yPercent: Math.max(6, Math.min(94, yPercent)),
      clickType: ClickType.Single,
      waitAfterMs: 250,
      label: `Target ${nextOrder}`,
    };

    setSteps((prev) => normalizeMacroSteps([...prev, newStep]));
  };

  // Dragging pins smoothly with Pointer Events
  const handlePinPointerDown = (stepId: string, e: React.PointerEvent<HTMLButtonElement>) => {
    if (isPlaying) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraggingId(stepId);
  };

  const handlePinPointerMove = (stepId: string, e: React.PointerEvent<HTMLButtonElement>) => {
    if (draggingId !== stepId || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const xPercent = Math.max(4, Math.min(96, ((e.clientX - rect.left) / rect.width) * 100));
    const yPercent = Math.max(6, Math.min(94, ((e.clientY - rect.top) / rect.height) * 100));

    setSteps((prev) =>
      prev.map((s) =>
        s.id === stepId
          ? {
              ...s,
              xPercent: Math.round(xPercent * 10) / 10,
              yPercent: Math.round(yPercent * 10) / 10,
            }
          : s
      )
    );
  };

  const handlePinPointerUp = () => {
    if (draggingId) {
      window.setTimeout(() => setDraggingId(null), 0);
    }
  };

  const handleUpdateStep = (id: string, patch: Partial<MacroStep>) => {
    setSteps((prev) =>
      normalizeMacroSteps(prev.map((step) => (step.id === id ? { ...step, ...patch } : step)))
    );
  };

  const handleRemoveStep = (id: string) => {
    setSteps((prev) => normalizeMacroSteps(prev.filter((step) => step.id !== id)));
  };

  const handleSavePreset = () => {
    if (steps.length === 0) return;
    const cleanName = presetName.trim() || `Macro ${presets.length + 1}`;
    const newPreset: MacroPreset = {
      id: `preset-${Date.now()}`,
      name: cleanName,
      steps: normalizeMacroSteps(steps),
      loopCount,
      updatedAt: Date.now(),
    };
    setPresets((prev) => [newPreset, ...prev.slice(0, 11)]);
    setFeedback({ kind: 'success', text: t.macro.savedToast });
  };

  const handleLoadPreset = (preset: MacroPreset) => {
    stopPlayback();
    setPresetName(preset.name);
    setLoopCount(preset.loopCount);
    setSteps(normalizeMacroSteps(preset.steps));
  };

  const handleDeletePreset = (id: string) => {
    setPresets((prev) => prev.filter((p) => p.id !== id));
  };

  const handleExportJson = () => {
    const json = exportMacroPresetJson({
      id: 'export',
      name: presetName.trim() || 'PulseClick Macro',
      loopCount,
      steps,
      updatedAt: Date.now(),
    });
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(presetName.trim() || 'macro').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateMacroPresetJson(importText);
    if (!res.ok) {
      setFeedback({
        kind: 'error',
        text:
          res.errorKey === 'invalidJson'
            ? t.macro.importErrorInvalidJson
            : t.macro.importErrorInvalidSchema,
      });
      return;
    }

    setPresets((prev) => [res.preset, ...prev]);
    handleLoadPreset(res.preset);
    setImportText('');
    setImportOpen(false);
    setFeedback({ kind: 'success', text: t.macro.importSuccess });
  };

  const activeStep = steps.find((s) => s.id === activeStepId) || null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive Target Pin Canvas */}
      <div className="lg:col-span-7 liquid-glass rounded-3xl p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">{t.macro.canvasTitle}</h2>
            <p className="mt-1 text-sm text-slate-600">{t.macro.canvasHint}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                stopPlayback();
                setSteps([]);
              }}
              disabled={steps.length === 0}
              className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-white disabled:opacity-45 cursor-pointer transition-colors whitespace-nowrap"
            >
              {t.macro.clearCanvas}
            </button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => (isPlaying ? stopPlayback() : setIsPlaying(true))}
              disabled={steps.length === 0}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer disabled:opacity-45 whitespace-nowrap ${
                isPlaying ? 'bg-rose-600 hover:bg-rose-700' : 'bg-slate-900 hover:bg-slate-800'
              }`}
            >
              {isPlaying ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>{t.macro.stopMacro}</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>{t.macro.playMacro}</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Sandbox Canvas */}
        <div
          ref={canvasRef}
          data-testid="macro-canvas"
          role="region"
          aria-label={t.macro.canvasTitle}
          onClick={handleCanvasClick}
          className="relative min-h-[340px] flex-1 rounded-2xl border border-slate-200/90 bg-gradient-to-br from-slate-50/90 via-white to-sky-50/40 overflow-hidden cursor-crosshair select-none"
          style={{
            backgroundImage:
              'radial-gradient(rgba(148, 163, 184, 0.25) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        >
          {/* SVG Path Connectors */}
          {steps.length > 1 && (
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polyline
                fill="none"
                stroke="#0284C7"
                strokeOpacity="0.35"
                strokeWidth="0.6"
                strokeDasharray="1.6 1.2"
                points={steps.map((s) => `${s.xPercent},${s.yPercent}`).join(' ')}
              />
            </svg>
          )}

          {steps.length === 0 ? (
            <div className="pointer-events-none flex h-full min-h-[340px] flex-col items-center justify-center p-8 text-center">
              <PlusCircle className="h-8 w-8 text-slate-400 mb-3" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-800">{t.macro.emptyCanvasTitle}</p>
              <p className="mt-1 max-w-xs text-xs text-slate-500">{t.macro.emptyCanvasDesc}</p>
            </div>
          ) : (
            steps.map((step) => {
              const isActive = activeStepId === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  data-macro-pin="true"
                  aria-label={`Target ${step.order}: ${step.label}`}
                  onPointerDown={(e) => handlePinPointerDown(step.id, e)}
                  onPointerMove={(e) => handlePinPointerMove(step.id, e)}
                  onPointerUp={handlePinPointerUp}
                  style={{
                    left: `${step.xPercent}%`,
                    top: `${step.yPercent}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-transform cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    isActive
                      ? 'scale-125 border-sky-600 bg-sky-600 text-white shadow-lg shadow-sky-600/30'
                      : 'border-white bg-slate-900 text-white shadow-md hover:scale-110'
                  }`}
                >
                  {step.order}
                </button>
              );
            })
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
          <span>
            {activeStep
              ? `${t.macro.activeStepLabel}: #${activeStep.order} (${activeStep.label})`
              : t.macro.addStepHint}
          </span>

          <div className="flex items-center gap-2">
            <label htmlFor="macro-loop-count" className="font-medium text-slate-700">
              {t.macro.loopCountLabel}
            </label>
            <input
              id="macro-loop-count"
              type="number"
              min={0}
              value={loopCount}
              onChange={(e) => setLoopCount(Math.max(0, Math.floor(Number(e.target.value) || 0)))}
              className="liquid-input w-20 rounded-lg px-2.5 py-1 text-xs font-mono tabular-nums text-slate-900"
            />
            <span className="text-slate-500">({t.macro.infiniteZeroHint})</span>
          </div>
        </div>
      </div>

      {/* Step Sequence Editor & Presets */}
      <div className="lg:col-span-5 liquid-glass rounded-3xl p-6 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 whitespace-nowrap">
              {t.macro.sequenceTitle} ({steps.length})
            </h3>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleExportJson}
                disabled={steps.length === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-white disabled:opacity-45 cursor-pointer whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.macro.exportJson}</span>
              </button>
              <button
                type="button"
                onClick={() => setImportOpen((o) => !o)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-white cursor-pointer whitespace-nowrap"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.macro.importJson}</span>
              </button>
            </div>
          </div>

          {feedback && (
            <div
              role="status"
              className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                feedback.kind === 'error'
                  ? 'border-rose-200 bg-rose-50 text-rose-800'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-800'
              }`}
            >
              {feedback.text}
            </div>
          )}

          {importOpen && (
            <form onSubmit={handleImportSubmit} className="space-y-2 border-b border-slate-200/70 pb-4">
              <label htmlFor="macro-import-json" className="sr-only">
                {t.macro.importJson}
              </label>
              <textarea
                id="macro-import-json"
                rows={4}
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                placeholder='{"name": "Demo", "loopCount": 1, "steps": [{"xPercent": 50, "yPercent": 50, "clickType": "single", "waitAfterMs": 200}]}'
                className="liquid-input w-full rounded-xl p-2.5 text-xs font-mono text-slate-900"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="submit"
                  className="rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                >
                  {t.macro.importJson}
                </button>
              </div>
            </form>
          )}

          {/* Steps Table/List */}
          <div className="max-h-[240px] overflow-y-auto divide-y divide-slate-200/70 pe-1">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`py-2.5 space-y-2 transition-colors ${
                  activeStepId === step.id ? 'bg-sky-50/70 rounded-lg px-2 -mx-2' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-6 font-mono text-xs font-bold text-slate-500 tabular-nums shrink-0">
                    #{step.order}
                  </span>

                  <input
                    type="text"
                    value={step.label}
                    aria-label={`${t.macro.stepLabelPlaceholder} ${step.order}`}
                    onChange={(e) => handleUpdateStep(step.id, { label: e.target.value })}
                    className="liquid-input min-w-0 flex-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-900"
                  />

                  <button
                    type="button"
                    onClick={() => handleRemoveStep(step.id)}
                    aria-label={`${t.macro.removeStep} ${step.order}`}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 ps-8">
                  <select
                    value={step.clickType}
                    aria-label={`Click type for step ${step.order}`}
                    onChange={(e) =>
                      handleUpdateStep(step.id, { clickType: e.target.value as ClickType })
                    }
                    className="liquid-input flex-1 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 cursor-pointer"
                  >
                    <option value={ClickType.Single}>{t.clicker.singleClick}</option>
                    <option value={ClickType.Double}>{t.clicker.doubleClick}</option>
                    <option value={ClickType.Right}>{t.clicker.rightClick}</option>
                  </select>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <input
                      type="number"
                      min={10}
                      value={step.waitAfterMs}
                      aria-label={`${t.macro.waitMsLabel} ${step.order}`}
                      onChange={(e) =>
                        handleUpdateStep(step.id, {
                          waitAfterMs: Math.max(10, Number(e.target.value) || 100),
                        })
                      }
                      className="liquid-input w-20 rounded-lg px-2 py-1.5 text-xs font-mono tabular-nums text-slate-900"
                    />
                    <span className="text-[11px] font-mono text-slate-500">ms</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Local Presets Section */}
        <div className="border-t border-slate-200/70 pt-5 space-y-3">
          <h3 className="text-sm font-semibold text-slate-900">{t.macro.presetsTitle}</h3>

          <div className="flex items-center gap-2">
            <label htmlFor="preset-name-input" className="sr-only">
              {t.macro.presetNamePlaceholder}
            </label>
            <input
              id="preset-name-input"
              type="text"
              value={presetName}
              onChange={(e) => setPresetName(e.target.value)}
              placeholder={t.macro.presetNamePlaceholder}
              className="liquid-input min-w-0 flex-1 rounded-xl px-3 py-2 text-xs text-slate-900"
            />
            <button
              type="button"
              onClick={handleSavePreset}
              disabled={steps.length === 0}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-45 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.macro.savePreset}</span>
            </button>
          </div>

          <div className="max-h-[130px] overflow-y-auto divide-y divide-slate-200/60">
            {presets.map((preset) => (
              <div key={preset.id} className="flex items-center justify-between gap-2 py-2">
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-slate-800">
                    {preset.name}
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 tabular-nums">
                    {preset.steps.length} steps · {preset.loopCount === 0 ? '∞' : `${preset.loopCount}×`}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleLoadPreset(preset)}
                    aria-label={`${t.macro.loadPreset} ${preset.name}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <FolderOpen className="h-3 w-3" aria-hidden="true" />
                    <span>{t.macro.loadPreset}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeletePreset(preset.id)}
                    aria-label={`${t.macro.deletePreset} ${preset.name}`}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
