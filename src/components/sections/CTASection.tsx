import Link from "next/link";
import { ArrowRight, MessageCircle, PhoneCall } from "lucide-react";
import { createWhatsAppUrl, siteConfig } from "@/lib/site";

const ctaWhatsAppUrl = createWhatsAppUrl({ source: "hero" });

export default function CTASection() {
  return (
    <section
      data-cta="cierre"
      id="consulta-final"
      className="scroll-mt-24 bg-gradient-to-br from-[#124b85] to-[#0e2a47] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-on-dark">
            Consulta cupos 2027
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            Te orientamos sobre nivel, jornada y evaluación gratuita
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Escríbenos sin compromiso. Revisamos la edad de tu hijo, la sede más
            cercana en Conchalí y los pasos para continuar.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href={ctaWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir WhatsApp para consultar disponibilidad 2027"
              className="btn-action-glow inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-action px-7 py-3.5 text-base font-bold text-action-ink hover:bg-action-hover cursor-pointer"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Consultar disponibilidad</span>
            </a>
            <a
              href={siteConfig.contact.phone.href}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10 cursor-pointer"
            >
              <PhoneCall className="h-5 w-5" aria-hidden="true" />
              <span>{siteConfig.contact.phone.label}</span>
            </a>
          </div>

          <p className="mt-4 text-xs text-white/70">
            Atención del equipo: {siteConfig.contact.hours}
          </p>

          <Link
            href="/admision"
            className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-on-dark transition-colors hover:text-white"
          >
            <span>Revisar requisitos de admisión</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
