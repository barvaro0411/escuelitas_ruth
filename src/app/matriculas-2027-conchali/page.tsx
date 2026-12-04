import { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Image from "next/image";
import Link from "next/link";
import AgeCalculator from "@/components/sections/AgeCalculator";
import SedesSelector from "@/components/sections/SedesSelector";
import CTASection from "@/components/sections/CTASection";
import ResponseNote from "@/components/ui/ResponseNote";
import JsonLd from "@/components/seo/JsonLd";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  MapPin,
  MessageCircle,
  PackageCheck,
  PhoneCall,
  ShieldCheck,
  Users,
  WalletCards,
} from "lucide-react";
import {
  buildBreadcrumbsJsonLd,
  buildWhatsAppUrl,
  siteConfig,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Matrículas 2027 Escuela de Lenguaje en Conchalí | 100% Gratuita",
  description:
    "Postula a cupos 2027 en Escuela de Lenguaje Ruth, Conchalí. Especialistas en TEL, evaluación fonoaudiológica gratuita, $0 matrícula y útiles incluidos.",
  alternates: {
    canonical: "/matriculas-2027-conchali",
  },
  openGraph: {
    title: "Matrículas 2027 Escuela de Lenguaje Ruth | Conchalí",
    description:
      "Educación y fonoaudiología 100% gratuita para niños de 3 a 5 años 11 meses con TEL en Conchalí. Reconocido por MINEDUC (RBD 10375-6 y 26106-8).",
    url: "/matriculas-2027-conchali",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Matrículas 2027 | Escuela de Lenguaje Ruth en Conchalí",
    description:
      "Educación gratuita y evaluación fonoaudiológica sin costo. Dos sedes en Conchalí.",
    images: ["/og-image.jpg"],
  },
};

const mainWhatsAppUrl = buildWhatsAppUrl(
  "Hola, quisiera consultar cupos 2027 para mi hijo(a) en Escuela de Lenguaje Ruth y agendar una evaluación fonoaudiológica gratuita.",
);

const faqsConchali = [
  {
    question: "¿Cómo sé si mi hijo(a) necesita una escuela de lenguaje?",
    answer:
      "Si notas que tu hijo de 3 a 5 años habla poco, no se le entiende al hablar, confunde sonidos, o le cuesta formular oraciones para su edad, puede presentar Trastorno Específico del Lenguaje (TEL). No necesitas venir con un examen previo: nuestras fonoaudiólogas realizan una evaluación diagnóstica completa y sin costo en la escuela.",
  },
  {
    question:
      "¿Es realmente 100% gratuita? ¿Hay cobros de mensualidad o matrícula?",
    answer:
      "Es 100% gratuita. Al ser una escuela particular subvencionada por el Estado de Chile (MINEDUC), no se cobra matrícula, colegiatura, mensualidad ni cuotas sorpresa. Además, todos los materiales y útiles escolares son provistos por la escuela.",
  },
  {
    question: "¿Qué jornadas y niveles están disponibles?",
    answer:
      "Atendemos Medio Mayor (3 años), Pre-Kínder (4 años) y Kínder (5 años) en dos jornadas: Mañana (08:15 a 12:15 hrs) y Tarde (13:30 a 17:15 hrs) de lunes a viernes en ambas sedes de Conchalí.",
  },
  {
    question:
      "¿Podemos postular si vivimos en comunas cercanas como Huechuraba o Renca?",
    answer:
      "¡Sí! Aunque estamos ubicados en Conchalí, recibimos niños y niñas de todas las comunas cercanas (Huechuraba, Renca, Recoleta, Independencia, Quilicura) sin restricción de domicilio.",
  },
];

