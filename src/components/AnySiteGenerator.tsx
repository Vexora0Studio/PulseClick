import { useEffect, useMemo, useRef, useState } from 'react';
import { Bookmark, Check, Copy, Download, RefreshCw } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/translations';
import { ClickType, type ClickerConfig, type ExtensionConfig } from '../types/clicker';
import { calculateTotalIntervalMs } from '../utils/clickerEngine';
import {
  generateBookmarkletCode,
  generateChromeExtensionZip,
} from '../utils/codeGenerators';

interface AnySiteGeneratorProps {
  clickerConfig: ClickerConfig;
  t: TranslationDictionary;
}

export function AnySiteGenerator({ clickerConfig, t }: AnySiteGeneratorProps) {
  const [extConfig, setExtConfig] = useState<ExtensionConfig>(() => ({
    intervalMs: calculateTotalIntervalMs(clickerConfig.interval),
    jitterPercent: clickerConfig.humanizer.enabled ? clickerConfig.humanizer.jitterPercent : 0,
    clickType: clickerConfig.clickType,
    hotkey: 'F6',
    targetMode: 'selector',
    cssSelector: 'button.primary, [data-action="submit"]',
    coordX: 480,
    coordY: 320,
    maxClicks: 0,
  }));

  const [copied, setCopied] = useState(false);
  const [downloadingZip, setDownloadingZip] = useState(false);
  const bookmarkletLinkRef = useRef<HTMLAnchorElement | null>(null);

  const bookmarkletCode = useMemo(() => generateBookmarkletCode(extConfig), [extConfig]);

  // Attach javascript: URI directly to DOM attribute so React 19 emits zero console warnings
  // while keeping genuine browser bookmark-bar drag-and-drop working.
  useEffect(() => {
    if (bookmarkletLinkRef.current) {
      bookmarkletLinkRef.current.setAttribute('href', bookmarkletCode);
    }
  }, [bookmarkletCode]);

  const handleSyncFromClicker = () => {
    setExtConfig((prev) => ({
      ...prev,
      intervalMs: calculateTotalIntervalMs(clickerConfig.interval),
      jitterPercent: clickerConfig.humanizer.enabled ? clickerConfig.humanizer.jitterPercent : 0,
      clickType: clickerConfig.clickType,
    }));
  };

  const handleCopyBookmarklet = async () => {
    try {
      await navigator.clipboard.writeText(bookmarkletCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback copy via temporary textarea
      const ta = document.createElement('textarea');
      ta.value = bookmarkletCode;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownloadExtensionZip = async () => {
    setDownloadingZip(true);
    try {
      const blob = await generateChromeExtensionZip(extConfig);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'pulseclick-extension-mv3.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } finally {
      setDownloadingZip(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Compiler Configuration */}
      <div className="lg:col-span-5 liquid-glass rounded-3xl p-6 flex flex-col justify-between gap-6">
        <div className="space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">{t.generator.configTitle}</h2>
              <p className="mt-1 text-xs text-slate-600">{t.generator.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={handleSyncFromClicker}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/85 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-white cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.generator.syncFromClicker}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="ext-interval" className="block text-xs font-medium text-slate-700 mb-1">
                {t.generator.intervalMs}
              </label>
              <input
                id="ext-interval"
                type="number"
                min={10}
                value={extConfig.intervalMs}
                onChange={(e) =>
                  setExtConfig({
                    ...extConfig,
                    intervalMs: Math.max(10, Math.round(Number(e.target.value) || 10)),
                  })
                }
                className="liquid-input w-full rounded-xl px-3 py-2 text-sm font-mono tabular-nums text-slate-900"
              />
            </div>

            <div>
              <label htmlFor="ext-jitter" className="block text-xs font-medium text-slate-700 mb-1">
                {t.generator.jitterPercent}
              </label>
              <input
                id="ext-jitter"
                type="number"
                min={0}
                max={50}
                value={extConfig.jitterPercent}
                onChange={(e) =>
                  setExtConfig({
                    ...extConfig,
                    jitterPercent: Math.max(0, Math.min(50, Math.round(Number(e.target.value) || 0))),
                  })
                }
                className="liquid-input w-full rounded-xl px-3 py-2 text-sm font-mono tabular-nums text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="ext-hotkey" className="block text-xs font-medium text-slate-700 mb-1">
                {t.generator.hotkeyLabel}
              </label>
              <select
                id="ext-hotkey"
                value={extConfig.hotkey}
                onChange={(e) =>
                  setExtConfig({
                    ...extConfig,
                    hotkey: e.target.value as ExtensionConfig['hotkey'],
                  })
                }
                className="liquid-input w-full rounded-xl px-3 py-2 text-sm font-mono text-slate-900 cursor-pointer"
              >
                <option value="F6">F6</option>
                <option value="Ctrl+Shift+X">Ctrl+Shift+X</option>
                <option value="Alt+C">Alt+C</option>
                <option value="F8">F8</option>
              </select>
            </div>

            <div>
              <label htmlFor="ext-click-type" className="block text-xs font-medium text-slate-700 mb-1">
                {t.clicker.clickType}
              </label>
              <select
                id="ext-click-type"
                value={extConfig.clickType}
                onChange={(e) =>
                  setExtConfig({ ...extConfig, clickType: e.target.value as ClickType })
                }
                className="liquid-input w-full rounded-xl px-3 py-2 text-sm text-slate-900 cursor-pointer"
              >
                <option value={ClickType.Single}>{t.clicker.singleClick}</option>
                <option value={ClickType.Double}>{t.clicker.doubleClick}</option>
                <option value={ClickType.Right}>{t.clicker.rightClick}</option>
              </select>
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-2">
              {t.generator.targetModeLabel}
            </span>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100/90 border border-slate-200/70">
              {(
                [
                  ['selector', t.generator.modeSelector],
                  ['coordinates', t.generator.modeCoordinates],
                  ['cursor', t.generator.modeCursor],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setExtConfig({ ...extConfig, targetMode: mode })}
                  className={`rounded-lg px-2 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    extConfig.targetMode === mode
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {extConfig.targetMode === 'selector' && (
            <div>
              <label htmlFor="ext-selector" className="block text-xs font-medium text-slate-700 mb-1">
                {t.generator.selectorLabel}
              </label>
              <input
                id="ext-selector"
                type="text"
                value={extConfig.cssSelector}
                onChange={(e) => setExtConfig({ ...extConfig, cssSelector: e.target.value })}
                className="liquid-input w-full rounded-xl px-3 py-2 text-sm font-mono text-slate-900"
              />
            </div>
          )}

          {extConfig.targetMode === 'coordinates' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="ext-coord-x" className="block text-xs font-medium text-slate-700 mb-1">
                  {t.generator.coordXLabel}
                </label>
                <input
                  id="ext-coord-x"
                  type="number"
                  min={0}
                  value={extConfig.coordX}
                  onChange={(e) =>
                    setExtConfig({ ...extConfig, coordX: Math.max(0, Number(e.target.value) || 0) })
                  }
                  className="liquid-input w-full rounded-xl px-3 py-2 text-sm font-mono tabular-nums text-slate-900"
                />
              </div>
              <div>
                <label htmlFor="ext-coord-y" className="block text-xs font-medium text-slate-700 mb-1">
                  {t.generator.coordYLabel}
                </label>
                <input
                  id="ext-coord-y"
                  type="number"
                  min={0}
                  value={extConfig.coordY}
                  onChange={(e) =>
                    setExtConfig({ ...extConfig, coordY: Math.max(0, Number(e.target.value) || 0) })
                  }
                  className="liquid-input w-full rounded-xl px-3 py-2 text-sm font-mono tabular-nums text-slate-900"
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="ext-max-clicks" className="block text-xs font-medium text-slate-700 mb-1">
              {t.generator.maxClicksLabel}
            </label>
            <input
              id="ext-max-clicks"
              type="number"
              min={0}
              value={extConfig.maxClicks}
              onChange={(e) =>
                setExtConfig({
                  ...extConfig,
                  maxClicks: Math.max(0, Math.round(Number(e.target.value) || 0)),
                })
              }
              className="liquid-input w-full rounded-xl px-3 py-2 text-sm font-mono tabular-nums text-slate-900"
            />
          </div>
        </div>
      </div>

      {/* Outputs: Bookmarklet + Chrome Extension Zip */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        {/* Draggable Bookmarklet */}
        <div className="liquid-glass rounded-3xl p-6 space-y-4">
          <div>
            <h3 className="text-base font-semibold text-slate-900">{t.generator.bookmarkletTitle}</h3>
            <p className="mt-1 text-sm text-slate-600">{t.generator.bookmarkletDesc}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              ref={bookmarkletLinkRef}
              draggable
              onClick={(e) => {
                e.preventDefault();
                handleCopyBookmarklet();
              }}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-900/15 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing whitespace-nowrap"
            >
              <Bookmark className="h-4 w-4 text-sky-600" aria-hidden="true" />
              <span>{t.generator.dragButtonLabel}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyBookmarklet}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>{t.generator.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>{t.generator.copyCode}</span>
                </>
              )}
            </button>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 p-3">
            <code
              dir="ltr"
              className="block max-h-20 overflow-x-auto text-[11px] font-mono text-slate-700 break-all"
            >
              {bookmarkletCode}
            </code>
          </div>
        </div>

        {/* Chrome Extension MV3 Zip */}
        <div className="liquid-glass rounded-3xl p-6 flex-1 flex flex-col justify-between gap-5">
          <div>
            <h3 className="text-base font-semibold text-slate-900">{t.generator.extensionTitle}</h3>
            <p className="mt-1 text-sm text-slate-600">{t.generator.extensionDesc}</p>
            <p className="mt-2 text-xs font-mono text-slate-500">{t.generator.zipReadyNote}</p>
          </div>

          <div>
            <button
              type="button"
              onClick={handleDownloadExtensionZip}
              disabled={downloadingZip}
              className="inline-flex items-center gap-2 rounded-2xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-700/15 hover:bg-sky-800 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>
                {downloadingZip ? t.generator.generatingZip : t.generator.downloadZip}
              </span>
            </button>
          </div>

          <div className="border-t border-slate-200/70 pt-4">
            <h4 className="text-xs font-semibold text-slate-800 mb-2">
              {t.generator.installStepsTitle}
            </h4>
            <ol className="space-y-1.5 text-xs text-slate-600 list-decimal list-inside">
              {t.generator.installSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
