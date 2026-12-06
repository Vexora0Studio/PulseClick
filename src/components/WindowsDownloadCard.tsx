import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  FileArchive,
  Info,
  ShieldCheck,
  X,
} from 'lucide-react';
import { DOWNLOAD_CONFIG } from '../config/appConfig';
import type { TranslationDictionary } from '../i18n/translations';

interface WindowsDownloadCardProps {
  t: TranslationDictionary;
}

export function WindowsDownloadCard({ t }: WindowsDownloadCardProps) {
  const [verifyOpen, setVerifyOpen] = useState(false);
  const [copiedHash, setCopiedHash] = useState(false);
  const [guideState, setGuideState] = useState<{
    open: boolean;
    isPlaceholder: boolean;
    targetLabel: string;
  }>({ open: false, isPlaceholder: false, targetLabel: '' });

  // Allow Esc key to dismiss the How to Run guide modal
  useEffect(() => {
    if (!guideState.open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setGuideState((prev) => ({ ...prev, open: false }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [guideState.open]);

  const handleCopyChecksum = async () => {
    try {
      await navigator.clipboard.writeText(DOWNLOAD_CONFIG.sha256);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = DOWNLOAD_CONFIG.sha256;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedHash(true);
    window.setTimeout(() => setCopiedHash(false), 1800);
  };

  const handleDownloadAttempt = async (url: string, filename: string, label: string) => {
    let shouldFallbackNotice = false;

    try {
      const response = await fetch(url, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || contentType.includes('text/html')) {
        shouldFallbackNotice = true;
      }
    } catch {
      shouldFallbackNotice = true;
    }

    if (!shouldFallbackNotice) {
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    setGuideState({
      open: true,
      isPlaceholder: shouldFallbackNotice,
      targetLabel: label,
    });
  };

  return (
    <>
      <div className="liquid-glass rounded-3xl p-6 flex flex-col justify-between gap-4">
        {/* Trust Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {t.windowsDownload.trustPills.map((pill) => (
            <span
              key={pill}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/85 px-3 py-1 text-xs font-semibold text-slate-700 shadow-xs"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
              <span>{pill}</span>
            </span>
          ))}
        </div>

        {/* Primary .exe CTA + Secondary Portable .zip */}
        <div className="space-y-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.985 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            onClick={() =>
              handleDownloadAttempt(
                DOWNLOAD_CONFIG.exeDownloadUrl,
                'AutoClicker-Setup.exe',
                `${t.windowsDownload.primaryCta} (${DOWNLOAD_CONFIG.appVersion})`
              )
            }
            className="w-full min-h-[54px] flex items-center justify-between gap-3 rounded-2xl bg-slate-900 px-5 py-3.5 text-white shadow-lg shadow-slate-900/15 hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <span className="inline-flex items-center gap-2.5 text-sm sm:text-base font-semibold">
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.windowsDownload.primaryCta}</span>
            </span>
            <span className="font-mono text-xs text-slate-300 tabular-nums whitespace-nowrap shrink-0">
              {DOWNLOAD_CONFIG.appVersion} · {DOWNLOAD_CONFIG.fileSize}
            </span>
          </motion.button>

          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <a
              href={DOWNLOAD_CONFIG.portableZipUrl}
              onClick={(e) => {
                e.preventDefault();
                handleDownloadAttempt(
                  DOWNLOAD_CONFIG.portableZipUrl,
                  'AutoClicker-Portable.zip',
                  t.windowsDownload.portableLink
                );
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900 hover:underline underline-offset-4 cursor-pointer"
            >
              <FileArchive className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.windowsDownload.portableLink}</span>
            </a>

            <span className="text-xs text-slate-500 font-mono">
              {DOWNLOAD_CONFIG.supportedOS}
            </span>
          </div>
        </div>

        {/* Collapsible Verify SHA-256 & System Requirements */}
        <div className="border-t border-slate-200/70 pt-3">
          <button
            type="button"
            aria-expanded={verifyOpen}
            onClick={() => setVerifyOpen((o) => !o)}
            className="flex w-full items-center justify-between gap-2 py-1 text-xs font-semibold text-slate-700 hover:text-slate-950 transition-colors cursor-pointer"
          >
            <span>{t.windowsDownload.verifyToggle}</span>
            <ChevronDown
              className={`h-4 w-4 text-slate-500 transition-transform duration-150 ${
                verifyOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {verifyOpen && (
            <div className="mt-3 space-y-2.5 rounded-2xl border border-slate-200/80 bg-white/75 p-3.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-slate-600">{t.windowsDownload.osLabel}:</span>
                <span className="font-mono text-slate-900">{DOWNLOAD_CONFIG.supportedOS}</span>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-600">
                    {t.windowsDownload.sha256Label}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyChecksum}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    {copiedHash ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                        <span>{t.windowsDownload.checksumCopied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>{t.windowsDownload.copyChecksum}</span>
                      </>
                    )}
                  </button>
                </div>
                <code
                  dir="ltr"
                  className="block rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1.5 text-[11px] font-mono text-slate-800 break-all"
                >
                  {DOWNLOAD_CONFIG.sha256}
                </code>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Compact 3-Step "How to Run" Guide Modal */}
      <AnimatePresence>
        {guideState.open && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="how-to-run-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/25 backdrop-blur-xs p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass w-full max-w-md rounded-3xl bg-white/95 p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-mono text-slate-500">{guideState.targetLabel}</p>
                  <h3 id="how-to-run-title" className="mt-1 text-lg font-bold text-slate-950">
                    {t.windowsDownload.guideTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setGuideState((prev) => ({ ...prev, open: false }))}
                  aria-label={t.windowsDownload.guideClose}
                  className="rounded-xl border border-slate-200 bg-white p-2 text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {guideState.isPlaceholder ? (
                <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/90 p-3.5 text-xs leading-relaxed text-amber-900">
                  <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
                  <p>{t.windowsDownload.placeholderNotice}</p>
                </div>
              ) : (
                <p className="text-xs font-medium text-emerald-700">
                  {t.windowsDownload.downloadStarted}
                </p>
              )}

              <ol className="space-y-2.5 text-sm text-slate-700">
                {t.windowsDownload.guideSteps.map((step, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl border border-slate-200/80 bg-white/80 px-3.5 py-2.5 font-medium"
                  >
                    {step}
                  </li>
                ))}
              </ol>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => setGuideState((prev) => ({ ...prev, open: false }))}
                  className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                >
                  {t.windowsDownload.guideClose}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
