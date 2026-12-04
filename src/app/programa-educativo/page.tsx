import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import {
  ArrowRight,
  Baby,
  Ban,
  BookOpen,
  Brain,
  Calendar,
  GraduationCap,
  MessageCircle,
  Music,
  Rocket,
  Sparkles,
  Speech,
  Users2,
} from "lucide-react";
import CTASection from "@/components/sections/CTASection";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbsJsonLd, createWhatsAppUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Programa Educativo y Fonoaudiológico — Niveles Medio Mayor a Kínder",
  description:
    "Descubre nuestro modelo pedagógico parvulario y la intervención fonoaudiológica para niños con TEL en niveles Medio Mayor, Pre-Kínder y Kínder en Conchalí.",
  alternates: {
    canonical: "/programa-educativo",
  },
  openGraph: {
    title: "Programa Educativo | Escuela de Lenguaje Ruth",
    description:
      "Modelo pedagógico integral y fonoaudiológico gratuito para niños de 3 a 5 años en Conchalí.",
    url: "/programa-educativo",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Programa Educativo Escuela de Lenguaje Ruth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Programa Educativo | Escuela de Lenguaje Ruth",
    description:
      "Niveles Medio Mayor, Pre-Kínder y Kínder con terapia fonoaudiológica integrada.",
    images: ["/og-image.jpg"],
  },
};

const programs = [
  {
    title: "Medio Mayor",
    age: "3 a 4 años",
    stage: "Etapa 1",
    description:
      "Iniciamos el camino del lenguaje a través del juego libre, la música y la exploración sensorial. Fomentamos la interacción y el descubrimiento.",
    icon: Music,
    cardTone: "border-sky-bright/70 bg-surface-sunk shadow-[0_6px_0_#bae6fd]",
    iconTone: "bg-surface text-primary ring-2 ring-border",
  },
  {
    title: "Pre-Kínder",
    age: "4 a 5 años",
    stage: "Etapa 2",
    description:
      "Fortalecemos la estructura del lenguaje y la interacción social en un ambiente lúdico. Comenzamos a integrar rutinas escolares y habilidades pre-académicas.",
    icon: Users2,
    cardTone: "border-action-line bg-surface-warm shadow-[0_6px_0_#fde047]",
    iconTone: "bg-action text-action-ink shadow-[0_3px_0_#ca8a04]",
  },
  {
    title: "Kínder",
    age: "5 a 5 años 11 meses",
    stage: "Etapa 3",
    description:
      "Preparamos la transición a la educación básica regular con énfasis en la conciencia fonológica y el desarrollo integral de sus habilidades de comunicación.",
    icon: BookOpen,
    cardTone: "border-border bg-surface shadow-[0_6px_0_#cbe6f9]",
    iconTone: "bg-primary text-white shadow-[0_3px_0_#082f49]",
  },
];

const focusAreas = [
  {
    title: "Juego y exploración",
    description:
      "Aprendemos a través del juego libre, la música y la exploración sensorial.",
    icon: Baby,
    iconBg: "bg-surface-sunk text-primary ring-2 ring-border",
  },
  {
    title: "Comunicación y lenguaje",
    description:
      "Estimulamos la interacción y el desarrollo del lenguaje en un ambiente lúdico.",
    icon: MessageCircle,
    iconBg: "bg-action text-action-ink shadow-[0_3px_0_#ca8a04]",
  },
  {
    title: "Socialización",
    description:
      "Fomentamos la interacción social, las rutinas y las habilidades pre-académicas.",
    icon: Users2,
    iconBg: "bg-surface-warm text-ink ring-2 ring-action-line",
  },
  {
    title: "Transición escolar",
    description:
      "Preparamos la entrada a la educación básica con conciencia fonológica.",
    icon: GraduationCap,
    iconBg: "bg-primary text-white shadow-[0_3px_0_#082f49]",
  },
];

const programWhatsAppUrl = createWhatsAppUrl({ source: "hero" });

