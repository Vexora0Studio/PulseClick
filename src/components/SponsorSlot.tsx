import { X } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/translations';

interface SponsorSlotProps {
  variant: 'leaderboard' | 'sidebar' | 'banner';
  visible: boolean;
  onHide: () => void;
  t: TranslationDictionary;
}

export function SponsorSlot({ variant, visible, onHide, t }: SponsorSlotProps) {
  if (!visible) return null;

  const copy =
    variant === 'leaderboard'
      ? {
          label: t.sponsors.topSlotLabel,
          title: t.sponsors.topSlotTitle,
          desc: t.sponsors.topSlotDesc,
          heightClass: 'min-h-[64px]',
        }
      : variant === 'sidebar'
        ? {
            label: t.sponsors.sidebarSlotLabel,
            title: t.sponsors.sidebarSlotTitle,
            desc: t.sponsors.sidebarSlotDesc,
            heightClass: 'min-h-[210px]',
          }
        : {
            label: t.sponsors.bottomSlotLabel,
            title: t.sponsors.bottomSlotTitle,
            desc: t.sponsors.bottomSlotDesc,
            heightClass: 'min-h-[82px]',
          };

  return (
    <aside
      aria-label={copy.label}
      data-ad-slot={variant}
      className={`liquid-glass-subtle rounded-2xl px-5 py-3 flex ${
        variant === 'sidebar' ? 'flex-col justify-between' : 'flex-col sm:flex-row sm:items-center justify-between'
      } gap-3 ${copy.heightClass}`}
    >
      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-500">{copy.label}</p>
        <p className="mt-1 text-sm font-semibold text-slate-900">{copy.title}</p>
        <p className="mt-0.5 text-xs text-slate-600">{copy.desc}</p>
      </div>

      <button
        type="button"
        onClick={onHide}
        aria-label={`${t.sponsors.hideSlot} ${copy.label}`}
        className="inline-flex items-center gap-1 self-start sm:self-center rounded-lg border border-slate-200/80 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{t.sponsors.hideSlot}</span>
      </button>
    </aside>
  );
}
