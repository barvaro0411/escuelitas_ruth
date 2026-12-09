"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  HeartHandshake,
  MapPin,
  Music2,
  Palette,
} from "lucide-react";
import {
  calendarEvents,
  weeklyUpdates,
  type WeeklyUpdate,
} from "@/content/school-life";
import { campuses } from "@/content/school-data";

const icons = {
  book: BookOpen,
  music: Music2,
  palette: Palette,
  community: HeartHandshake,
  calendar: CalendarDays,
} satisfies Record<WeeklyUpdate["icon"], typeof BookOpen>;

const iconPalettes: Record<WeeklyUpdate["icon"], string> = {
  calendar: "bg-surface-sunk text-primary ring-2 ring-border",
  community: "bg-emerald-100 text-emerald-800 ring-2 ring-emerald-200",
  book: "bg-surface-warm text-ink ring-2 ring-action-line",
  music: "bg-sky-100 text-primary-dark ring-2 ring-sky-200",
  palette: "bg-amber-100 text-amber-900 ring-2 ring-amber-200",
};

function getTodayInChile() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Santiago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/**
 * Bloque Bento unificado para la portada: combina las novedades de la semana
 * con las próximas fechas confirmadas en una sola sección compacta.
 */
export default function HomeUpdatesBand() {
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setToday(getTodayInChile()));
    return () => cancelAnimationFrame(id);
  }, []);

  const updates = useMemo(
    () => weeklyUpdates.filter((update) => update.published).slice(0, 3),
    [],
  );

  const events = useMemo(() => {
    const published = calendarEvents
      .filter((event) => event.published)
      .sort((a, b) => a.date.localeCompare(b.date));
    if (!today) return published.slice(-2);
    return published
      .filter((event) => (event.endDate ?? event.date) >= today)
      .slice(0, 2);
  }, [today]);

  if (updates.length === 0 && events.length === 0) return null;

  return (
    <section
      id="agenda"
      className="scroll-mt-24 border-y border-border/70 bg-surface-sunk/45 py-12 sm:py-16"
      aria-labelledby="home-updates-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl" data-reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary shadow-2xs">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              Al día en Escuelitas Ruth
            </span>
            <h2
              id="home-updates-title"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Esta semana y próximas fechas
            </h2>
          </div>

          <Link
            href="/vida-escolar"
            className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-extrabold text-primary hover:text-primary-dark"
          >
            <span>Ver Vida Escolar y agenda</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Novedades compactas */}
          {updates.length > 0 && (
            <div
              className={`space-y-3.5 ${events.length > 0 ? "lg:col-span-7" : "lg:col-span-12"}`}
              data-reveal-group
            >
              {updates.map((update) => {
                const Icon = icons[update.icon];
                const campusLabel =
                  update.campusIds === "all"
                    ? "Ambas sedes"
                    : update.campusIds
                        .map(
                          (id) =>
                            campuses.find((campus) => campus.id === id)
                              ?.shortName,
                        )
                        .filter(Boolean)
                        .join(" · ");

                return (
                  <article
                    key={update.id}
                    className="bento-tile flex items-start gap-4 border-2 border-border bg-surface p-5"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${iconPalettes[update.icon]}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-lg font-bold leading-snug text-ink">
                          {update.title}
                        </h3>
                        <span className="rounded-full bg-surface-sunk px-2.5 py-0.5 text-[11px] font-extrabold text-primary">
                          {campusLabel}
                        </span>
                      </div>
                      {update.description && (
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {update.description}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Próximas fechas en bloque Bento blanco destacado */}
          {events.length > 0 && (
            <div
              className={`flex flex-col justify-between rounded-[2rem] border-2 border-border bg-surface p-5 shadow-[0_6px_0_#bae6fd] sm:p-6 ${updates.length > 0 ? "lg:col-span-5" : "lg:col-span-12"}`}
            >
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
                  Agenda confirmada
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                  Próximas fechas
                </h3>

                <div className="mt-4 space-y-3">
                  {events.map((event) => {
                    const date = new Date(`${event.date}T12:00:00`);
                    const day = new Intl.DateTimeFormat("es-CL", {
                      day: "2-digit",
                      timeZone: "America/Santiago",
                    }).format(date);
                    const month = new Intl.DateTimeFormat("es-CL", {
                      month: "short",
                      timeZone: "America/Santiago",
                    })
                      .format(date)
                      .replace(".", "")
                      .toUpperCase();
                    const campusLabel =
                      event.campusIds === "all"
                        ? "Ambas sedes"
                        : event.campusIds
                            .map(
                              (id) =>
                                campuses.find((campus) => campus.id === id)
                                  ?.shortName,
                            )
                            .filter(Boolean)
                            .join(" · ");

                    return (
                      <article
                        key={event.id}
                        className="flex items-center gap-3.5 rounded-2xl border-2 border-border bg-surface p-3.5"
                      >
                        <time
                          dateTime={event.date}
                          className="flex h-15 w-15 shrink-0 flex-col overflow-hidden rounded-2xl border-2 border-sky-bright/70 bg-paper text-center shadow-[0_3px_0_#bae6fd]"
                        >
                          <span className="bg-primary-dark py-0.5 text-[10px] font-extrabold tracking-[0.12em] text-accent-on-dark">
                            {month}
                          </span>
                          <span className="flex flex-1 items-center justify-center font-display text-xl font-bold leading-none text-ink">
                            {day}
                          </span>
                        </time>
                        <div className="min-w-0">
                          <h4 className="font-display text-base font-bold leading-snug text-ink">
                            {event.title}
                          </h4>
                          <p className="mt-1 flex items-center gap-1 text-xs font-extrabold text-primary">
                            <MapPin
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span className="truncate">
                              {event.location || campusLabel}
                            </span>
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              <Link
                href="/vida-escolar#agenda"
                className="btn-soft-tactile group mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border-2 border-border bg-surface px-4 py-2.5 text-sm font-extrabold text-primary hover:border-primary"
              >
                <span>Ver calendario completo</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
