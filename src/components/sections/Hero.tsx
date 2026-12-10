import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Check,
  HeartHandshake,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { createWhatsAppUrl, siteConfig } from "@/lib/site";
import ChileanBunting from "@/components/seasonal/ChileanBunting";
import FiestasPatriasDecorations from "@/components/seasonal/FiestasPatriasDecorations";
import FiestasPatriasMode from "@/components/seasonal/FiestasPatriasMode";
import ChristmasMode from "@/components/seasonal/ChristmasMode";

const heroWhatsAppUrl = createWhatsAppUrl({ source: "hero" });

export default function Hero() {
  return (
    <section
      data-cta="hero"
      className="fiestas-hero hero-postal-surface relative isolate overflow-hidden border-b border-border pb-12 pt-24 sm:pb-16 sm:pt-28"
    >
      <FiestasPatriasMode>
        <>
          <ChileanBunting className="absolute inset-x-0 top-[5.8rem] z-[2] hidden opacity-90 sm:block" />
          <FiestasPatriasDecorations />
        </>
      </FiestasPatriasMode>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FiestasPatriasMode>
          <div className="mx-auto mb-6 flex max-w-3xl flex-wrap items-center justify-between gap-2 border-l-4 border-[#b4232e] bg-surface-warm px-4 py-2.5 text-sm">
            <p className="font-display font-bold text-ink">
              Edición septiembre · ¡Tiki Tiki Tiii! En Escuelitas Ruth celebramos Chile
            </p>
            <p className="text-xs font-medium text-muted">
              Juegos, música y orientación de cupos 2027
            </p>
          </div>
        </FiestasPatriasMode>

        {/* Cabecera centrada limpia: titular, propuesta y CTA sobre el pliegue en celular y PC */}
        <div className="mx-auto max-w-3xl text-center">
          <ChristmasMode>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Diciembre en Escuelitas Ruth · Felices fiestas · Matrícula 2027
            </p>
          </ChristmasMode>
          <p className="non-navidad-only text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Reconocimiento MINEDUC · Matrícula 2027 en Conchalí
          </p>

          <h1 className="mt-3 text-balance font-display text-[2rem] font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
            Escuela de lenguaje{" "}
            <span className="text-primary">100% gratuita</span> en Conchalí
          </h1>

          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-muted sm:mt-4 sm:text-lg">
            Educación parvularia y fonoaudiología integrada para niños y niñas
            de <strong className="font-semibold text-ink">3 a 5 años 11 meses</strong>.
            Evaluación fonoaudiológica sin costo en nuestras dos sedes.
          </p>

          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:mt-7 sm:flex-row sm:items-center">
            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir WhatsApp para consultar disponibilidad y agendar evaluación"
              className="btn-action-glow inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-action px-7 py-3 text-center text-base font-bold text-action-ink hover:bg-action-hover cursor-pointer"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Consultar cupos por WhatsApp</span>
            </a>

            <a
              href="#calculadora"
              className="btn-soft-tactile inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#bdd4e8] bg-white/95 px-6 py-3 text-center text-sm font-semibold text-ink hover:border-primary hover:text-primary sm:text-base"
            >
              <Calculator className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>Calcular nivel 2027</span>
            </a>
          </div>
        </div>

        {/* Postal fotográfica panorámica: 1 foto principal + 2 fotos en fila en móvil, tríptico en PC */}
        <div className="mt-8 rounded-2xl border border-[#d4e4f2] bg-white p-2.5 shadow-[0_20px_50px_-28px_rgba(21,87,153,0.22)] sm:mt-10 sm:rounded-3xl sm:p-4">
          <div className="grid grid-cols-2 gap-2.5 md:grid-cols-12 md:gap-3">
            <figure className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-xl bg-surface-sunk sm:rounded-2xl md:col-span-5 md:aspect-[4/3]">
              <Image
                src="/dia-del-profesor-vascongados-1.jpg"
                alt="Educadoras diferenciales, fonoaudiólogas y niños sonriendo en el patio techado de Escuela de Lenguaje Ruth en Conchalí"
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover object-[center_45%]"
                priority
              />
            </figure>

            <figure className="relative col-span-1 aspect-square overflow-hidden rounded-xl bg-surface-sunk sm:rounded-2xl md:col-span-3 md:aspect-auto">
              <Image
                src="/comunidad-patio-techado.jpg"
                alt="Educadoras y párvulos sonriendo juntos en el patio techado de Escuela de Lenguaje Ruth"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover object-[center_52%]"
              />
            </figure>

            <figure className="relative col-span-1 aspect-square overflow-hidden rounded-xl bg-surface-sunk sm:rounded-2xl md:col-span-4 md:aspect-auto">
              <Image
                src="/sala-clases-lenguaje.jpg"
                alt="Párvulos participando activamente en sala de clases junto a sus educadoras en Escuelitas Ruth"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover object-[56%_52%]"
              />
            </figure>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-[#e7f0f8] px-1 pt-3 text-xs text-muted sm:grid-cols-3 sm:gap-4 sm:px-2">
            <Link
              href="#chequeo"
              className="group flex items-center gap-2 transition-colors hover:text-primary"
            >
              <HeartHandshake
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span className="inline-flex items-center gap-1">
                <span>
                  <strong className="font-semibold text-ink">Evaluación sin costo</strong>{" "}
                  con nuestras fonoaudiólogas
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <Link
              href="#sedes"
              className="group flex items-center gap-2 transition-colors hover:text-primary"
            >
              <MapPin
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span className="inline-flex items-center gap-1">
                <span>
                  <strong className="font-semibold text-ink">2 sedes en Conchalí</strong>{" "}
                  · Mañana y tarde
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <Check
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-ink">Gratuidad total</strong>{" "}
                reconocida por MINEDUC
              </span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-xs leading-relaxed text-muted">
          Atención directa del equipo: {siteConfig.contact.hours}
        </p>
      </div>
    </section>
  );
}
