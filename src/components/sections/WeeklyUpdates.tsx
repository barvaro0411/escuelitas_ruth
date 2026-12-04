import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  HeartHandshake,
  Music2,
  Palette,
} from "lucide-react";
import { weeklyUpdates, type WeeklyUpdate } from "@/content/school-life";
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

export default function WeeklyUpdates({
  hideWhenEmpty = false,
}: {
  hideWhenEmpty?: boolean;
}) {
  const updates = weeklyUpdates
    .filter((update) => update.published)
    .slice(0, 5);

  if (updates.length === 0 && hideWhenEmpty) return null;

  return (
    <section
      className="bg-paper py-12 sm:py-16"
      aria-labelledby="weekly-updates-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl" data-reveal>
            <span className="inline-flex rounded-full border border-border bg-surface-sunk px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
              Información al día
            </span>
            <h2
              id="weekly-updates-title"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Esta semana en Escuelitas Ruth
            </h2>
            <p className="mt-2 leading-relaxed text-muted">
              Novedades breves para que las familias sepan qué está ocurriendo
              en la comunidad escolar.
            </p>
          </div>
          <Link
            href="/vida-escolar"
            className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-extrabold text-primary hover:text-primary-dark"
          >
            <span>Ver Vida Escolar</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {updates.length > 0 ? (
          <div
            className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3"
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
                  className="bento-tile flex flex-col justify-between border-2 border-border bg-surface p-5 sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl ${iconPalettes[update.icon]}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="rounded-full bg-surface-sunk px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.06em] text-primary">
                        {campusLabel}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold leading-snug text-ink">
                      {update.title}
                    </h3>
                    {update.description && (
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {update.description}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-7 rounded-[1.75rem] border-2 border-dashed border-border bg-surface-sunk/60 px-6 py-7 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <p className="font-display text-lg font-bold text-ink">
                Sin novedades publicadas por ahora
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Este espacio se actualizará únicamente con actividades
                confirmadas por la escuela.
              </p>
            </div>
            <Link
              href="/contacto"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-extrabold text-primary hover:text-primary-dark sm:mt-0"
            >
              Consultar información actual
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
