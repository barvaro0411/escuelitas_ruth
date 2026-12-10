import Link from "next/link";
import { ArrowRight, Clock, MessageCircle } from "lucide-react";
import { admissionCutoff, schoolLevels } from "@/content/school-data";
import { createWhatsAppUrl } from "@/lib/site";

const learningFocus = {
  "medio-mayor": {
    stage: "3 años",
    description:
      "Juego guiado, cuentos y canciones para ampliar vocabulario, comprensión y primeras frases.",
  },
  prekinder: {
    stage: "4 años",
    description:
      "Lenguaje, socialización y autonomía junto a educadoras diferenciales y fonoaudiólogas.",
  },
  kinder: {
    stage: "5 años",
    description:
      "Conciencia fonológica, seguridad al expresarse y preparación acompañada a primero básico.",
  },
};

export default function ProgramsSummary() {
  return (
    <section
      data-cta="niveles"
      className="border-b border-border bg-paper py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          data-reveal
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Niveles educativos {admissionCutoff.year}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
              Un nivel para cada etapa
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Edad cumplida al{" "}
              <strong className="font-semibold text-ink">
                {admissionCutoff.label}
              </strong>
              . En ambas sedes, jornadas de mañana y tarde.
            </p>
          </div>
          <Link
            href="/programa-educativo#niveles"
            className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
          >
            <span>Conocer el programa en detalle</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3" data-reveal-group>
          {schoolLevels.map((level) => {
            const focus = learningFocus[level.id];
            return (
              <article
                key={level.id}
                className="card-interactive flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 sm:p-7"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                    {focus.stage}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                    {level.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {focus.description}
                  </p>
                </div>

                <div className="mt-6 space-y-4 border-t border-border pt-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-muted">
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
                    className="btn-soft-tactile inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink hover:border-primary hover:bg-surface-sunk hover:text-primary"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0 text-primary"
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
