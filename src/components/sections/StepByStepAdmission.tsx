import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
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
  subtitle = "Te acompañamos desde la primera consulta hasta el primer día de clases. Sin trámites difíciles ni cobros sorpresa.",
  className = "",
  variant = "band",
  compact = false,
}: StepByStepAdmissionProps) {
  const isBand = variant === "band";

  const steps = [
    {
      number: "1",
      badge: "Primer contacto",
      title: "Escríbenos por WhatsApp",
      description:
        "Indícanos la fecha de nacimiento de tu hijo(a) y la sede que te queda más cerca en Conchalí (Vascongados o Gambino).",
      details: [
        "Orientación sin compromiso en horario de atención",
        "Revisamos contigo la disponibilidad por nivel y jornada",
        "Te explicamos los requisitos según su edad",
      ],
      icon: MessageCircle,
      actionText: "Consultar por WhatsApp",
      actionHref: admissionWhatsAppUrl,
      isExternal: true,
    },
    {
      number: "2",
      badge: "Gratuita en el colegio",
      title: "Evaluación Fonoaudiológica",
      description:
        "Vienes con tu pequeño a una sesión lúdica, afectuosa y cercana con nuestras fonoaudiólogas especialistas en lenguaje.",
      details: [
        "Ahorro total: no necesitas pagar consultas externas",
        "Evaluación cálida a través de juegos didácticos",
        "Entrega de diagnóstico e informe oficial sin costo",
      ],
      icon: ClipboardCheck,
      actionText: "Conoce a nuestro equipo",
      actionHref: "/nosotros",
      isExternal: false,
    },
    {
      number: "3",
      badge: "Matrícula $0",
      title: "Formalización y Bienvenida",
      description:
        "Con la evaluación lista, formalizamos el ingreso con documentos sencillos (Certificado de Nacimiento para todo trámite).",
      details: [
        "$0 costo: sin matrícula ni mensualidades (MINEDUC)",
        "Útiles escolares y materiales incluidos todo el año",
        "¡Tu hijo inicia su camino hacia un lenguaje feliz!",
      ],
      icon: GraduationCap,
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
        className={`relative isolate scroll-mt-24 bg-paper py-12 sm:py-16 ${className}`}
        aria-labelledby="step-by-step-admission-title"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="matricula-band relative overflow-hidden rounded-[2.25rem] border-2 border-action-line p-6 sm:p-9 lg:p-11">
            <div
              className="dot-pattern-amber pointer-events-none absolute inset-0 opacity-45"
              aria-hidden="true"
            />

            <div className="relative">
              <div className="max-w-2xl" data-reveal>
                <div className="inline-flex items-center gap-2 rounded-full bg-primary-dark px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-accent-on-dark">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Proceso de admisión</span>
                </div>
                <h2
                  id="step-by-step-admission-title"
                  className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl"
                >
                  {title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/80 sm:text-base">
                  Primero consultamos cupos y requisitos contigo. El ingreso se
                  confirma tras la evaluación y la revisión de documentos.
                </p>
              </div>

              <ol
                className="mt-8 grid gap-5 md:grid-cols-3"
                data-reveal-group
              >
                {steps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <li
                      key={step.number}
                      className="bento-tile flex flex-col justify-between border-2 border-action-line/90 bg-surface p-6 shadow-[0_6px_0_#fde047]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <span
                              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-dark font-display text-xl font-bold text-accent-on-dark shadow-[0_3px_0_#082f49]"
                              aria-hidden="true"
                            >
                              {step.number}
                            </span>
                            <span className="rounded-full bg-surface-sunk px-3 py-1 text-xs font-extrabold text-primary">
                              {step.badge}
                            </span>
                          </div>
                          <Icon
                            className="h-5 w-5 shrink-0 text-primary/70"
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="mt-4 font-display text-xl font-bold text-ink">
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
                          className="group/link mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-primary hover:text-primary-dark"
                        >
                          <span>{step.actionText}</span>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/link:translate-x-1"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <Link
                          href={step.actionHref}
                          className="group/link mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-primary hover:text-primary-dark"
                        >
                          <span>{step.actionText}</span>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/link:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ol>

              <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-3xl bg-primary-dark px-5 py-4 text-white sm:flex-row sm:items-center sm:px-6">
                <div className="flex items-center gap-3">
                  <ShieldCheck
                    className="h-5 w-5 shrink-0 text-accent-on-dark"
                    aria-hidden="true"
                  />
                  <p className="text-xs font-semibold text-white/90 sm:text-sm">
                    <strong className="text-white">
                      Gratuidad 100% MINEDUC:
                    </strong>{" "}
                    sin cobro de matrícula, mensualidades ni materiales
                    escolares.
                  </p>
                </div>
                <Link
                  href="/admision"
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-extrabold text-accent-on-dark hover:underline sm:text-sm"
                >
                  <span>Ver detalles de admisión</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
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
          ? `matricula-band relative isolate scroll-mt-24 overflow-hidden border-y-2 border-action-line py-18 sm:py-24 ${className}`
          : `relative overflow-hidden ${className}`
      }
    >
      {isBand && (
        <div
          className="dot-pattern-amber pointer-events-none absolute inset-0 -z-10 opacity-45"
          aria-hidden="true"
        />
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-dark px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-accent-on-dark">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Proceso de Admisión Escuelitas Ruth</span>
          </div>
          <h2
            id="step-by-step-admission-title"
            className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl"
          >
            {title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink/80 sm:text-lg">
            {subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3" data-reveal-group>
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article
                key={step.number}
                className="bento-tile flex flex-col justify-between border-2 border-action-line bg-surface p-6 shadow-[0_6px_0_#fde047] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-primary-dark font-display text-2xl font-bold text-accent-on-dark shadow-[0_3px_0_#082f49]">
                      {step.number}
                    </div>
                    <span className="rounded-full bg-surface-sunk px-3 py-1 text-xs font-extrabold text-primary">
                      {step.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-action-line/60 pt-5">
                    {step.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-xs font-semibold text-ink/85 sm:text-sm"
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

                <div className="mt-7 pt-2">
                  {step.isExternal ? (
                    <a
                      href={step.actionHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-action-glow group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-action px-4 py-3 text-sm font-extrabold text-action-ink hover:bg-action-hover"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{step.actionText}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <Link
                      href={step.actionHref}
                      className="btn-soft-tactile group inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-border bg-paper px-4 py-3 text-sm font-extrabold text-primary hover:border-primary"
                    >
                      <span>{step.actionText}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div
          className="mt-10 rounded-[2rem] bg-primary-dark p-6 sm:p-8"
          data-reveal
        >
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-action text-action-ink shadow-[0_3px_0_#ca8a04]">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                  Garantía 100% Gratuita subvencionada por el Estado de Chile
                  (MINEDUC)
                </h3>
                <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-white/85 sm:text-sm">
                  Escuela de Lenguaje Ruth cuenta con reconocimiento oficial
                  (RBD 10375-6 y RBD 26106-8). Las familias nunca pagan
                  matrícula, mensualidades ni cuotas obligatorias, y todos los
                  materiales educativos son provistos por el colegio.
                </p>
              </div>
            </div>

            <div className="flex w-full shrink-0 flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:w-auto">
              <a
                href={admissionWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-action-glow inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-action px-6 py-3 text-sm font-extrabold text-action-ink hover:bg-action-hover"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Consultar cupos ahora</span>
              </a>
              <a
                href={siteConfig.contact.phone.href}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-white/35 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Llamar al colegio</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
