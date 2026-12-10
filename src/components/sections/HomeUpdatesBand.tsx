"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { calendarEvents, weeklyUpdates } from "@/content/school-life";
import { campuses } from "@/content/school-data";

function getTodayInChile() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Santiago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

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
      className="scroll-mt-24 border-b border-border bg-surface py-16 sm:py-20"
      aria-labelledby="home-updates-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Al día en la escuela
            </p>
            <h2
              id="home-updates-title"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Esta semana y próximas fechas
            </h2>
          </div>

          <Link
            href="/vida-escolar"
            className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-primary hover:text-primary-dark"
          >
            <span>Ver Vida Escolar y agenda</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Novedades en lista limpia con divisores finos */}
          {updates.length > 0 && (
            <div
              className={`divide-y divide-border border-y border-border ${events.length > 0 ? "lg:col-span-7" : "lg:col-span-12"}`}
              data-reveal-group
            >
              {updates.map((update) => {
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
                  <article key={update.id} className="py-5 first:pt-4 last:pb-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-ink">
                        {update.title}
                      </h3>
                      <span className="text-xs font-medium text-primary">
                        {campusLabel}
                      </span>
                    </div>
                    {update.description && (
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {update.description}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {/* Próximas fechas confirmadas */}
          {events.length > 0 && (
            <div
              className={`flex flex-col justify-between rounded-2xl border border-border bg-paper p-6 ${updates.length > 0 ? "lg:col-span-5" : "lg:col-span-12"}`}
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Agenda confirmada
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-ink">
                  Próximas fechas
                </h3>

                <div className="mt-5 divide-y divide-border">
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
                        className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                      >
                        <time
                          dateTime={event.date}
                          className="flex h-13 w-13 shrink-0 flex-col items-center justify-center rounded-xl border border-border bg-surface text-center"
                        >
                          <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                            {month}
                          </span>
                          <span className="font-display text-lg font-bold leading-none text-ink">
                            {day}
                          </span>
                        </time>
                        <div className="min-w-0">
                          <h4 className="font-display text-base font-bold leading-snug text-ink">
                            {event.title}
                          </h4>
                          <p className="mt-1 flex items-center gap-1 text-xs font-medium text-muted">
                            <MapPin
                              className="h-3.5 w-3.5 shrink-0 text-primary"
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
                className="group mt-6 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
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
