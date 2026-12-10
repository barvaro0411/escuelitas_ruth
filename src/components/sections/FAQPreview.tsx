"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FaqItem from "@/components/ui/FaqItem";
import { homeFaqs } from "@/content/school-data";

export default function FAQPreview() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      data-cta="faq"
      className="border-b border-border bg-paper py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-8">
        <div className="lg:sticky lg:top-28" data-reveal="left">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Preguntas frecuentes
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            Respuestas antes de comenzar
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            Revisa las dudas principales de nuestros apoderados y escríbenos si
            necesitas orientación para tu caso.
          </p>
          <Link
            href="/preguntas-frecuentes"
            className="group mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
          >
            <span>Ver todas las preguntas</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="space-y-3" data-reveal-group>
          {homeFaqs.map((faq, index) => (
            <FaqItem
              key={faq.q}
              idPrefix={`faq-preview-${index}`}
              question={faq.q}
              answer={faq.a}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
