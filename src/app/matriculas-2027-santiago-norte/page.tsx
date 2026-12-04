import { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Image from "next/image";
import Link from "next/link";
import AgeCalculator from "@/components/sections/AgeCalculator";
import CTASection from "@/components/sections/CTASection";
import JsonLd from "@/components/seo/JsonLd";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  WalletCards,
} from "lucide-react";
import {
  buildBreadcrumbsJsonLd,
  buildWhatsAppUrl,
  siteConfig,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Matrículas 2027 Escuela de Lenguaje Santiago Norte",
  description:
    "Escuela de Lenguaje Ruth en Santiago norte. Cupos 2027 gratuitos con evaluación fonoaudiológica sin costo para niños con TEL en Conchalí.",
  alternates: {
    canonical: "/matriculas-2027-santiago-norte",
  },
  openGraph: {
    title: "Matrículas 2027 Escuela de Lenguaje Santiago Norte",
    description:
      "Escuela de Lenguaje Ruth en Santiago norte. Cupos 2027 gratuitos con evaluación fonoaudiológica sin costo para niños con TEL en Conchalí.",
    url: "/matriculas-2027-santiago-norte",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Matrículas 2027 Escuela de Lenguaje Santiago Norte",
    description:
      "Cupos gratuitos con evaluación fonoaudiológica sin costo para familias del norte de Santiago.",
    images: ["/og-image.jpg"],
  },
};

const whatsappUrl = buildWhatsAppUrl(
  "Hola, quiero consultar cupo 2027 para mi hijo/a en Escuela de Lenguaje Ruth desde el norte de Santiago.",
);

const highlights = [
  {
    title: "Sin matrícula ni mensualidad",
    description:
      "Escuela particular subvencionada, 100% gratuita para todas las familias.",
    icon: WalletCards,
    tone: "border-action-line bg-surface-warm shadow-[0_6px_0_#fde047]",
    iconTone: "bg-action text-action-ink shadow-[0_3px_0_#ca8a04]",
  },
  {
    title: "Evaluación gratuita",
    description:
      "Si no tienes diagnóstico previo, te orientamos y evaluamos en la escuela sin costo.",
    icon: ClipboardCheck,
    tone: "border-sky-bright/70 bg-surface-sunk shadow-[0_6px_0_#bae6fd]",
    iconTone: "bg-primary text-white shadow-[0_3px_0_#082f49]",
  },
  {
    title: "3 a 5 años 11 meses",
    description:
      "Medio Mayor, Pre-Kínder y Kínder, según edad cumplida al 31 de marzo.",
    icon: CalendarCheck,
    tone: "border-border bg-surface shadow-[0_6px_0_#cbe6f9]",
    iconTone: "bg-surface-sunk text-primary ring-2 ring-border",
  },
];

const steps = [
  "Nos escribes por WhatsApp o formulario.",
  "Revisamos edad, cupo, jornada y requisitos.",
  "Agendamos evaluación gratuita o visita a la escuela.",
  "Confirmamos documentos y formalizamos la matrícula.",
];

const comunas = [
  {
    name: "Conchalí",
    detail:
      "Ambas sedes están en Conchalí: Vascongados 4314 y Gral. Gambino 4613. Cercanas a Av. Independencia, Dorsal y El Cortijo, con recorridos y colectivos por El Guanaco y Zapadores.",
  },
  {
    name: "Huechuraba",
    detail:
      "Familias de La Pincoya, El Barrero y Pedro Fontova llegan por Av. Recoleta o El Salto y por Américo Vespucio Norte. El trayecto habitual a la sede es de 10 a 20 minutos.",
  },
  {
    name: "Recoleta",
    detail:
      "Recoleta limita con Conchalí por Av. Recoleta y El Salto. Desde los sectores altos y Einstein el acceso es directo, sin cambios de eje.",
  },
  {
    name: "Independencia",
    detail:
      "Desde Independencia se llega por Av. Independencia y Fermín Vivaceta, continuando hacia Dorsal. Es una de las zonas con conexión más corta a la sede Vascongados.",
  },
  {
    name: "Renca",
    detail:
      "Las familias de Renca cruzan por Dorsal o por el puente sobre el Mapocho hacia El Salto e Independencia. Conviene coordinar la jornada (mañana o tarde) según el horario de transporte.",
  },
  {
    name: "Quilicura",
    detail:
      "Desde Quilicura el acceso es por Américo Vespucio Norte y Manuel Antonio Matta. Recomendamos agendar la evaluación fonoaudiológica y la visita a la escuela el mismo día para un solo viaje.",
  },
];

