import Link from "next/link";
import { ArrowRight, MessageCircle, PhoneCall, Sparkles } from "lucide-react";
import { createWhatsAppUrl, siteConfig } from "@/lib/site";
import ResponseNote from "@/components/ui/ResponseNote";

const ctaWhatsAppUrl = createWhatsAppUrl({ source: "hero" });

export default function CTASection() {
  return (
    <section
      data-cta="cierre"
      id="consulta-final"
      className="scroll-mt-24 bg-paper py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-[2.25rem] border-2 border-primary-dark bg-primary-dark px-6 py-14 text-center sm:rounded-[2.75rem] sm:px-10 sm:py-18">
          {/* Detalles orgánicos ilustrados */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            aria-hidden="true"
          >
            <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-sky-bright/18 blur-2xl" />
            <div className="absolute -bottom-20 -right-14 h-72 w-72 rounded-full bg-action/18 blur-2xl" />
          </div>

          <div className="mx-auto max-w-3xl" data-reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-accent-on-dark">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Consulta cupos 2027
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              Te orientamos sobre nivel, jornada y evaluación gratuita
            </h2>
            <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Escríbenos sin compromiso. Revisamos la edad de tu hijo, la sede
              más cercana en Conchalí y los pasos para continuar.
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href={ctaWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir WhatsApp para consultar disponibilidad 2027"
                className="btn-action-glow group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-action px-7 py-4 text-base font-extrabold text-action-ink hover:bg-action-hover cursor-pointer"
              >
                <MessageCircle
                  className="h-5 w-5 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>Consultar disponibilidad</span>
              </a>
              <a
                href={siteConfig.contact.phone.href}
                className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border-2 border-white/35 bg-white/10 px-6 py-4 text-base font-bold text-white transition-all hover:bg-white/20 cursor-pointer"
              >
                <PhoneCall
                  className="h-5 w-5 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.phone.label}</span>
              </a>
            </div>

            <ResponseNote
              tone="dark"
              align="center"
              className="mx-auto max-w-lg"
            />

            <Link
              href="/admision"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-accent-on-dark transition-colors hover:text-white"
            >
              <span>Revisar requisitos de admisión</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
