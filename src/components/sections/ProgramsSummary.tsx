import Link from "next/link";
import {
  ArrowRight,
  Baby,
  Clock,
  GraduationCap,
  MessageCircle,
  Users2,
} from "lucide-react";
import { admissionCutoff, schoolLevels } from "@/content/school-data";
import { createWhatsAppUrl } from "@/lib/site";

const learningFocus = {
  "medio-mayor": {
    icon: Baby,
    cardBg: "bg-surface-sunk border-sky-bright/70 shadow-[0_6px_0_#bae6fd]",
    iconBg: "bg-surface text-primary ring-2 ring-border",
    pill: "bg-surface text-primary",
    stage: "Etapa 1 · 3 años",
    description:
      "Juego guiado, cuentos y canciones para ampliar vocabulario, comprensión y primeras frases.",
  },
  prekinder: {
    icon: Users2,
    cardBg: "bg-surface-warm border-action-line shadow-[0_6px_0_#fde047]",
    iconBg: "bg-action text-action-ink shadow-[0_3px_0_#ca8a04]",
    pill: "bg-surface text-ink",
    stage: "Etapa 2 · 4 años",
    description:
      "Lenguaje, socialización y autonomía junto a educadoras diferenciales y fonoaudiólogas.",
  },
  kinder: {
    icon: GraduationCap,
    cardBg: "bg-surface border-border shadow-[0_6px_0_#cbe6f9]",
    iconBg: "bg-primary text-white shadow-[0_3px_0_#082f49]",
    pill: "bg-surface-sunk text-primary",
    stage: "Etapa 3 · 5 años",
    description:
      "Conciencia fonológica, seguridad al expresarse y preparación acompañada a primero básico.",
  },
};

export default function ProgramsSummary() {
  return (
    <section data-cta="niveles" className="bg-paper py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          data-reveal
        >
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full border border-border bg-surface-sunk px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
              Niveles educativos {admissionCutoff.year}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
              Un nivel para cada etapa
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Edad cumplida al{" "}
              <strong className="text-ink">{admissionCutoff.label}</strong>. En
              ambas sedes, con jornadas de mañana y tarde.
            </p>
          </div>
          <Link
            href="/programa-educativo#niveles"
            className="group inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-extrabold text-primary hover:text-primary-dark"
          >
            <span>Conocer el programa en detalle</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3" data-reveal-group>
          {schoolLevels.map((level) => {
            const focus = learningFocus[level.id];
            const Icon = focus.icon;
            return (
              <article
                key={level.id}
                className={`bento-tile flex flex-col justify-between border-2 p-6 ${focus.cardBg}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${focus.iconBg}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold shadow-2xs ${focus.pill}`}
                    >
                      {focus.stage}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-ink">
                    {level.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {focus.description}
                  </p>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-center gap-2 rounded-2xl bg-surface/85 px-3.5 py-2 text-xs font-bold text-ink/85">
                    <Clock
                      className="h-3.5 w-3.5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>
                      Jornada {level.journeys.join(" y ")} · Ambas sedes
                    </span>
                  </div>

                  <a
                    href={createWhatsAppUrl({
                      source: "level",
                      level: level.name,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-action-glow inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl bg-action px-4 py-2.5 text-sm font-extrabold text-action-ink hover:bg-action-hover"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Consultar cupos {level.name}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
