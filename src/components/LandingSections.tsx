import { useState } from 'react';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import { BRAND_NAME } from '../config/brand';
import type { TranslationDictionary } from '../i18n/translations';

interface LandingSectionsProps {
  t: TranslationDictionary;
}

export function LandingSections({ t }: LandingSectionsProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="space-y-20 pt-10">
      {/* How It Works (3 Steps) */}
      <section id="how-it-works" className="scroll-mt-24">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
            {t.howItWorks.title}
          </h2>
          <p className="mt-2.5 text-base text-slate-600">{t.howItWorks.subtitle}</p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.howItWorks.steps.map((step) => (
            <article key={step.number} className="liquid-glass rounded-3xl p-6">
              <span className="font-mono text-sm font-semibold text-sky-700 tabular-nums">
                {step.number}.
              </span>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Why 100% Local & Safe */}
      <section id="safety" className="scroll-mt-24">
        <div className="liquid-glass rounded-3xl p-8 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/70 pb-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{BRAND_NAME}</span>
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
                {t.safety.title}
              </h2>
              <p className="mt-2 text-base text-slate-600">{t.safety.subtitle}</p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.safety.pillars.map((pillar) => (
              <div key={pillar.title}>
                <h3 className="text-base font-semibold text-slate-900">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Version Changelog */}
      <section id="changelog" className="scroll-mt-24">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
            {t.changelog.title}
          </h2>
          <p className="mt-2 text-base text-slate-600">{t.changelog.subtitle}</p>
        </div>

        <div className="mt-6 liquid-glass rounded-3xl divide-y divide-slate-200/70">
          {t.changelog.entries.map((entry) => (
            <div
              key={entry.version}
              className="px-6 py-4 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6"
            >
              <div className="flex items-center gap-2 font-mono text-xs shrink-0">
                <span className="font-bold text-slate-950">{entry.version}</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-slate-500">{entry.date}</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{entry.notes}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section id="faq" className="scroll-mt-24">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
            {t.faq.title}
          </h2>
          <p className="mt-2.5 text-base text-slate-600">{t.faq.subtitle}</p>
        </div>

        <div className="mt-8 liquid-glass rounded-3xl divide-y divide-slate-200/70">
          {t.faq.items.map((item, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={item.question} className="px-6 py-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-2 text-start text-base font-semibold text-slate-900 hover:text-sky-700 transition-colors cursor-pointer"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pt-2 pb-3 text-sm leading-relaxed text-slate-600">{item.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
