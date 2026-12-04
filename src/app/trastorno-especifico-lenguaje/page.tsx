import { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import Link from "next/link";
import AgeCalculator from "@/components/sections/AgeCalculator";
import SpeechChecklist from "@/components/sections/SpeechChecklist";
import CTASection from "@/components/sections/CTASection";
import JsonLd from "@/components/seo/JsonLd";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Heart,
  MessageCircle,
  Mic,
  Shield,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import {
  buildBreadcrumbsJsonLd,
  buildWhatsAppUrl,
  siteConfig,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "¿Qué es el TEL? Trastorno Específico del Lenguaje en niños",
  description:
    "Descubre qué es el TEL, cómo detectarlo en tu hijo y cómo una escuela de lenguaje puede ayudar. Evaluación fonoaudiológica gratuita en Conchalí.",
  alternates: {
    canonical: "/trastorno-especifico-lenguaje",
  },
  openGraph: {
    title: "¿Qué es el TEL? Trastorno Específico del Lenguaje en niños",
    description:
      "Descubre qué es el TEL, cómo detectarlo en tu hijo y cómo una escuela de lenguaje puede ayudar. Evaluación fonoaudiológica gratuita en Conchalí.",
    url: "/trastorno-especifico-lenguaje",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "¿Qué es el TEL? | Escuela de Lenguaje Ruth",
    description: "Señales, diagnóstico y apoyo para niños con TEL en Conchalí.",
    images: ["/og-image.jpg"],
  },
};

const whatsappUrl = buildWhatsAppUrl(
  "Hola, quisiera saber si mi hijo(a) puede tener TEL y cómo acceder a una evaluación fonoaudiológica gratuita en Escuela de Lenguaje Ruth.",
);

const warningSigns = [
  {
    icon: Mic,
    title: "No pronuncia bien para su edad",
    description:
      "Tiene sonidos o palabras que otros niños de su edad ya dicen con claridad. Familiares o amigos frecuentemente no le entienden.",
  },
  {
    icon: Brain,
    title: "Le cuesta encontrar las palabras",
    description:
      'Se bloquea al hablar, dice "eso" o "cosa" para referirse a objetos que ya conoce, o tarda en expresar lo que quiere decir.',
  },
  {
    icon: BookOpen,
    title: "Sus frases son más cortas",
    description:
      "Usa frases simples o palabras sueltas cuando debería construir oraciones. A los 3 años debería unir al menos 2–3 palabras.",
  },
  {
    icon: AlertCircle,
    title: "Le cuesta entender instrucciones",
    description:
      "Parece no comprender lo que se le dice, necesita que le repitan o que se le muestre físicamente lo que se espera.",
  },
  {
    icon: Heart,
    title: "Evita hablar o se frustra",
    description:
      "Se enoja, llora o se aisla cuando no logra hacerse entender. Prefiere señalar o usar gestos en vez de palabras.",
  },
  {
    icon: Users,
    title: "El jardín o pediatra sugirió evaluar",
    description:
      "La educadora, pediatra o neuropediatra indicó que el lenguaje de tu hijo(a) convendría revisarlo con fonoaudiólogo.",
  },
  {
    icon: Shield,
    title: "Diagnóstico previo de TEL",
    description:
      "Ya cuenta con un informe fonoaudiológico que menciona TEL, trastorno del lenguaje, disfasia o retraso simple del lenguaje.",
  },
  {
    icon: Star,
    title: "Solo le entiende su familia cercana",
    description:
      "Su habla es muy particular, al punto que personas fuera de su hogar tienen dificultades para comprender lo que dice.",
  },
];

const telFacts = [
  {
    label: "de los niños en edad preescolar presentan TEL",
    value: "7–10%",
    tone: "border-sky-bright/70 bg-surface-sunk shadow-[0_5px_0_#bae6fd]",
    badge: "bg-primary text-white",
  },
  {
    label: "mejoran notablemente con apoyo temprano",
    value: "9 de 10",
    tone: "border-action-line bg-surface-warm shadow-[0_5px_0_#fde047]",
    badge: "bg-action text-action-ink",
  },
  {
    label: "evaluación diagnóstica en nuestra escuela",
    value: "$0",
    tone: "border-border bg-surface shadow-[0_5px_0_#cbe6f9]",
    badge: "bg-primary-dark text-accent-on-dark",
  },
];

const schoolFeatures = [
  {
    icon: Users,
    title: "Equipos especializados",
    description:
      "Educadoras diferenciales y fonoaudiólogas trabajando coordinadas todos los días con grupos pequeños.",
  },
  {
    icon: Brain,
    title: "Terapia integrada al aula",
    description:
      "Las sesiones de fonoaudiología ocurren dentro de la rutina escolar para reforzar el lenguaje en situaciones reales.",
  },
  {
    icon: BookOpen,
    title: "Currículo adaptado",
    description:
      "Se trabaja lenguaje oral, comprensión, vocabulario, conciencia fonológica y habilidades pre-lectoras (MINEDUC).",
  },
  {
    icon: Heart,
    title: "Apoyo a la familia",
    description:
      "Orientaciones periódicas para reforzar el lenguaje en el hogar y participar activamente en el progreso.",
  },
];

const requirements = [
  "Edad entre 3 años y 5 años 11 meses al 31 de marzo del año escolar.",
  "Diagnóstico de TEL, disfasia o retraso del lenguaje emitido por fonoaudiólogo.",
  "Si no tienes informe, la escuela orienta y realiza la evaluación inicial sin costo.",
  "Sin matrícula ni mensualidad: la educación es gratuita para todas las familias.",
  "Disponibilidad en jornada mañana o tarde, según cupos por nivel.",
];

export default function TrastornoEspecificoLenguajePage() {
  const breadcrumbsJsonLd = buildBreadcrumbsJsonLd([
    { name: "Inicio", url: "/" },
    {
      name: "Trastorno Específico del Lenguaje (TEL)",
      url: "/trastorno-especifico-lenguaje",
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd} />
      <div className="overflow-hidden bg-paper">
        <PageHero
          ctaZone="hero-tel"
          eyebrow="Trastorno Específico del Lenguaje"
          eyebrowIcon={Brain}
          title={
            <>
              ¿Qué es el{" "}
              <span className="marker-yellow text-ink">TEL</span> en niños?
            </>
          }
          lead="El TEL es una dificultad del desarrollo del lenguaje que afecta la comprensión o expresión oral, sin que exista una causa intelectual, auditiva o neurológica que lo explique."
          aside={
            <div className="flex h-full flex-col justify-between gap-3.5">
              {telFacts.map((fact) => (
                <div
                  key={fact.label}
                  className={`flex items-center gap-4 rounded-[1.5rem] border-2 p-4 ${fact.tone}`}
                >
                  <span
                    className={`shrink-0 rounded-2xl px-3.5 py-2 font-display text-xl font-bold ${fact.badge}`}
                  >
                    {fact.value}
                  </span>
                  <p className="text-sm font-bold leading-snug text-ink">
                    {fact.label}
                  </p>
                </div>
              ))}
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
              <span>Consultar evaluación gratuita</span>
            </a>
            <Link
              href="/admision"
              className="btn-soft-tactile inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl border-2 border-border bg-surface-sunk/65 px-5 py-3.5 text-base font-extrabold text-primary hover:border-sky-bright"
            >
              <span>Ver requisitos</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </PageHero>

        {/* Señales de alerta */}
        <section className="bg-paper py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-9 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-sunk px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Señales de alerta
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                ¿Cómo sé si mi hijo tiene TEL?
              </h2>
              <p className="mt-2 text-base leading-relaxed text-muted">
                Estas son las señales más frecuentes que las familias notan
                antes de consultar con una fonoaudióloga.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {warningSigns.map((sign) => (
                <article
                  key={sign.title}
                  className="bento-tile border-2 border-border bg-surface p-5"
                >
                  <div className="mb-3.5 flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-sunk text-primary ring-2 ring-border">
                    <sign.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold leading-snug text-ink">
                    {sign.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {sign.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 flex items-start gap-3.5 rounded-[1.75rem] border-2 border-action-line bg-surface-warm p-5 sm:p-6">
              <CheckCircle2
                className="mt-0.5 h-6 w-6 shrink-0 text-primary"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-ink/85 sm:text-base">
                <strong className="text-ink">
                  ¿Reconoces alguna de estas señales?
                </strong>{" "}
                La intervención temprana en etapa preescolar entrega las mejores
                herramientas para avanzar. Podemos orientarte sin costo.
              </p>
            </div>
          </div>
        </section>

        <SpeechChecklist />

        {/* Definición clínica */}
        <section className="bg-paper py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="rounded-[2rem] border-2 border-border bg-surface p-6 sm:p-8 lg:col-span-6">
                <span className="inline-flex rounded-full bg-surface-sunk px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
                  Definición clara
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
                  ¿Qué es el TEL exactamente?
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
                  <p>
                    El{" "}
                    <strong className="text-ink">
                      Trastorno Específico del Lenguaje (TEL)
                    </strong>{" "}
                    es una dificultad significativa en la adquisición y uso del
                    lenguaje oral, que no se explica por pérdida auditiva,
                    discapacidad intelectual ni falta de estimulación.
                  </p>
                  <p>
                    Puede afectar tanto la{" "}
                    <strong className="text-ink">comprensión</strong> (entender
                    lo que le dicen) como la{" "}
                    <strong className="text-ink">expresión</strong> (construir
                    frases, encontrar palabras o pronunciar).
                  </p>
                  <p>
                    El TEL{" "}
                    <strong className="text-ink">
                      no es lo mismo que el autismo
                    </strong>{" "}
                    ni una discapacidad intelectual: el niño aprende y juega con
                    normalidad, y su apoyo se concentra en el lenguaje oral.
                  </p>
                </div>
              </div>

              <div className="space-y-3.5 lg:col-span-6">
                {[
                  {
                    title: "TEL no es discapacidad intelectual",
                    body: "Una dificultad del lenguaje no define la capacidad intelectual de un niño o niña. Cada perfil se evalúa de manera integral.",
                    icon: Brain,
                  },
                  {
                    title: "TEL no es autismo",
                    body: "Son condiciones diferentes, aunque algunas señales puedan parecerse. Solo una evaluación profesional permite diferenciarlas.",
                    icon: Heart,
                  },
                  {
                    title: "El apoyo oportuno marca la diferencia",
                    body: "El acompañamiento especializado favorece la comunicación diaria y reduce dificultades en la entrada a primero básico.",
                    icon: AlertCircle,
                  },
                  {
                    title: "Intervención temprana entre los 3 y 5 años",
                    body: "En la etapa preescolar el cerebro tiene enorme plasticidad para incorporar sonidos, vocabulario y confianza.",
                    icon: Sparkles,
                  },
                ].map((card) => (
                  <article
                    key={card.title}
                    className="bento-tile flex items-start gap-4 border-2 border-border bg-surface-sunk/60 p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-surface text-primary ring-2 ring-border">
                      <card.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-ink">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {card.body}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Rol de una escuela de lenguaje en bloque Bento profundo */}
        <section className="bg-paper py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[2.25rem] border-2 border-primary-dark bg-primary-dark p-6 text-white sm:p-10 lg:p-12">
              <div className="mb-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-accent-on-dark">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    El rol del establecimiento
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                    ¿Qué hace una escuela de lenguaje?
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-white/85 sm:text-lg">
                    Combina educación parvularia con intervención
                    fonoaudiológica diaria, pensada especialmente para niños y
                    niñas con TEL.
                  </p>
                  <div className="mt-5 flex items-start gap-3 rounded-2xl border border-white/20 bg-white/10 p-4">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent-on-dark"
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-relaxed text-white/90">
                      Con financiamiento estatal MINEDUC:{" "}
                      <strong className="text-accent-on-dark">
                        100% gratuita
                      </strong>{" "}
                      para las familias, sin matrícula ni mensualidad.
                    </p>
                  </div>
                </div>

                <figure className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border-2 border-white/25 lg:col-span-5">
                  <Image
                    src="/tel-fonoaudiologia.jpg"
                    alt="Sesión de estimulación del lenguaje con fonoaudióloga y niños preescolares"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <figcaption className="absolute bottom-3 left-3 rounded-full bg-paper/95 px-3 py-1 text-xs font-extrabold text-ink shadow-xs">
                    Subvención MINEDUC · $0
                  </figcaption>
                </figure>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {schoolFeatures.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-[1.5rem] border border-white/15 bg-white/10 p-5"
                  >
                    <div className="mb-3.5 flex h-11 w-11 items-center justify-center rounded-2xl bg-action text-action-ink">
                      <feature.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <AgeCalculator />

        {/* Requisitos de ingreso */}
        <section data-cta="requisitos-tel" className="bg-paper py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <div className="rounded-[2rem] border-2 border-border bg-surface p-6 sm:p-8 lg:col-span-7">
                <span className="inline-flex rounded-full bg-surface-sunk px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
                  Requisitos de ingreso
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
                  ¿Mi hijo puede ir a Escuela Ruth?
                </h2>
                <p className="mt-2.5 text-base leading-relaxed text-muted">
                  Atendemos niños y niñas de{" "}
                  <strong className="text-ink">3 a 5 años 11 meses</strong> con
                  TEL u orientación de evaluación fonoaudiológica. Acceso{" "}
                  <strong className="text-ink">100% gratuito</strong>.
                </p>

                <ul className="mt-6 space-y-3">
                  {requirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-3 rounded-2xl bg-paper px-4 py-3"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-bold leading-relaxed text-ink/90">
                        {req}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-action-glow inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-action px-6 py-3 text-sm font-extrabold text-action-ink hover:bg-action-hover"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>Consultar por WhatsApp</span>
                  </a>
                  <Link
                    href="/admision"
                    className="btn-soft-tactile inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-border bg-surface-sunk/65 px-5 py-3 text-sm font-extrabold text-primary hover:border-sky-bright"
                  >
                    <span>Ver proceso de admisión</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="rounded-[2rem] border-2 border-action-line bg-surface-warm p-6 shadow-[0_6px_0_#fde047] sm:p-8 lg:col-span-5">
                <h3 className="font-display text-2xl font-bold leading-tight text-ink">
                  ¿No tienes diagnóstico todavía?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/85">
                  Muchas familias llegan sin informe fonoaudiológico.{" "}
                  <strong>No es un obstáculo.</strong> Podemos ayudarte así:
                </p>
                <ol className="mt-5 space-y-3">
                  {[
                    "Orientarte telefónicamente o por WhatsApp.",
                    "Realizar una evaluación inicial en la escuela sin costo.",
                    "Entregarte el informe diagnóstico y orientación clara.",
                    "Explicarte los pasos del proceso de matrícula.",
                  ].map((step, index) => (
                    <li
                      key={step}
                      className="flex items-center gap-3 rounded-2xl bg-surface px-4 py-3"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary-dark font-display text-sm font-bold text-accent-on-dark">
                        {index + 1}
                      </span>
                      <span className="text-sm font-bold text-ink">{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-border bg-surface p-4">
                  <Heart
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-semibold leading-relaxed text-muted sm:text-sm">
                    2 Sedes en Conchalí (Vascongados 4314 · Gral. Gambino 4613)
                    —{" "}
                    <a
                      href={siteConfig.contact.phone.href}
                      className="font-extrabold text-primary underline hover:text-primary-dark"
                    >
                      {siteConfig.contact.phone.label}
                    </a>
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
