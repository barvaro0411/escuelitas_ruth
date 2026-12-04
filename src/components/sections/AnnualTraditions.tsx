"use client";

import { useState } from "react";
import {
  Baby,
  Calendar,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  Users2,
} from "lucide-react";
import { annualPlanUnits } from "@/content/school-life";

type LevelFilter = "all" | "medioMayor" | "prekinder" | "kinder";

export default function AnnualTraditions() {
  const [selectedLevel, setSelectedLevel] = useState<LevelFilter>("all");

  return (
    <section
      aria-labelledby="annual-plan-title"
      className="bg-paper py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-sunk px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              Planificación anual
            </span>
            <h2
              id="annual-plan-title"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              10 Unidades de Aprendizaje
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              De marzo a diciembre organizamos cada mes con objetivos
              específicos de lenguaje según la edad de tu hijo.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar plan anual por nivel"
            className="flex flex-wrap gap-1.5 rounded-full border-2 border-border bg-surface p-1.5 shadow-2xs"
          >
            {[
              { id: "all" as const, label: "Todos", icon: null },
              { id: "medioMayor" as const, label: "Medio Mayor", icon: Baby },
              { id: "prekinder" as const, label: "Pre-Kínder", icon: Users2 },
              {
                id: "kinder" as const,
                label: "Kínder",
                icon: GraduationCap,
              },
            ].map((tab) => {
              const active = selectedLevel === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedLevel(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold transition-all cursor-pointer ${
                    active
                      ? "bg-primary text-white shadow-[0_2px_0_#082f49]"
                      : "text-muted hover:bg-surface-sunk hover:text-ink"
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {annualPlanUnits.map((unit, index) => {
            const isWarm = index % 2 === 1;
            return (
              <article
                key={unit.id}
                className={`bento-tile flex flex-col justify-between border-2 bg-surface p-6 ${
                  isWarm
                    ? "border-action-line shadow-[0_5px_0_#fde047]"
                    : "border-border shadow-[0_5px_0_#bae6fd]"
                }`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-xl font-display text-sm font-bold ${
                          isWarm
                            ? "bg-action text-action-ink"
                            : "bg-primary-dark text-accent-on-dark"
                        }`}
                      >
                        {index + 1}
                      </span>
                      <span className="font-display text-2xl font-bold text-ink">
                        {unit.month}
                      </span>
                    </div>
                    <span className="rounded-full bg-surface-sunk px-3 py-1 text-[11px] font-extrabold text-primary">
                      {unit.badge}
                    </span>
                  </div>

                  <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-muted">
                    Unidad temática
                  </p>
                  <h3 className="mt-0.5 font-display text-xl font-bold leading-snug text-ink">
                    “{unit.unitTitle}”
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {unit.generalObjective}
                  </p>

                  <div className="mt-4 space-y-2.5 border-t border-border/70 pt-4">
                    {(selectedLevel === "all" ||
                      selectedLevel === "medioMayor") && (
                      <div className="rounded-2xl bg-surface-sunk/70 p-3">
                        <div className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-primary">
                          <Baby className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Medio Mayor (3 años)</span>
                        </div>
                        <ul className="space-y-1 text-xs text-muted">
                          {unit.objectivesByLevel.medioMayor.map((obj) => (
                            <li key={obj} className="flex items-start gap-1.5">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {(selectedLevel === "all" ||
                      selectedLevel === "prekinder") && (
                      <div className="rounded-2xl bg-surface-warm/80 p-3">
                        <div className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-ink">
                          <Users2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Pre-Kínder (4 años)</span>
                        </div>
                        <ul className="space-y-1 text-xs text-muted">
                          {unit.objectivesByLevel.prekinder.map((obj) => (
                            <li key={obj} className="flex items-start gap-1.5">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {(selectedLevel === "all" ||
                      selectedLevel === "kinder") && (
                      <div className="rounded-2xl border border-border bg-paper p-3">
                        <div className="mb-1.5 flex items-center gap-1.5 text-xs font-extrabold text-primary-dark">
                          <GraduationCap
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Kínder (5 años)</span>
                        </div>
                        <ul className="space-y-1 text-xs text-muted">
                          {unit.objectivesByLevel.kinder.map((obj) => (
                            <li key={obj} className="flex items-start gap-1.5">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 rounded-2xl bg-paper px-3.5 py-3 text-xs">
                  <p className="mb-1 flex items-center gap-1.5 text-[11px] font-extrabold text-ink">
                    <Calendar
                      className="h-3.5 w-3.5 text-primary"
                      aria-hidden="true"
                    />
                    <span>Hitos del mes</span>
                  </p>
                  <ul className="space-y-0.5 text-[11px] font-semibold text-muted">
                    {unit.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
