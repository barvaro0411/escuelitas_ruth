import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  HeartHandshake,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  TreePine,
} from "lucide-react";
import ResponseNote from "@/components/ui/ResponseNote";
import { createWhatsAppUrl } from "@/lib/site";
import ChileanBunting from "@/components/seasonal/ChileanBunting";
import FiestasPatriasDecorations from "@/components/seasonal/FiestasPatriasDecorations";
import FiestasPatriasMode from "@/components/seasonal/FiestasPatriasMode";
import ChristmasCornerDecor from "@/components/seasonal/ChristmasCornerDecor";
import ChristmasGarland from "@/components/seasonal/ChristmasGarland";
import ChristmasMode from "@/components/seasonal/ChristmasMode";

const heroWhatsAppUrl = createWhatsAppUrl({ source: "hero" });

export default function Hero() {
  return (
    <section
      data-cta="hero"
      className="fiestas-hero seasonal-page-offset relative isolate overflow-hidden bg-paper pb-12 pt-22 sm:pb-16 sm:pt-26 lg:pt-25"
    >
      {/* Fondo ilustrado sutil: manchas orgánicas celeste y sol */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-surface-sunk blur-2xl" />
        <div className="absolute -right-20 top-6 h-80 w-80 rounded-full bg-surface-warm blur-2xl" />
        <div className="dot-pattern absolute inset-0 opacity-45 [mask-image:radial-gradient(75%_65%_at_50%_28%,#000,transparent)]" />
      </div>

      <FiestasPatriasMode>
        <>
          <ChileanBunting className="absolute inset-x-0 top-[5.8rem] z-[2] hidden opacity-90 sm:block" />
          <FiestasPatriasDecorations />
        </>
      </FiestasPatriasMode>

      <ChristmasMode>
        <ChristmasGarland className="absolute inset-x-0 top-[5.7rem] z-[2] hidden opacity-95 sm:block lg:top-[5.9rem]" />
      </ChristmasMode>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FiestasPatriasMode>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-[#efc04f] bg-surface-warm px-5 py-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex rounded-full bg-primary-dark px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-accent-on-dark">
                Edición septiembre
              </span>
              <p className="font-display text-lg font-bold text-ink sm:text-xl">
                ¡TIKI TIKI TIII! En Escuelitas Ruth celebramos Chile
              </p>
            </div>
            <p className="text-xs font-bold text-muted">
              Juegos, música y orientación de cupos 2027
            </p>
          </div>
        </FiestasPatriasMode>

        {/* Mosaico Bento principal */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Bloque protagonista: historia + acciones */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-border bg-surface p-6 shadow-[0_14px_34px_-18px_rgba(12,74,110,0.18)] sm:p-8 lg:col-span-7 lg:p-9">
            {/* Detalle ilustrado esquina superior derecha */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="pointer-events-none absolute -right-5 -top-5 h-28 w-28 text-surface-warm opacity-90 sm:h-32 sm:w-32"
            >
              <circle cx="64" cy="56" r="44" fill="currentColor" />
              <circle
                cx="30"
                cy="30"
                r="10"
                fill="#e0f2fe"
              />
            </svg>
            <ChristmasMode>
              <ChristmasCornerDecor />
            </ChristmasMode>

            <div className="relative">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-sunk px-3.5 py-1.5 text-xs font-extrabold text-primary">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>Matrícula 2027 · Reconocimiento MINEDUC</span>
                </div>
                <ChristmasMode>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14532d] px-3 py-1.5 text-xs font-extrabold text-accent-on-dark shadow-xs">
                    <TreePine className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>¡Feliz Navidad!</span>
                  </span>
                </ChristmasMode>
              </div>

              <h1 className="mt-4 max-w-2xl text-balance font-display text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl">
                Escuela de lenguaje{" "}
                <span className="marker-yellow text-ink">gratuita</span> en
                Conchalí
              </h1>

              <p className="mt-3.5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Educación parvularia y apoyo fonoaudiológico de{" "}
                <strong className="font-extrabold text-ink">
                  3 a 5 años 11 meses
                </strong>
                . Acompañamos a tu hijo a descubrir su propia voz jugando en un
                ambiente cercano y seguro.
              </p>

              <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir WhatsApp para consultar disponibilidad y agendar evaluación"
                  className="btn-action-glow group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-2xl bg-action px-6 py-3.5 text-center text-base font-extrabold text-action-ink hover:bg-action-hover cursor-pointer"
                >
                  <MessageCircle
                    className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>Consultar cupos por WhatsApp</span>
                </a>

                <a
                  href="#calculadora"
                  className="btn-soft-tactile group inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl border-2 border-border bg-surface-sunk/65 px-5 py-3.5 text-center text-sm font-extrabold text-primary hover:border-sky-bright hover:bg-surface-sunk sm:text-base"
                >
                  <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Calcular nivel 2027</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="relative mt-5 border-t border-border/70 pt-3">
              <ResponseNote tone="light" className="mt-0!" />
            </div>
          </div>

          {/* Mosaico fotográfico real de la escuela (sin velos oscuros) */}
          <div className="grid grid-cols-2 gap-3.5 lg:col-span-5 lg:h-full lg:grid-rows-[1.55fr_1fr]">
            <figure className="group relative col-span-2 min-h-56 overflow-hidden rounded-[2rem] border-2 border-sky-bright/70 bg-surface-sunk shadow-[0_6px_0_#bae6fd] sm:min-h-64 lg:h-full lg:min-h-0">
              <Image
                src="/dia-del-profesor-vascongados-1.jpg"
                alt="Educadoras diferenciales, fonoaudiólogas y niños sonriendo en el patio techado de Escuela de Lenguaje Ruth en Conchalí"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-[center_46%] transition-transform duration-500 group-hover:scale-[1.03]"
                priority
              />
              <figcaption className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-paper/95 px-3 py-1 text-xs font-extrabold text-ink shadow-sm backdrop-blur-xs">
                <Sparkles
                  className="h-3.5 w-3.5 text-primary"
                  aria-hidden="true"
                />
                <span>Nuestras educadoras y niños · Conchalí</span>
              </figcaption>
            </figure>

            <figure className="group relative min-h-36 overflow-hidden rounded-[1.5rem] border-2 border-action-line bg-surface-warm shadow-[0_5px_0_#fde047] sm:min-h-40 lg:h-full lg:min-h-0">
              <Image
                src="/gambino-casa-de-juegos.jpeg"
                alt="Casa de juegos celeste y amarilla en el patio techado de sede General Gambino con letrero de útiles gratis"
                fill
                sizes="(max-width: 1024px) 50vw, 21vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute bottom-2.5 left-2.5 rounded-full bg-paper/95 px-2.5 py-0.5 text-[11px] font-extrabold text-ink shadow-xs">
                Patios y juegos
              </figcaption>
            </figure>

            <figure className="group relative min-h-36 overflow-hidden rounded-[1.5rem] border-2 border-border bg-surface-sunk shadow-[0_5px_0_#bae6fd] sm:min-h-40 lg:h-full lg:min-h-0">
              <Image
                src="/vista-cordillera-escuela.jpg"
                alt="Muros amarillos y celestes de Escuelitas Ruth con vista a la Cordillera de los Andes"
                fill
                sizes="(max-width: 1024px) 50vw, 21vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute bottom-2.5 left-2.5 rounded-full bg-paper/95 px-2.5 py-0.5 text-[11px] font-extrabold text-ink shadow-xs">
                Nuestras sedes
              </figcaption>
            </figure>
          </div>

          {/* Franja inferior de 3 píldoras Bento clave */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:col-span-12">
            <div className="bento-tile flex items-center gap-3.5 border-2 border-action-line bg-surface-warm p-4 sm:p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-action font-display text-xl font-bold text-action-ink shadow-[0_3px_0_#ca8a04]">
                $0
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-ink">
                  100% Gratuita MINEDUC
                </p>
                <p className="text-xs font-semibold leading-snug text-muted">
                  Sin matrícula, mensualidad ni cobro de útiles.
                </p>
              </div>
            </div>

            <Link
              href="#sedes"
              className="bento-tile group flex items-center gap-3.5 border-2 border-border bg-surface-sunk p-4 sm:p-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-[0_3px_0_#082f49]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-display text-base font-bold text-ink transition-colors group-hover:text-primary">
                  2 Sedes en Conchalí
                </p>
                <p className="text-xs font-semibold leading-snug text-muted">
                  Vascongados y Gral. Gambino · Mañana y Tarde.
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#chequeo"
              className="bento-tile group flex items-center gap-3.5 border-2 border-border bg-surface p-4 sm:p-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-surface-sunk text-primary ring-2 ring-border">
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-display text-base font-bold text-ink transition-colors group-hover:text-primary">
                  Evaluación sin costo
                </p>
                <p className="text-xs font-semibold leading-snug text-muted">
                  Fonoaudiólogas en la escuela · Sin informe previo.
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
