import { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Image from "next/image";
import { Eye, Heart, Smile, Sparkles, Target } from "lucide-react";
import CTASection from "@/components/sections/CTASection";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbsJsonLd } from "@/lib/site";
import TeamSection from "@/components/sections/TeamSection";

export const metadata: Metadata = {
  title: "Sobre Nosotros — Historia, Misión y Equipo Educativo",
  description:
    "Conoce la historia, sellos pedagógicos y el equipo de fonoaudiólogos y educadoras diferenciales de Escuela de Lenguaje Ruth en Conchalí.",
  alternates: {
    canonical: "/nosotros",
  },
  openGraph: {
    title: "Sobre Nosotros | Escuela de Lenguaje Ruth",
    description:
      "Compromiso con el desarrollo del lenguaje, valores y acompañamiento integral a las familias de Conchalí y zona norte.",
    url: "/nosotros",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Equipo educativo de Escuela de Lenguaje Ruth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sobre Nosotros | Escuela de Lenguaje Ruth",
    description: "Misión, visión y equipo de Escuela de Lenguaje Ruth.",
    images: ["/og-image.jpg"],
  },
};

const values = [
  {
    title: "Misión",
    description:
      "Acompañar y superar los trastornos de la comunicación presentes en la etapa preescolar a través de educación y fonoaudiología gratuita.",
    icon: Target,
    tone: "border-sky-bright/70 bg-surface-sunk shadow-[0_6px_0_#bae6fd]",
    iconTone: "bg-primary text-white shadow-[0_3px_0_#082f49]",
  },
  {
    title: "Visión",
    description:
      "Entregar un servicio integral con apoyo preventivo y social, enfocado en el desarrollo pleno de cada niño y niña con valores.",
    icon: Eye,
    tone: "border-action-line bg-surface-warm shadow-[0_6px_0_#fde047]",
    iconTone: "bg-action text-action-ink shadow-[0_3px_0_#ca8a04]",
  },
  {
    title: "Valores Institucionales",
    description:
      "El respeto, el diálogo, la tolerancia, la responsabilidad, la honestidad y la amistad son la base de nuestra convivencia escolar.",
    icon: Heart,
    tone: "border-border bg-surface shadow-[0_6px_0_#cbe6f9]",
    iconTone: "bg-surface-sunk text-primary ring-2 ring-border",
  },
];

const sellos = [
  {
    title: "Currículo humanista",
    description:
      "Valoramos y respetamos la singularidad y el ritmo de cada niño y niña.",
    icon: Heart,
    iconBg: "bg-primary text-white shadow-[0_3px_0_#082f49]",
  },
  {
    title: "Autonomía y crecimiento",
    description:
      "Potenciamos activamente la independencia y seguridad personal en el día a día.",
    icon: Smile,
    iconBg: "bg-action text-action-ink shadow-[0_3px_0_#ca8a04]",
  },
  {
    title: "Enfoque en procesos",
    description:
      "Nos centramos en el camino de aprendizaje y disfrute, no solo en los resultados.",
    icon: Eye,
    iconBg: "bg-surface-sunk text-primary ring-2 ring-border",
  },
];

export default function NosotrosPage() {
  const breadcrumbsJsonLd = buildBreadcrumbsJsonLd([
    { name: "Inicio", url: "/" },
    { name: "Nosotros", url: "/nosotros" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd} />
      <div className="overflow-hidden bg-paper">
        <PageHero
          eyebrow="Nuestra esencia · Conchalí"
          eyebrowIcon={Heart}
          title={
            <>
              Historia y{" "}
              <span className="marker-yellow text-ink">compromiso</span>
            </>
          }
          lead="La Escuela de Lenguaje Ruth nació con el propósito de acompañar a las familias de Conchalí en el desarrollo comunicativo de sus hijos, poniendo el corazón en cada jornada."
          aside={
            <figure className="relative h-full min-h-64 overflow-hidden rounded-[2rem] border-2 border-sky-bright/70 bg-surface-sunk shadow-[0_6px_0_#bae6fd]">
              <Image
                src="/equipo-escuela-ruth.jpg"
                alt="Equipo de educadoras y profesionales de Escuela de Lenguaje Ruth"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-top"
                priority
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-paper/95 px-3 py-1 text-xs font-extrabold text-ink shadow-xs">
                Equipo docente · Escuelitas Ruth
              </figcaption>
            </figure>
          }
        />

        {/* Misión, Visión y Valores */}
        <section className="bg-paper py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div
              data-reveal-group
              className="grid grid-cols-1 gap-5 md:grid-cols-3"
            >
              {values.map((item) => (
                <article
                  key={item.title}
                  className={`bento-tile border-2 p-6 sm:p-7 ${item.tone}`}
                >
                  <div
                    className={`mb-5 flex h-13 w-13 items-center justify-center rounded-2xl ${item.iconTone}`}
                  >
                    <item.icon size={26} aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Filosofía y Sellos Educativos */}
        <section data-reveal className="bg-paper py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-8 rounded-[2.25rem] border-2 border-border bg-surface p-6 sm:p-9 lg:grid-cols-12 lg:gap-12">
              <div className="relative lg:col-span-5">
                <figure className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border-2 border-action-line bg-surface-warm shadow-[0_6px_0_#fde047] lg:aspect-square">
                  <Image
                    src="/dia-del-profesor-vascongados-1.jpg"
                    alt="Educadoras y niños compartiendo con alegría en Escuela de Lenguaje Ruth"
                    fill
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover object-[center_35%]"
                  />
                  <figcaption className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-paper/95 px-3 py-1 text-xs font-extrabold text-ink shadow-xs">
                    <Sparkles
                      className="h-3.5 w-3.5 text-primary"
                      aria-hidden="true"
                    />
                    <span>Acompañar con cercanía</span>
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-7">
                <span className="inline-flex rounded-full border border-border bg-surface-sunk px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
                  Filosofía pedagógica
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Nuestros Sellos Educativos
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-muted">
                  En Escuelitas Ruth nuestra labor se distingue por tres pilares
                  que guían el trabajo diario en sala y patio:
                </p>

                <ul data-reveal-group className="mt-6 space-y-3.5">
                  {sellos.map((sello) => (
                    <li
                      key={sello.title}
                      className="bento-tile flex items-start gap-4 border-2 border-border bg-paper p-4 sm:p-5"
                    >
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${sello.iconBg}`}
                      >
                        <sello.icon size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-ink">
                          {sello.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {sello.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <TeamSection />
        <CTASection />
      </div>
    </>
  );
}
