import { ChevronDown, Globe } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/translations';
import type { Locale } from '../types/clicker';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  locale: Locale;
  onLocaleChange: (nextLocale: Locale) => void;
  t: TranslationDictionary;
}

const LOCALE_OPTIONS: Array<{ value: Locale; label: string }> = [
  { value: 'en', label: 'EN · English' },
  { value: 'ar', label: 'AR · العربية' },
  { value: 'pt-BR', label: 'PT · Português' },
  { value: 'fr', label: 'FR · Français' },
];

export function Header({ locale, onLocaleChange, t }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        <BrandMark />

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="#workspace"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
          >
            {t.nav.workspace}
          </a>
          <a
            href="#how-it-works"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
          >
            {t.nav.howItWorks}
          </a>
          <a
            href="#safety"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
          >
            {t.nav.safety}
          </a>
          <a
            href="#faq"
            className="whitespace-nowrap shrink-0 py-1 hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
          >
            {t.nav.faq}
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <label htmlFor="language-switcher" className="sr-only">
            Language
          </label>
          <div className="relative inline-flex items-center">
            <Globe
              className="pointer-events-none absolute start-3 h-4 w-4 text-slate-500"
              aria-hidden="true"
            />
            <select
              id="language-switcher"
              value={locale}
              onChange={(e) => onLocaleChange(e.target.value as Locale)}
              aria-label="Language"
              className="liquid-input appearance-none min-h-[40px] rounded-xl ps-9 pe-8 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {LOCALE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute end-2.5 h-3.5 w-3.5 text-slate-500"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
