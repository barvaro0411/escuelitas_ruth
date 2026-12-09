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
      className="border-y border-border/70 bg-surface-sunk/45 py-12 sm:py-16"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-8">
        <div className="lg:sticky lg:top-28" data-reveal="left">
          <span className="inline-flex rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary shadow-2xs">
            Preguntas frecuentes
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            Respuestas antes de comenzar
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            Revisa las dudas principales de nuestros apoderados y contáctanos si
            necesitas orientación para tu caso.
          </p>
          <Link
            href="/preguntas-frecuentes"
            className="btn-soft-tactile group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-border bg-surface px-5 py-2.5 text-sm font-extrabold text-primary hover:border-primary"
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
