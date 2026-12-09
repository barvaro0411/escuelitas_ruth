import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  Camera,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { createWhatsAppUrl } from "@/lib/site";
import FiestasPatriasMode from "@/components/seasonal/FiestasPatriasMode";
import ChristmasMode from "@/components/seasonal/ChristmasMode";
import { campuses } from "@/content/school-data";

export default function SedesSelector() {
  return (
    <section
      id="sedes"
      data-cta="sedes"
      className="scroll-mt-24 border-y border-border/70 bg-surface-sunk/55 py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          data-reveal
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary shadow-2xs">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Dos sedes en Conchalí
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Elige la sede más cercana a tu hogar
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-muted">
              Ambas sedes cuentan con educación gratuita, patios techados y
              equipo fonoaudiológico en jornadas de mañana y tarde.
            </p>
          </div>
          <Link
            href="/sedes"
            className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-extrabold text-primary hover:text-primary-dark"
          >
            <span>Ver galería de sedes</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div
          className="grid gap-6 md:grid-cols-2"
          data-reveal-group
        >
          {campuses.map((campus, index) => {
            const coverImage = campus.gallery[0];
            const whatsappUrl = createWhatsAppUrl({
              source: "campus",
              campusId: campus.id,
            });
            const frameClass =
              index === 0
                ? "border-sky-bright/70 shadow-[0_6px_0_#bae6fd]"
                : "border-action-line shadow-[0_6px_0_#fde047]";

            return (
              <article
                key={campus.rbd}
                className="bento-tile group flex flex-col justify-between overflow-hidden border-2 border-border bg-surface p-3.5 sm:p-4"
              >
                <div>
                  {/* Foto real nítida sin velo oscuro */}
                  {coverImage && (
                    <div
                      className={`relative h-56 w-full overflow-hidden rounded-[1.35rem] border-2 bg-surface-sunk sm:h-60 ${frameClass}`}
                    >
                      <Image
                        src={coverImage.src}
                        alt={`Fachada de ${campus.name}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-paper/95 px-3 py-1 text-xs font-extrabold text-ink shadow-sm backdrop-blur-xs">
                          <ShieldCheck
                            className="h-3.5 w-3.5 text-primary"
                            aria-hidden="true"
                          />
                          RBD {campus.rbd}
                        </span>
                        <Link
                          href={`/sedes#${campus.id}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-primary-dark/90 px-3 py-1 text-xs font-extrabold text-white shadow-sm backdrop-blur-xs transition-colors hover:bg-primary"
                        >
                          <Camera
                            className="h-3.5 w-3.5 text-accent-on-dark"
                            aria-hidden="true"
                          />
                          <span>{campus.gallery.length} fotos</span>
                        </Link>
                      </div>
                    </div>
                  )}

                  {/* Contenido */}
                  <div className="px-2 pb-2 pt-5 sm:px-3">
                    <FiestasPatriasMode>
                      <p className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#b4232e]/20 bg-red-50 px-3 py-1 text-xs font-extrabold text-[#9f1d29]">
                        <span aria-hidden="true">★</span>
                        ¡Celebramos Chile!
                      </p>
                    </FiestasPatriasMode>
                    <ChristmasMode>
                      <p className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#14532d]/20 bg-emerald-50 px-3 py-1 text-xs font-extrabold text-[#14532d]">
                        <span aria-hidden="true">✦</span>
                        ¡Felices Fiestas! · Diciembre en Conchalí
                      </p>
                    </ChristmasMode>

                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
                          {campus.id === "vascongados"
                            ? "Sede Principal · Conchalí"
                            : "Sede Conchalí"}
                        </p>
                        <h3 className="mt-0.5 font-display text-2xl font-bold text-ink">
                          {campus.name}
                        </h3>
                      </div>
                      <a
                        href={campus.mapHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Cómo llegar a ${campus.name} en Google Maps`}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border-2 border-border bg-paper px-3 py-1.5 text-xs font-extrabold text-primary transition-colors hover:border-primary hover:bg-surface-sunk"
                      >
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Mapa</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>

                    <p className="mt-2 text-sm font-bold text-ink/90">
                      {campus.address}
                      <span className="block text-xs font-semibold text-muted">
                        {campus.reference}
                      </span>
                    </p>

                    <div className="mt-4 space-y-2 rounded-2xl bg-surface-sunk/75 p-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-ink">
                        <CalendarClock
                          className="h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>
                          Jornadas: Mañana (08:15–12:15) y Tarde (13:30–17:15)
                        </span>
                      </div>
                      {campus.highlights.slice(0, 2).map((highlight) => (
                        <div
                          key={highlight}
                          className="flex items-center gap-2 text-xs font-semibold text-muted"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Acciones */}
                <div className="space-y-2.5 px-2 pb-2 pt-3 sm:px-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir WhatsApp para consultar cupos en ${campus.name}`}
                    className="btn-action-glow flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-action px-4 py-3 text-center text-sm font-extrabold text-action-ink hover:bg-action-hover cursor-pointer"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Consultar cupos en {campus.shortName}</span>
                  </a>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <Link
                      href={`/contacto?sede=${campus.id}`}
                      className="flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border-2 border-border bg-paper px-3 py-2 text-center text-xs font-extrabold text-primary transition-colors hover:border-primary hover:bg-surface-sunk"
                    >
                      <span>Dejar mis datos</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <Link
                      href={`/sedes#${campus.id}`}
                      aria-label={`Conocer información completa de ${campus.name}`}
                      className="group/link inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border-2 border-border bg-surface px-3 py-2 text-center text-xs font-bold text-ink transition-colors hover:border-primary hover:text-primary"
                    >
                      <span>Ver fotos y detalles</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Banner Bento comunas vecinas */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-[2rem] border-2 border-border bg-surface p-6 text-center shadow-2xs sm:flex-row sm:p-7 sm:text-left">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-primary">
              Familias de Santiago Norte
            </p>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              ¿Vives en{" "}
              <strong className="text-ink">
                Huechuraba, Renca, Recoleta, Independencia o Quilicura
              </strong>
              ? También te orientamos sobre vacantes y cómo llegar.
            </p>
          </div>
          <Link
            href="/matriculas-2027-santiago-norte"
            className="btn-soft-tactile group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border-2 border-border bg-surface px-5 py-2.5 text-sm font-extrabold text-primary hover:border-primary"
          >
            <span>Ver rutas Santiago Norte</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