export default function ProgramaPage() {
  const breadcrumbsJsonLd = buildBreadcrumbsJsonLd([
    { name: "Inicio", url: "/" },
    { name: "Programa Educativo", url: "/programa-educativo" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd} />
      <div className="overflow-hidden bg-paper">
        <PageHero
          eyebrow="Educación parvularia y fonoaudiología"
          eyebrowIcon={Sparkles}
          title={
            <>
              Nuestro{" "}
              <span className="marker-yellow text-ink">modelo educativo</span>
            </>
          }
          lead="Un enfoque centrado en el bienestar, el juego y el desarrollo natural de las habilidades de comunicación de tu hijo(a) de 3 a 5 años."
          aside={
            <figure className="relative h-full min-h-64 overflow-hidden rounded-[2rem] border-2 border-sky-bright/70 bg-surface-sunk shadow-[0_6px_0_#bae6fd]">
              <Image
                src="/gambino-casa-de-juegos.jpeg"
                alt="Espacio lúdico de aprendizaje en Escuela de Lenguaje Ruth"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
                priority
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-paper/95 px-3 py-1 text-xs font-extrabold text-ink shadow-xs">
                Aprender jugando · Terapia integrada
              </figcaption>
            </figure>
          }
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={programWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action-glow inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-action px-6 py-3 text-sm font-extrabold text-action-ink hover:bg-action-hover sm:text-base"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Consultar cupos 2027</span>
            </a>
            <Link
              href="/trastorno-especifico-lenguaje"
              className="btn-soft-tactile inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-border bg-surface-sunk/65 px-5 py-3 text-sm font-extrabold text-primary hover:border-sky-bright sm:text-base"
            >
              <span>Guía completa sobre el TEL</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </PageHero>

        {/* ¿Qué es el TEL? en contenedor Bento cálido */}
        <section data-reveal className="bg-paper py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[2.25rem] border-2 border-primary-dark bg-primary-dark p-6 text-white sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-accent-on-dark">
                    Información clave
                  </span>
                  <h2
                    id="que-es-tel"
                    className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl"
                  >
                    ¿Qué es el{" "}
                    <span className="text-accent-on-dark">TEL?</span>
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-white/85">
                    <p>
                      El Trastorno Específico del Lenguaje (TEL) es una
                      dificultad en el desarrollo del lenguaje que no tiene una
                      causa médica o física evidente.
                    </p>
                    <p>
                      No se trata de falta de inteligencia ni de problemas de
                      audición. Los niños con TEL simplemente necesitan apoyo
                      especializado y estrategias pedagógicas afectuosas para
                      desarrollar su capacidad de comunicarse.
                    </p>
                  </div>

                  <div
                    data-reveal-group
                    className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3"
                  >
                    <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
                      <Ban
                        className="mb-2 text-accent-on-dark"
                        size={22}
                        aria-hidden="true"
                      />
                      <p className="text-sm font-bold leading-snug text-white">
                        Sin causa médica evidente
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
                      <Brain
                        className="mb-2 text-accent-on-dark"
                        size={22}
                        aria-hidden="true"
                      />
                      <p className="text-sm font-bold leading-snug text-white">
                        No es falta de inteligencia
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
                      <Rocket
                        className="mb-2 text-accent-on-dark"
                        size={22}
                        aria-hidden="true"
                      />
                      <p className="text-sm font-bold leading-snug text-white">
                        Mejora con apoyo temprano
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-3.5 rounded-2xl border border-white/20 bg-white/10 p-4">
                    <Speech
                      className="shrink-0 text-accent-on-dark"
                      size={28}
                      aria-hidden="true"
                    />
                    <p className="text-sm font-bold leading-relaxed text-white">
                      Con intervención oportuna y cercana, los niños logran
                      grandes avances en su comunicación diaria.
                    </p>
                  </div>
                </div>

                <figure className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border-2 border-white/25 bg-surface-sunk lg:col-span-5 lg:aspect-square">
                  <Image
                    src="/tel-fonoaudiologia.jpg"
                    alt="Educadora y fonoaudióloga realizando estimulación del lenguaje a niños preescolares con juegos educativos"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <figcaption className="absolute bottom-3 left-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-paper/95 px-3 py-1 text-xs font-extrabold text-ink shadow-xs">
                      Estimulación y Juego
                    </span>
                    <span className="rounded-full bg-action px-3 py-1 text-xs font-extrabold text-action-ink shadow-xs">
                      Fonoaudiología $0
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Pilares del enfoque */}
        <section data-reveal className="bg-paper py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-9 max-w-2xl">
              <span className="inline-flex rounded-full border border-border bg-surface-sunk px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
                Nuestro enfoque
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Así acompañamos cada etapa
              </h2>
            </div>

            <div
              data-reveal-group
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {focusAreas.map((area) => (
                <article
                  key={area.title}
                  className="bento-tile border-2 border-border bg-surface p-6"
                >
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${area.iconBg}`}
                  >
                    <area.icon size={24} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {area.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Niveles Educativos (coherentes con Inicio) */}
        <section
          id="niveles"
          data-reveal
          className="scroll-mt-28 bg-paper py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-9 max-w-2xl">
              <span className="inline-flex rounded-full border border-border bg-surface-warm px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-ink">
                Medio Mayor · Pre-Kínder · Kínder
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Nuestros Niveles
              </h2>
              <p className="mt-2 text-base leading-relaxed text-muted">
                Organizamos el aprendizaje respetando el ritmo y la etapa
                evolutiva de cada niño.
              </p>
            </div>

            <div
              data-reveal-group
              className="grid grid-cols-1 gap-5 md:grid-cols-3"
            >
              {programs.map((program) => (
                <article
                  key={program.title}
                  className={`bento-tile flex flex-col justify-between border-2 p-6 sm:p-7 ${program.cardTone}`}
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <div
                        className={`flex h-13 w-13 items-center justify-center rounded-2xl ${program.iconTone}`}
                      >
                        <program.icon size={26} aria-hidden="true" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-extrabold text-primary shadow-2xs">
                        <Calendar size={13} aria-hidden="true" />
                        {program.age}
                      </span>
                    </div>

                    <p className="text-xs font-extrabold uppercase tracking-[0.1em] text-primary">
                      {program.stage}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-ink">
                      {program.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                      {program.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <Link
                      href={`/contacto?level=${encodeURIComponent(program.title)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-extrabold text-primary hover:text-primary-dark"
                    >
                      <span>Consultar cupos para {program.title}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </div>
    </>
  );
}
