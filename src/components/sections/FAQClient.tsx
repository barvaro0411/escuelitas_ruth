"use client";

import { useState } from "react";
import { HelpCircle, MessageCircle } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import FaqItem from "@/components/ui/FaqItem";
import { createWhatsAppUrl } from "@/lib/site";

export type FAQCategory = {
  category: string;
  bg: string;
  color: string;
  questions: Array<{ q: string; a: string }>;
};

type FAQClientProps = { faqs: FAQCategory[] };

const faqWhatsAppUrl = createWhatsAppUrl({ source: "faq" });

export default function FAQClient({ faqs }: FAQClientProps) {
  const [activeIndices, setActiveIndices] = useState<
    Record<string, number | null>
  >({});

  const toggleAccordion = (category: string, index: number) => {
    setActiveIndices((prev) => ({
      ...prev,
      [category]: prev[category] === index ? null : index,
    }));
  };

  return (
    <div className="overflow-hidden bg-paper">
      <PageHero
        eyebrow="Preguntas frecuentes"
        eyebrowIcon={HelpCircle}
        title={
          <>
            Respuestas para{" "}
            <span className="marker-yellow text-ink">tu familia</span>
          </>
        }
        lead="Encuentra respuestas claras sobre el TEL, gratuidad MINEDUC, edades de ingreso, horarios, sedes y evaluación sin costo."
      />

      <div className="bg-paper pb-16 pt-4 sm:pb-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          {faqs.map((category, categoryIndex) => (
            <section
              key={category.category}
              aria-labelledby={`faq-category-${categoryIndex}`}
              className={`rounded-[2rem] border-2 p-5 sm:p-8 ${
                categoryIndex % 2 === 1
                  ? "border-action-line bg-surface-warm/65"
                  : "border-border bg-surface-sunk/60"
              }`}
            >
              <h2
                id={`faq-category-${categoryIndex}`}
                className="mb-4 font-display text-2xl font-bold text-ink sm:text-3xl"
              >
                {category.category}
              </h2>
              <div className="space-y-3" data-reveal-group>
                {category.questions.map((faq, index) => (
                  <FaqItem
                    key={faq.q}
                    idPrefix={`faq-${categoryIndex}-${index}`}
                    question={faq.q}
                    answer={faq.a}
                    isOpen={activeIndices[category.category] === index}
                    onToggle={() => toggleAccordion(category.category, index)}
                  />
                ))}
              </div>
            </section>
          ))}

          <section
            id="consulta-final"
            className="rounded-[2.25rem] border-2 border-primary-dark bg-primary-dark px-6 py-10 text-center text-white sm:px-10"
          >
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              ¿Tienes otra pregunta?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              Escríbenos y te orientamos sobre el nivel, la evaluación gratuita
              y la disponibilidad.
            </p>
            <a
              href={faqWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir WhatsApp para hacer una pregunta"
              className="btn-action-glow mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-action px-6 py-3 text-sm font-extrabold text-action-ink hover:bg-action-hover sm:text-base"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Consultar por WhatsApp</span>
            </a>
          </section>
        </div>
      </div>
    </div>
  );
}