const guarantees = [
  {
    icon: WalletCards,
    title: "$0 Costo Total",
    body: "Escuela particular subvencionada 100% gratuita por el Estado. No cobramos matrícula, mensualidades ni cuotas de centro de padres.",
    foot: "Gratuidad Oficial MINEDUC",
    tone: "border-action-line bg-surface-warm shadow-[0_6px_0_#fde047]",
    iconTone: "bg-action text-action-ink shadow-[0_3px_0_#ca8a04]",
  },
  {
    icon: ClipboardCheck,
    title: "Evaluación TEL Gratuita",
    body: "¿No tienes diagnóstico? Nuestras fonoaudiólogas evalúan a tu hijo en la escuela sin costo alguno para orientar si requiere apoyo.",
    foot: "Sin necesidad de informe previo",
    tone: "border-sky-bright/70 bg-surface-sunk shadow-[0_6px_0_#bae6fd]",
    iconTone: "bg-primary text-white shadow-[0_3px_0_#082f49]",
  },
  {
    icon: PackageCheck,
    title: "Materiales Incluidos",
    body: "Todos los útiles, cuadernos y materiales pedagógicos son entregados directamente en la sala de clases. Sin listas costosas.",
    foot: "Alivio al presupuesto familiar",
    tone: "border-border bg-surface shadow-[0_6px_0_#cbe6f9]",
    iconTone: "bg-surface-sunk text-primary ring-2 ring-border",
  },
  {
    icon: Users,
    title: "Grupos Reducidos",
    body: "Atención cercana de Educadora Diferencial y sesiones continuas con Fonoaudióloga para avanzar con seguridad y cariño.",
    foot: "Mayor avance y cuidado",
    tone: "border-action-line/80 bg-surface shadow-[0_6px_0_#fde047]",
    iconTone: "bg-surface-warm text-ink ring-2 ring-action-line",
  },
];

const admissionSteps = [
  {
    step: "1",
    title: "Contáctanos por WhatsApp o Teléfono",
    body: "Nos indicas la fecha de nacimiento de tu hijo(a), tu jornada de preferencia (mañana o tarde) y la sede que te queda más cómoda.",
  },
  {
    step: "2",
    title: "Agendamos la Evaluación Fonoaudiológica Gratuita",
    body: "Vienes a la escuela junto a tu hijo(a). Una fonoaudióloga especializada realizará una sesión lúdica y cercana sin costo.",
  },
  {
    step: "3",
    title: "Entrega de Resultados y Orientación",
    body: "Te explicamos con total claridad el diagnóstico y cómo la escuela ayudará a su desarrollo comunicativo, social y pedagógico.",
  },
  {
    step: "4",
    title: "Matrícula Oficial y Bienvenida",
    body: "Se formaliza la ficha de ingreso ($0 costo) con los documentos básicos y tu hijo queda listo para iniciar el año escolar 2027.",
  },
];

