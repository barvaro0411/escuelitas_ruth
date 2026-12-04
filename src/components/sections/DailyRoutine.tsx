"use client";

import { useState } from "react";
import {
  Apple,
  Heart,
  MessageCircle,
  Moon,
  Palette,
  Smile,
  Sparkles,
  Star,
  Sun,
} from "lucide-react";

type RoutineStep = {
  morningTime: string;
  afternoonTime: string;
  title: string;
  tag: string;
  description: string;
  icon: typeof Sun;
  iconTone: string;
};

const routineSteps: RoutineStep[] = [
  {
    morningTime: "08:15 – 08:45",
    afternoonTime: "13:30 – 14:00",
    title: "Bienvenida y Círculo de Saludo",
    tag: "Acogida",
    description:
      "Recibimiento afectuoso en sala. Cantamos la canción del saludo, revisamos el panel del tiempo y conversamos cómo nos sentimos hoy.",
    icon: Heart,
    iconTone: "bg-surface-warm text-ink ring-2 ring-action-line",
  },
  {
    morningTime: "08:45 – 09:45",
    afternoonTime: "14:00 – 15:00",
    title: "Estimulación Fonoaudiológica y Habla",
    tag: "Lenguaje",
    description:
      "Sesiones en grupos pequeños con fonoaudiólogas: juegos frente al espejo, rimas, cuentos y articulación de sonidos.",
    icon: MessageCircle,
    iconTone: "bg-primary text-white shadow-[0_3px_0_#082f49]",
  },
  {
    morningTime: "09:45 – 10:30",
    afternoonTime: "15:00 – 15:45",
    title: "Taller de Pequeños Artistas",
    tag: "Creatividad",
    description:
      "Plastilinas, pintura, papel volantín y encajes que fortalecen la motricidad fina, la imaginación y el vocabulario.",
    icon: Palette,
    iconTone: "bg-action text-action-ink shadow-[0_3px_0_#ca8a04]",
  },
  {
    morningTime: "10:30 – 11:00",
    afternoonTime: "15:45 – 16:15",
    title: "Colación Compartida y Autonomía",
    tag: "Hábitos",
    description:
      "Lavado de manos, abrir sus colaciones con autonomía y compartir la mesa practicando conversación con sus pares.",
    icon: Apple,
    iconTone: "bg-surface-sunk text-primary ring-2 ring-border",
  },
  {
    morningTime: "11:00 – 11:45",
    afternoonTime: "16:15 – 17:00",
    title: "Recreo Feliz en Patio Techado",
    tag: "Juego libre",
    description:
      "Casa de juegos, rayuela y movimiento en patios techados protegidos del sol y la lluvia, siempre con supervisión cercana.",
    icon: Smile,
    iconTone: "bg-surface-warm text-ink ring-2 ring-action-line",
  },
  {
    morningTime: "11:45 – 12:15",
    afternoonTime: "17:00 – 17:15",
    title: "Cierre y Despedida en Familia",
    tag: "Hasta mañana",
    description:
      "Canción de despedida, entrega de sus trabajitos y encuentro cariñoso con apoderados contando cómo estuvo su día.",
    icon: Star,
    iconTone: "bg-primary-dark text-accent-on-dark shadow-[0_3px_0_#082f49]",
  },
];

export default function DailyRoutine() {
  const [activeShift, setActiveShift] = useState<"manana" | "tarde">("manana");

  return (
    <section
      aria-labelledby="daily-routine-title"
      className="bg-paper py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.25rem] border-2 border-border bg-surface-sunk/65 p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
                <Sparkles
                  className="h-3.5 w-3.5 text-action-hover"
                  aria-hidden="true"
                />
                <span>Rutina diaria</span>
              </div>
              <h2
                id="daily-routine-title"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                Así es un día en Escuelitas Ruth
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                Cada bloque combina juego, cuidado y estimulación del lenguaje.
                Cambia de jornada para ver el horario exacto.
              </p>
            </div>

            <div className="inline-flex rounded-full border-2 border-border bg-surface p-1.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setActiveShift("manana")}
                aria-pressed={activeShift === "manana"}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-extrabold transition-all sm:text-sm cursor-pointer ${
                  activeShift === "manana"
                    ? "bg-action text-action-ink shadow-[0_2px_0_#ca8a04]"
                    : "text-muted hover:text-ink"
                }`}
              >
                <Sun className="h-4 w-4" aria-hidden="true" />
                <span>Mañana</span>
                <span className="hidden sm:inline opacity-80">08:15–12:15</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveShift("tarde")}
                aria-pressed={activeShift === "tarde"}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-extrabold transition-all sm:text-sm cursor-pointer ${
                  activeShift === "tarde"
                    ? "bg-primary text-white shadow-[0_2px_0_#082f49]"
                    : "text-muted hover:text-ink"
                }`}
              >
                <Moon className="h-4 w-4" aria-hidden="true" />
                <span>Tarde</span>
                <span className="hidden sm:inline opacity-85">13:30–17:15</span>
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {routineSteps.map((step, index) => {
              const timeLabel =
                activeShift === "manana"
                  ? step.morningTime
                  : step.afternoonTime;
              const Icon = step.icon;

              return (
                <article
                  key={step.title}
                  className="bento-tile flex flex-col justify-between border-2 border-border bg-surface p-6"
                >
                  <div>
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${step.iconTone}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="text-right">
                        <span className="block font-display text-sm font-bold text-ink">
                          {timeLabel}
                        </span>
                        <span className="mt-1 inline-flex rounded-full bg-surface-sunk px-2.5 py-0.5 text-[11px] font-extrabold text-primary">
                          {step.tag}
                        </span>
                      </div>
                    </div>

                    <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-muted">
                      Momento {index + 1} de 6
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold leading-snug text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
