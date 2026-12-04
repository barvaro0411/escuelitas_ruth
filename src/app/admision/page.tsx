import { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle,
  ClipboardCheck,
  Info,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { createWhatsAppUrl, buildBreadcrumbsJsonLd } from "@/lib/site";
import StepByStepAdmission from "@/components/sections/StepByStepAdmission";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Admisión y Matrículas 2027",
  description:
    "Consulta cupos 2027, agenda evaluación fonoaudiológica gratuita y revisa requisitos para matricular en Escuela de Lenguaje Ruth, Conchalí.",
  alternates: {
    canonical: "/admision",
  },
  openGraph: {
    title: "Admisión y Matrículas 2027 | Escuela de Lenguaje Ruth",
    description:
      "Educación gratuita y evaluación fonoaudiológica sin costo en Conchalí para niños con TEL de 3 a 5 años 11 meses.",
    url: "/admision",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Admisión Escuela de Lenguaje Ruth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Admisión y Matrículas 2027 | Escuela de Lenguaje Ruth",
    description: "Requisitos y pasos para postular a Escuela de Lenguaje Ruth.",
    images: ["/og-image.jpg"],
  },
};

const documents = [
  "Certificado de Nacimiento para todo trámite.",
  "Informe fonoaudiológico (si cuenta con uno externo).",
  "Certificado de vacunas al día.",
  "Ficha de matrícula (entregada en la escuela).",
];

const admissionWhatsAppUrl = createWhatsAppUrl({ source: "admission" });

export default function AdmisionPage() {
  const breadcrumbsJsonLd = buildBreadcrumbsJsonLd([
    { name: "Inicio", url: "/" },
    { name: "Admisión 2027", url: "/admision" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd} />
      <div className="overflow-hidden bg-paper">
        <PageHero
          ctaZone="hero-admision"
          eyebrow="Matrículas 2027 · Conchalí"
          eyebrowIcon={ClipboardCheck}
          title={
            <>
              Admisión 2027{" "}
              <span className="marker-yellow text-ink">sin costo</span> para tu
              familia
            </>
          }
          lead="Te orientamos paso a paso para consultar cupo, agendar la evaluación fonoaudiológica gratuita y completar la matrícula sin trámites difíciles."
          aside={
            <div className="grid h-full grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              <div className="flex items-center gap-4 rounded-[1.75rem] border-2 border-action-line bg-surface-warm p-5 shadow-[0_5px_0_#fde047]">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-action font-display text-xl font-bold text-action-ink shadow-[0_3px_0_#ca8a04]">
                  $0
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-ink">
                    100% Gratuita MINEDUC
                  </p>
                  <p className="text-xs font-semibold text-muted">
                    Sin matrícula, mensualidad ni cobro de materiales.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-[1.75rem] border-2 border-sky-bright/70 bg-surface-sunk p-5 shadow-[0_5px_0_#bae6fd]">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-[0_3px_0_#082f49]">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-ink">
                    Sin diagnóstico previo
                  </p>
                  <p className="text-xs font-semibold text-muted">
                    Nuestras fonoaudiólogas evalúan en la escuela sin costo.
                  </p>
                </div>
              </div>
            </div>
          }
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={admissionWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action-glow inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-action px-6 py-3.5 text-base font-extrabold text-action-ink hover:bg-action-hover"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Consultar cupos por WhatsApp</span>
            </a>
            <Link
              href="/contacto"
              className="btn-soft-tactile inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl border-2 border-border bg-surface-sunk/65 px-5 py-3.5 text-base font-extrabold text-primary hover:border-sky-bright"
            >
              <span>Formulario de contacto</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </PageHero>

        <StepByStepAdmission
          title="¿Cómo es el proceso de admisión?"
          subtitle="En 3 etapas claras sabrás el nivel que le corresponde a tu hijo(a), agendarás su evaluación fonoaudiológica sin costo y formalizarás su ingreso 2027."
        />

        {/* Requisitos y documentos en formato Bento */}
        <section
          id="requisitos"
          data-reveal
          className="scroll-mt-28 bg-paper py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <div className="rounded-[2rem] border-2 border-border bg-surface p-6 shadow-[0_6px_0_#bae6fd] sm:p-9 lg:col-span-7">
                <span className="inline-flex rounded-full bg-surface-sunk px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
                  Documentación simple
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
                  ¿Qué documentos necesitas?
                </h2>
                <ul data-reveal-group className="mt-6 space-y-3">
                  {documents.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-3.5 rounded-2xl border-2 border-border bg-paper p-4"
                    >
                      <CheckCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span className="text-base font-bold text-ink">
                        {doc}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-start gap-3.5 rounded-2xl border-2 border-action-line bg-surface-warm p-5">
                  <Info
                    className="mt-0.5 h-6 w-6 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div className="text-sm leading-relaxed text-ink/85">
                    <p className="font-display text-base font-bold text-ink">
                      ¿No tienes diagnóstico?
                    </p>
                    <p className="mt-1">
                      No te preocupes: sabemos que las evaluaciones externas
                      pueden ser costosas. En Escuelitas Ruth contamos con
                      fonoaudiólogas que realizan el informe totalmente gratis.
                    </p>
                  </div>
                </div>
              </div>

              <div data-reveal-group className="space-y-4 lg:col-span-5">
                <article className="bento-tile border-2 border-border bg-surface-sunk/70 p-6">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-[0_3px_0_#082f49]">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    ¿Quiénes pueden matricularse?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Niños y niñas que presenten Trastorno Específico del
                    Lenguaje (TEL) y tengan entre{" "}
                    <strong className="text-ink">
                      3 años y 5 años 11 meses
                    </strong>{" "}
                    cumplidos al 31 de marzo del año escolar.
                  </p>
                </article>

                <article className="bento-tile border-2 border-action-line bg-surface-warm p-6 shadow-[0_5px_0_#fde047]">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-action font-display text-lg font-bold text-action-ink shadow-[0_3px_0_#ca8a04]">
                    $0
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Costo de Matrícula y Mensualidad
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/85">
                    En Escuelitas Ruth{" "}
                    <strong>no cobramos matrícula ni mensualidad</strong>. Somos
                    una escuela 100% gratuita financiada por el Ministerio de
                    Educación.
                  </p>
                </article>

                <article className="bento-tile border-2 border-border bg-surface p-6">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-sunk text-primary ring-2 ring-border">
                    <CalendarClock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Horarios de las Jornadas
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    <strong className="text-ink">Mañana:</strong> 08:15 a 12:15
                    hrs · <strong className="text-ink">Tarde:</strong> 13:30 a
                    17:15 hrs, de lunes a viernes en ambas sedes.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </div>
    </>
  );
}
