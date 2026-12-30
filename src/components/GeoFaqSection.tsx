import React from 'react';
import { ChevronDown, MessageSquare } from 'lucide-react';
import { FaqItem } from '../types';
import { OFFICIAL_ENTITY } from '../data/initialData';

interface GeoFaqSectionProps {
  faqs: FaqItem[];
  openIndex: number | null;
  onToggle: (idx: number) => void;
  whatsappUrl: string;
  headingLevel?: 'h1' | 'h2';
  sectionId?: string;
}

/**
 * Interactive FAQ Accordion that keeps all answer text mounted in the DOM/HTML
 * (using CSS grid-rows transition instead of conditional unmounting) so search
 * engines and AI crawlers (Google, Gemini, ChatGPT, Perplexity) always read
 * every answer directly in the HTML.
 */
export const GeoFaqSection: React.FC<GeoFaqSectionProps> = ({
  faqs,
  openIndex,
  onToggle,
  whatsappUrl,
  headingLevel = 'h2',
  sectionId = 'faq-section'
}) => {
  const renderAnswerWithLinks = (answer: string) => {
    const parts = answer.split(/(https:\/\/wa\.me\/6281312211161|081312211161|admin@bdgmerch\.com|https:\/\/www\.bdgmerch\.com)/g);
    return parts.map((part, i) => {
      if (part === 'https://wa.me/6281312211161' || part === '081312211161') {
        return (
          <a
            key={i}
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline decoration-[#141414] underline-offset-2 hover:bg-[#F5FF25] px-0.5 rounded transition-colors text-[#141414]"
          >
            {part}
          </a>
        );
      }
      if (part === 'admin@bdgmerch.com') {
        return (
          <a
            key={i}
            href="mailto:admin@bdgmerch.com"
            className="font-bold underline decoration-[#141414] underline-offset-2 hover:bg-[#F5FF25] px-0.5 rounded transition-colors text-[#141414]"
          >
            {part}
          </a>
        );
      }
      if (part === 'https://bdgmerch.com') {
        return (
          <a
            key={i}
            href="https://bdgmerch.com/"
            className="font-bold underline decoration-[#141414] underline-offset-2 hover:bg-[#F5FF25] px-0.5 rounded transition-colors text-[#141414]"
          >
            {part}
          </a>
        );
      }
      return <React.Fragment key={i}>{part}</React.Fragment>;
    });
  };

  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
      className="py-12 max-w-4xl mx-auto px-6 sm:px-10"
    >
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#141414] text-[#F5FF25] text-xs font-black uppercase tracking-wider mb-3 border border-[#141414]">
          Pertanyaan Umum (FAQ)
        </div>
        {headingLevel === 'h1' ? (
          <h1
            id={`${sectionId}-heading`}
            className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#141414]"
          >
            Pertanyaan Seputar bdgmerch
          </h1>
        ) : (
          <h2
            id={`${sectionId}-heading`}
            className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#141414]"
          >
            Pertanyaan Seputar bdgmerch
          </h2>
        )}
        <p className="text-neutral-700 text-sm sm:text-base font-medium mt-2 max-w-2xl mx-auto">
          Informasi faktual tentang produk, MOQ, estimasi produksi, pengiriman, aturan layanan online/visit, dan jam operasional bdgmerch (Bandung Merchandise).
        </p>
      </div>

      <div className="space-y-4 mb-10">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `${sectionId}-answer-${faq.id || idx}`;
          const buttonId = `${sectionId}-question-${faq.id || idx}`;
          return (
            <article
              key={faq.id || idx}
              className="bg-white border-2 border-[#141414] rounded-2xl overflow-hidden shadow-[4px_4px_0px_#141414] transition-all"
            >
              <h3 className="m-0">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => onToggle(idx)}
                  className="w-full p-5 text-left font-black text-sm sm:text-base flex items-center justify-between gap-4 cursor-pointer hover:bg-neutral-50 transition-colors"
                >
                  <span className="text-[#141414]">{faq.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#141414]' : 'text-neutral-500'
                    }`}
                  />
                </button>
              </h3>
              {/* Answer remains in DOM/HTML at all times for SEO & AI crawlers */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-90'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 pt-3 text-xs sm:text-sm text-neutral-800 font-medium leading-relaxed border-t border-neutral-200 bg-neutral-50/70 m-0">
                    {renderAnswerWithLinks(faq.answer)}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Contact & Service Rule Reminder */}
      <div className="bg-[#141414] text-white rounded-3xl p-7 sm:p-8 border-2 border-[#141414] text-center shadow-[6px_6px_0px_#F5FF25]">
        <h3 className="text-xl sm:text-2xl font-black uppercase mb-2 text-[#F5FF25]">
          Konsultasi Desain & Pemesanan
        </h3>
        <p className="text-xs sm:text-sm text-neutral-200 font-medium mb-2 max-w-2xl mx-auto">
          {OFFICIAL_ENTITY.operatingHoursText}
        </p>
        <p className="text-xs text-neutral-300 font-medium mb-6 max-w-2xl mx-auto">
          {OFFICIAL_ENTITY.serviceModelRule}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#F5FF25] text-[#141414] font-black px-7 py-3.5 rounded-full border-2 border-[#141414] shadow-[3px_3px_0px_#fff] hover:translate-y-0.5 hover:shadow-none transition-all text-xs uppercase inline-flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp {OFFICIAL_ENTITY.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${OFFICIAL_ENTITY.email}`}
            className="bg-transparent text-white font-bold px-6 py-3.5 rounded-full border-2 border-neutral-600 hover:border-[#F5FF25] hover:text-[#F5FF25] transition-all text-xs inline-flex items-center gap-2"
          >
            <span>{OFFICIAL_ENTITY.email}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
