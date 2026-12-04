"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { calendarEvents } from "@/content/school-life";
import { campuses } from "@/content/school-data";

function getTodayInChile() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Santiago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export default function ImportantDates({
  hideWhenEmpty = false,
  compact = false,
}: {
  hideWhenEmpty?: boolean;
  compact?: boolean;
}) {
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setToday(getTodayInChile()));
    return () => cancelAnimationFrame(id);
  }, []);

  const events = useMemo(() => {
    const published = calendarEvents
      .filter((event) => event.published)
      .sort((a, b) => a.date.localeCompare(b.date));
    const limit = compact ? 2 : 6;
    if (!today) return published.slice(-limit);
    return published
      .filter((event) => (event.endDate ?? event.date) >= today)
      .slice(0, limit);
  }, [compact, today]);

  if (events.length === 0 && hideWhenEmpty) return null;

  return (
    <section
      id="agenda"
      className="bg-paper py-10 sm:py-14"
      aria-labelledby="important-dates-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.25rem] border-2 border-border bg-surface-sunk/65 p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl" data-reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Agenda escolar</span>
              </div>
              <h2
                id="important-dates-title"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                Próximas fechas importantes
              </h2>
              <p className="mt-2 leading-relaxed text-muted">
                Revisa reuniones, celebraciones y actividades publicadas
                oficialmente.
              </p>
            </div>
            {compact && (
              <Link
                href="/vida-escolar#agenda"
                className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-extrabold text-primary hover:text-primary-dark"
              >
                <span>Ver agenda y actividades</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>

          {events.length > 0 ? (
            <div
              className={`mt-6 grid gap-4 md:grid-cols-2 ${compact ? "" : "lg:grid-cols-3"}`}
              data-reveal-group
            >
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
                    className="bento-tile flex gap-4 border-2 border-border bg-surface p-5"
                  >
                    <time
                      dateTime={event.date}
                      className="flex h-16 w-16 shrink-0 flex-col overflow-hidden rounded-2xl border-2 border-sky-bright/70 bg-paper text-center shadow-[0_3px_0_#bae6fd]"
                    >
                      <span className="bg-primary-dark py-1 text-[10px] font-extrabold tracking-[0.14em] text-accent-on-dark">
                        {month}
                      </span>
                      <span className="flex flex-1 items-center justify-center font-display text-2xl font-bold leading-none text-ink">
                        {day}
                      </span>
                    </time>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold leading-snug text-ink sm:text-lg">
                        {event.title}
                      </h3>
                      {!compact && event.description && (
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {event.description}
                        </p>
                      )}
                      <p className="mt-2.5 flex items-center gap-1.5 text-xs font-extrabold text-primary">
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{event.location || campusLabel}</span>
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-7 rounded-[1.75rem] border-2 border-dashed border-action-line bg-surface/85 p-6">
              <p className="font-display text-lg font-bold text-ink">
                No hay fechas confirmadas publicadas
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                La agenda aparecerá aquí cuando la escuela confirme nuevas
                actividades.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
