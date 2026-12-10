import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import { createWhatsAppUrl, siteConfig } from "@/lib/site";

const admissionWhatsAppUrl = createWhatsAppUrl({ source: "admission" });

export interface StepByStepAdmissionProps {
  title?: string;
  subtitle?: string;
  className?: string;
  variant?: "band" | "inline";
  compact?: boolean;
}

export default function StepByStepAdmission({
  title = "Matrícula 2027 en 3 simples pasos",
  subtitle = "Te acompañamos desde la primera consulta hasta el primer día de clases, sin trámites difíciles ni cobros sorpresa.",
  className = "",
  variant = "band",
  compact = false,
}: StepByStepAdmissionProps) {
  const isBand = variant === "band";

  const steps = [
    {
      number: "01",
      title: "Escríbenos por WhatsApp",
      description:
        "Indícanos la fecha de nacimiento de tu hijo(a) y la sede que te queda más cerca en Conchalí (Vascongados o Gambino).",
      details: [
        "Orientación sin compromiso en horario de atención",
        "Revisamos contigo la disponibilidad por nivel y jornada",
        "Te explicamos los requisitos según su edad",
      ],
      actionText: "Consultar por WhatsApp",
      actionHref: admissionWhatsAppUrl,
      isExternal: true,
    },
    {
      number: "02",
      title: "Evaluación Fonoaudiológica Gratuita",
      description:
        "Vienes con tu hijo(a) a una sesión lúdica y cercana con nuestras fonoaudiólogas especialistas en lenguaje.",
      details: [
        "Sin costo: no necesitas pagar consultas externas",
        "Evaluación afectuosa mediante juegos didácticos",
        "Entrega de diagnóstico e informe oficial sin costo",
      ],
      actionText: "Conoce a nuestro equipo",
      actionHref: "/nosotros",
      isExternal: false,
    },
    {
      number: "03",
      title: "Matrícula $0 y Bienvenida",
      description:
        "Con la evaluación lista, formalizamos el ingreso con documentos sencillos como el Certificado de Nacimiento.",
      details: [
        "Sin matrícula ni mensualidades (subvención MINEDUC)",
        "Útiles escolares y materiales incluidos todo el año",
        "Acompañamiento pedagógico y fonoaudiológico continuo",
      ],
      actionText: "Ver requisitos completos",
      actionHref: "/admision",
      isExternal: false,
    },
  ];

  if (compact) {
    return (
      <section
        id="matricula"
        data-cta="pasos-admision"
        className={`scroll-mt-24 border-b border-border bg-surface-warm/65 py-16 sm:py-20 ${className}`}
        aria-labelledby="step-by-step-admission-title"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Proceso de admisión
            </p>
            <h2
              id="step-by-step-admission-title"
              className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl"
            >
              {title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              Primero consultamos cupos y requisitos contigo. El ingreso se
              confirma tras la evaluación gratuita y la revisión de documentos.
            </p>
          </div>

          <ol className="mt-10 grid gap-6 md:grid-cols-3" data-reveal-group>
            {steps.map((step) => (
              <li
                key={step.number}
                className="flex flex-col justify-between rounded-2xl border border-action-line/80 bg-surface p-6"
              >
                <div>
                  <span className="font-display text-sm font-bold text-primary">
                    Paso {step.number}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>

                {step.isExternal ? (
                  <a
                    href={step.actionHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
                  >
                    <span>{step.actionText}</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform group-hover/link:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <Link
                    href={step.actionHref}
                    className="group/link mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
                  >
                    <span>{step.actionText}</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform group-hover/link:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-action-line/70 pt-6 sm:flex-row sm:items-center">
            <p className="text-sm text-ink">
              <strong className="font-semibold">Gratuidad 100% MINEDUC:</strong>{" "}
              sin cobro de matrícula, mensualidades ni lista de útiles.
            </p>
            <Link
              href="/admision"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
            >
              <span>Ver detalles de admisión</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      data-cta="pasos-admision"
      id={isBand ? "matricula" : undefined}
      aria-labelledby="step-by-step-admission-title"
      className={
        isBand
          ? `scroll-mt-24 border-b border-border bg-surface-warm/65 py-16 sm:py-20 ${className}`
          : `relative ${className}`
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Proceso de admisión
          </p>
          <h2
            id="step-by-step-admission-title"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-muted">
            {subtitle}
          </p>
        </div>

        <ol className="mt-10 grid gap-6 md:grid-cols-3" data-reveal-group>
          {steps.map((step) => (
            <li
              key={step.number}
              className="flex flex-col justify-between rounded-2xl border border-action-line/80 bg-surface p-6 sm:p-7"
            >
              <div>
                <span className="font-display text-sm font-bold text-primary">
                  Paso {step.number}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-border pt-4">
                  {step.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2 text-xs text-ink/85 sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                {step.isExternal ? (
                  <a
                    href={step.actionHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-action-glow inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-action px-4 py-2.5 text-sm font-bold text-action-ink hover:bg-action-hover"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{step.actionText}</span>
                  </a>
                ) : (
                  <Link
                    href={step.actionHref}
                    className="btn-soft-tactile inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-primary hover:border-primary hover:bg-surface-sunk"
                  >
                    <span>{step.actionText}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div
          className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary-dark p-6 text-white sm:p-8 lg:flex-row lg:items-center"
          data-reveal
        >
          <div className="max-w-2xl">
            <h3 className="font-display text-lg font-bold text-white sm:text-xl">
              Garantía 100% Gratuita subvencionada por el Estado de Chile
              (MINEDUC)
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/80">
              Escuela de Lenguaje Ruth cuenta con reconocimiento oficial (RBD
              10375-6 y RBD 26106-8). No cobramos matrícula, mensualidades ni
              cuotas obligatorias, y todos los materiales son provistos por la
              escuela.
            </p>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={admissionWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action-glow inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-action px-5 py-2.5 text-sm font-bold text-action-ink hover:bg-action-hover"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Consultar cupos ahora</span>
            </a>
            <a
              href={siteConfig.contact.phone.href}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Llamar al colegio</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