export default function MatriculasSantiagoNortePage() {
  const breadcrumbsJsonLd = buildBreadcrumbsJsonLd([
    { name: "Inicio", url: "/" },
    {
      name: "Matrículas Santiago Norte",
      url: "/matriculas-2027-santiago-norte",
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd} />
      <div className="overflow-hidden bg-paper">
        <PageHero
          ctaZone="hero-santiago-norte"
          eyebrow="Cupos 2027 · Santiago Norte"
          eyebrowIcon={ShieldCheck}
          title={
            <>
              Escuela de lenguaje en{" "}
              <span className="marker-yellow text-ink">Santiago Norte</span>
            </>
          }
          lead="Recibimos familias de Conchalí, Huechuraba, Renca, Independencia, Recoleta y Quilicura. Evaluación fonoaudiológica gratuita y educación 100% sin costo."
          aside={
            <div className="flex h-full flex-col gap-3.5">
              <figure className="relative flex-1 min-h-56 overflow-hidden rounded-[2rem] border-2 border-sky-bright/70 bg-surface-sunk shadow-[0_6px_0_#bae6fd]">
                <Image
                  src="/vista-cordillera-escuela.jpg"
                  alt="Muros amarillos y celestes de Escuela de Lenguaje Ruth en Conchalí con vista a la cordillera"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                  priority
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-paper/95 px-3 py-1 text-xs font-extrabold text-ink shadow-xs">
                  Conchalí · Acceso directo zona norte
                </figcaption>
              </figure>
              <div className="rounded-[1.5rem] border-2 border-action-line bg-surface-warm p-4 text-xs shadow-[0_4px_0_#fde047]">
                <p className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                  2 Sedes en Conchalí
                </p>
                <p className="mt-1 font-semibold text-muted">
                  Vascongados 4314 · Gral. Gambino 4613 ·{" "}
                  {siteConfig.contact.hours}
                </p>
              </div>
            </div>
          }
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action-glow inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-action px-6 py-3.5 text-base font-extrabold text-action-ink hover:bg-action-hover"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Consultar cupo ahora</span>
            </a>
            <Link
              href="/contacto"
              className="btn-soft-tactile inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl border-2 border-border bg-surface-sunk/65 px-5 py-3.5 text-base font-extrabold text-primary hover:border-sky-bright"
            >
              <span>Dejar mis datos</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </PageHero>

        <section className="bg-paper py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {highlights.map((item) => (
                <article
                  key={item.title}
                  className={`bento-tile border-2 p-6 ${item.tone}`}
                >
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${item.iconTone}`}
                  >
                    <item.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-2xl font-bold leading-tight text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-paper py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[2.25rem] border-2 border-border bg-surface-sunk/65 p-6 sm:p-9 lg:p-11">
              <div className="mb-8 max-w-2xl">
                <span className="inline-flex rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
                  Cobertura norte de Santiago
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Cómo llegar desde cada comuna
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  Las dos sedes están en Conchalí. Estas son las rutas y tiempos
                  habituales de las familias que nos eligen desde comunas
                  vecinas.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {comunas.map((comuna) => (
                  <article
                    key={comuna.name}
                    className="bento-tile border-2 border-border bg-surface p-5 sm:p-6"
                  >
                    <h3 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
                      <MapPin
                        className="h-5 w-5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{comuna.name}</span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {comuna.detail}
                    </p>
                  </article>
                ))}
              </div>

              <p className="mt-6 text-sm font-semibold text-muted">
                ¿Vienes de otra comuna del sector norte? Escríbenos por WhatsApp
                y te indicamos la ruta y la jornada que mejor te acomoda.
              </p>
            </div>
          </div>
        </section>

        <AgeCalculator />

        <section data-cta="cierre-santiago-norte" className="bg-paper py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="rounded-[2rem] border-2 border-border bg-surface p-6 sm:p-8 lg:col-span-6">
                <span className="inline-flex rounded-full bg-surface-warm px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-ink ring-1 ring-action-line">
                  Proceso simple
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
                  En una conversación resolvemos el primer paso
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  Sabemos que muchas familias no tienen claro si corresponde
                  escuela de lenguaje, qué documentos necesitan o si la
                  evaluación tiene costo. Te orientamos antes de pedir cualquier
                  trámite.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-action-glow inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-action px-6 py-3 text-sm font-extrabold text-action-ink hover:bg-action-hover"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>Hablar por WhatsApp</span>
                  </a>
                  <a
                    href={siteConfig.contact.phone.href}
                    className="btn-soft-tactile inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-border bg-paper px-6 py-3 text-sm font-extrabold text-primary hover:border-primary"
                  >
                    <PhoneCall className="h-5 w-5" aria-hidden="true" />
                    <span>{siteConfig.contact.phone.label}</span>
                  </a>
                </div>
              </div>

              <div className="rounded-[2rem] border-2 border-action-line bg-surface-warm p-6 shadow-[0_6px_0_#fde047] sm:p-8 lg:col-span-6">
                <h3 className="font-display text-2xl font-bold text-ink">
                  Pasos de postulación
                </h3>
                <ol className="mt-5 space-y-3.5">
                  {steps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-center gap-3.5 rounded-2xl bg-surface px-4 py-3"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-dark font-display text-base font-bold text-accent-on-dark">
                        {index + 1}
                      </span>
                      <span className="text-sm font-bold text-ink sm:text-base">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-border bg-surface-sunk/80 p-4">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-semibold leading-relaxed text-ink/85 sm:text-sm">
                    Si no cuentas con informe fonoaudiológico, la escuela
                    realiza la evaluación inicial sin costo para la familia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </div>
    </>
  );
}
