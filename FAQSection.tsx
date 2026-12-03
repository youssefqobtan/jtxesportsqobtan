import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CONTENT } from '../i18n/content';
import type { Language } from '../types/esports';

interface FAQSectionProps {
  lang: Language;
}

export function FAQSection({ lang }: FAQSectionProps) {
  const faq = CONTENT[lang].faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#1677FF]">
            <HelpCircle className="h-4 w-4 text-[#FF2020]" />
            <span>{lang === 'ar' ? 'دليل المتقدمين' : 'APPLICANT GUIDE'}</span>
          </div>
          <h2 className="text-balance text-3xl font-black tracking-tight text-white sm:text-4xl">
            {faq.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">{faq.subtitle}</p>
        </div>
      </div>

      <div className="space-y-3.5">
        {faq.items.map((item, idx) => {
          const isOpen = openIndex === idx;
          const isBlue = idx % 2 === 1;
          const panelId = `faq-panel-${item.num}`;
          const buttonId = `faq-trigger-${item.num}`;

          return (
            <div
              key={item.num}
              className={`overflow-hidden rounded-2xl transition-all duration-150 ${
                isOpen ? 'jtx-dual-border shadow-[0_0_24px_rgba(22,119,255,0.12)]' : 'jtx-card-surface'
              }`}
            >
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-start transition-colors hover:bg-white/[0.02] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1677FF] sm:px-7"
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`font-tabular shrink-0 text-sm font-bold sm:text-base ${
                      isBlue ? 'text-[#1677FF]' : 'text-[#FF2020]'
                    }`}
                  >
                    {item.num}
                  </span>
                  <span className="text-base font-extrabold text-white sm:text-lg">
                    {item.question}
                  </span>
                </div>

                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                    isOpen
                      ? `rotate-180 ${isBlue ? 'text-[#1677FF]' : 'text-[#FF2020]'}`
                      : 'text-zinc-400'
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-white/10 px-5 pt-4 pb-5 sm:px-7">
                      <p className="ps-8 text-sm leading-relaxed text-zinc-300 sm:ps-9 sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#101218]/90 px-6 py-4">
        <p className="text-sm font-semibold text-zinc-300">{faq.ctaPrompt}</p>
        <a
          href="#apply"
          className="inline-flex min-h-[42px] items-center justify-center rounded-xl jtx-neon-cta px-5 py-2 text-xs font-extrabold text-white whitespace-nowrap shrink-0 sm:text-sm"
        >
          {faq.ctaButton}
        </a>
      </div>
    </section>
  );
}