export default function MatriculasConchaliPage() {
  const breadcrumbsJsonLd = buildBreadcrumbsJsonLd([
    { name: "Inicio", url: "/" },
    { name: "Matrículas 2027 Conchalí", url: "/matriculas-2027-conchali" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd} />

      <div className="overflow-hidden bg-paper">
        <PageHero
          ctaZone="hero-conchali"
          eyebrow="Reconocido por MINEDUC · RBD 10375-6 y 26106-8"
          eyebrowIcon={ShieldCheck}
          title={
            <>
              Matrículas 2027{" "}
              <span className="marker-yellow text-ink">100% Gratuitas</span> en
              Conchalí
            </>
          }
          lead={
            <>
              Especialistas en niños y niñas de{" "}
              <strong className="text-ink">3 a 5 años 11 meses</strong> con
              dificultades del lenguaje (TEL). Realizamos la{" "}
              <strong className="text-ink">
                evaluación fonoaudiológica sin costo
              </strong>{" "}
              en nuestras escuelas.
            </>
          }
          aside={
            <div className="flex h-full flex-col gap-3.5">
              <figure className="relative flex-1 min-h-60 overflow-hidden rounded-[2rem] border-2 border-sky-bright/70 bg-surface-sunk shadow-[0_6px_0_#bae6fd]">
                <Image
                  src="/dia-del-profesor-vascongados-1.jpg"
                  alt="Educadoras y párvulos en Escuela de Lenguaje Ruth en Conchalí"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-[center_35%]"
                  priority
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-paper/95 px-3 py-1 text-xs font-extrabold text-ink shadow-xs">
                  Ambiente cálido y cercano · Conchalí
                </figcaption>
              </figure>

              <div className="flex items-center gap-3.5 rounded-[1.5rem] border-2 border-action-line bg-surface-warm p-4 shadow-[0_4px_0_#fde047]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-action text-action-ink shadow-[0_2px_0_#ca8a04]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="text-xs">
                  <p className="font-display text-sm font-bold text-ink">
                    2 Sedes en Conchalí
                  </p>
                  <p className="font-semibold text-muted">
                    Vascongados 4314 · Gral. Gambino 4613
                  </p>
                </div>
              </div>
            </div>
          }
        >
          <div className="mb-6 grid grid-cols-1 gap-2 text-xs font-bold text-ink/85 sm:grid-cols-2 sm:text-sm">
            {[
              "Sin cobro de matrícula ni mensualidades",
              "Útiles y materiales escolares incluidos",
              "Fonoaudiólogas y Educadoras Especialistas",
              "Jornadas de Mañana y Tarde",
            ].map((punto) => (
              <div key={punto} className="flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{punto}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <a
              href={mainWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action-glow group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-2xl bg-action px-6 py-3.5 text-center text-base font-extrabold text-action-ink hover:bg-action-hover cursor-pointer"
            >
              <MessageCircle
                className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              />
              <span>Consultar disponibilidad por WhatsApp</span>
            </a>

            <a
              href={siteConfig.contact.phone.href}
              className="btn-soft-tactile inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl border-2 border-border bg-surface-sunk/65 px-5 py-3.5 text-sm font-extrabold text-primary hover:border-sky-bright"
            >
              <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{siteConfig.contact.phone.label}</span>
            </a>
          </div>

          <ResponseNote tone="light" />
        </PageHero>

        {/* Garantías Bento */}
        <section data-reveal className="bg-paper py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-9 max-w-2xl">
              <span className="inline-flex rounded-full border border-border bg-surface-sunk px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
                ¿Por qué elegir Escuela Ruth?
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Lo que toda familia necesita saber antes de postular
              </h2>
            </div>

            <div
              data-reveal-group
              className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4"
            >
              {guarantees.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className={`bento-tile flex flex-col justify-between border-2 p-6 ${item.tone}`}
                  >
                    <div>
                      <div
                        className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${item.iconTone}`}
                      >
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {item.body}
                      </p>
                    </div>
                    <p className="mt-4 border-t border-border/60 pt-3 text-xs font-extrabold text-primary">
                      ✓ {item.foot}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <AgeCalculator />

        {/* Proceso Paso a Paso en contenedor Bento */}
        <section
          data-cta="pasos-conchali"
          data-reveal
          className="bg-paper py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="matricula-band rounded-[2.25rem] border-2 border-action-line p-6 sm:p-9 lg:p-11">
              <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <span className="inline-flex rounded-full bg-primary-dark px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-accent-on-dark">
                    Proceso de Admisión 2027
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
                    Postular es simple y te acompañamos en cada etapa
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink/80 sm:text-base">
                    Te explicamos los 4 pasos claros para revisar cupo, evaluar
                    sin costo y matricular sin trámites innecesarios.
                  </p>

                  <div className="mt-5 rounded-2xl border-2 border-action-line bg-surface p-4">
                    <p className="text-xs font-semibold leading-relaxed text-muted">
                      <strong className="text-ink">Importante:</strong> Los
                      cupos por nivel (Medio Mayor, Pre-Kínder y Kínder) son
                      limitados por normativa del MINEDUC para garantizar grupos
                      pequeños.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={mainWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary-glow inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3 text-sm font-extrabold text-white hover:bg-primary-dark"
                    >
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      <span>Consultar por WhatsApp</span>
                    </a>
                    <Link
                      href="/admision"
                      className="btn-soft-tactile inline-flex min-h-12 items-center justify-center gap-1.5 rounded-2xl border-2 border-border bg-surface px-5 py-3 text-sm font-extrabold text-primary hover:border-primary"
                    >
                      <span>Ver requisitos</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <ol data-reveal-group className="space-y-3.5 lg:col-span-7">
                  {admissionSteps.map((item) => (
                    <li
                      key={item.step}
                      className="bento-tile flex items-start gap-4 border-2 border-action-line/80 bg-surface p-5 shadow-[0_4px_0_#fde047]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary-dark font-display text-lg font-bold text-accent-on-dark shadow-[0_3px_0_#082f49]">
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {item.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <SedesSelector />

        {/* FAQ Bento */}
        <section data-reveal className="bg-paper py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
              <span className="inline-flex rounded-full border border-border bg-surface-sunk px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
                Dudas frecuentes
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Preguntas comunes de los apoderados
              </h2>
            </div>

            <div data-reveal-group className="space-y-4">
              {faqsConchali.map((faq) => (
                <article
                  key={faq.question}
                  className="bento-tile border-2 border-border bg-surface p-6 shadow-[0_4px_0_#bae6fd]"
                >
                  <h3 className="flex items-start gap-3 font-display text-lg font-bold text-ink">
                    <HelpCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="mt-2 pl-8 text-sm leading-relaxed text-muted">
                    {faq.answer}
                  </p>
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
