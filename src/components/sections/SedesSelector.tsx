import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { createWhatsAppUrl } from "@/lib/site";
import FiestasPatriasMode from "@/components/seasonal/FiestasPatriasMode";
import { campuses } from "@/content/school-data";

export default function SedesSelector() {
  return (
    <section
      id="sedes"
      data-cta="sedes"
      className="scroll-mt-24 border-b border-border bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          data-reveal
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Dos sedes en Conchalí
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Elige la sede más cercana a tu hogar
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-muted">
              Ambas sedes cuentan con educación gratuita, patios techados y
              equipo fonoaudiológico en jornadas de mañana y tarde.
            </p>
          </div>
          <Link
            href="/sedes"
            className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
          >
            <span>Ver galería de sedes</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2" data-reveal-group>
          {campuses.map((campus) => {
            const coverImage = campus.gallery[0];
            const whatsappUrl = createWhatsAppUrl({
              source: "campus",
              campusId: campus.id,
            });

            return (
              <article
                key={campus.rbd}
                className="card-interactive flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-paper"
              >
                <div>
                  {coverImage && (
                    <Link
                      href={`/sedes#${campus.id}`}
                      className="group relative block aspect-[16/10] w-full overflow-hidden bg-surface-sunk"
                    >
                      <Image
                        src={coverImage.src}
                        alt={`Fachada de ${campus.name}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>
                  )}

                  <div className="p-6 sm:p-7">
                    <FiestasPatriasMode>
                      <p className="mb-2 text-xs font-semibold text-[#9f1d29]">
                        ★ Edición Fiestas Patrias
                      </p>
                    </FiestasPatriasMode>

                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-primary">
                          RBD {campus.rbd} ·{" "}
                          {campus.id === "vascongados"
                            ? "Sede Principal"
                            : "Sede Conchalí"}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                          {campus.name}
                        </h3>
                      </div>
                      <a
                        href={campus.mapHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Cómo llegar a ${campus.name} en Google Maps`}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                      >
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Mapa</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>

                    <p className="mt-2 text-sm font-medium text-ink">
                      {campus.address}
                      <span className="mt-0.5 block text-xs font-normal text-muted">
                        {campus.reference}
                      </span>
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-border pt-4 text-xs text-muted sm:text-sm">
                      <li className="flex items-center gap-2 text-ink">
                        <CalendarClock
                          className="h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>
                          Mañana (08:15–12:15) y Tarde (13:30–17:15)
                        </span>
                      </li>
                      {campus.highlights.slice(0, 2).map((highlight) => (
                        <li key={highlight} className="flex items-center gap-2">
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-2.5 border-t border-border/80 bg-surface px-6 py-5 sm:px-7">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir WhatsApp para consultar cupos en ${campus.name}`}
                    className="btn-action-glow flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-action px-4 py-2.5 text-center text-sm font-bold text-action-ink hover:bg-action-hover cursor-pointer"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Consultar cupos en {campus.shortName}</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={`/contacto?sede=${campus.id}`}
                      className="flex min-h-10 items-center justify-center gap-1 rounded-xl border border-border bg-surface px-3 py-2 text-center text-xs font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                    >
                      <span>Dejar mis datos</span>
                    </Link>
                    <Link
                      href={`/sedes#${campus.id}`}
                      aria-label={`Conocer información completa de ${campus.name}`}
                      className="flex min-h-10 items-center justify-center gap-1 rounded-xl border border-border bg-surface px-3 py-2 text-center text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-surface-sunk"
                    >
                      <span>Ver {campus.gallery.length} fotos</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-ink">
              ¿Vives en Huechuraba, Renca, Recoleta, Independencia o Quilicura?
            </p>
            <p className="mt-0.5 text-sm text-muted">
              Recibimos familias de todo Santiago Norte sin restricción de
              domicilio.
            </p>
          </div>
          <Link
            href="/matriculas-2027-santiago-norte"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
          >
            <span>Ver rutas Santiago Norte</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
