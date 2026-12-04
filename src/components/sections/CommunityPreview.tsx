import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookHeart, Camera, Users } from "lucide-react";
import { familyResources } from "@/content/family-resources";

export default function CommunityPreview() {
  return (
    <section
      className="bg-paper py-12 sm:py-16"
      aria-labelledby="community-preview-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl" data-reveal>
          <span className="inline-flex rounded-full border border-border bg-surface-sunk px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
            Comunidad escolar
          </span>
          <h2
            id="community-preview-title"
            className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl"
          >
            Conoce nuestra comunidad
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            Celebraciones en patio techado, nuestro equipo pedagógico y guías
            sencillas para acompañar el lenguaje desde casa.
          </p>
        </div>

        <div
          className="mt-8 grid gap-5 lg:grid-cols-12"
          data-reveal-group
        >
          {/* Tarjeta fotográfica Vida Escolar */}
          <article className="bento-tile group flex flex-col overflow-hidden border-2 border-border bg-surface p-3.5 lg:col-span-5">
            <div className="relative h-56 overflow-hidden rounded-[1.35rem] border-2 border-action-line shadow-[0_5px_0_#fde047]">
              <Image
                src="/celebracion-patio-techado.jpg"
                alt="Patio techado de Escuelitas Ruth decorado con globos y mesa para celebración escolar"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-paper/95 px-3 py-1 text-xs font-extrabold text-ink shadow-xs">
                <Camera className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Galería y talleres
              </span>
            </div>
            <div className="flex flex-1 flex-col px-2.5 pb-2 pt-5">
              <h3 className="font-display text-2xl font-bold text-ink">
                Vida escolar
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                Descubre nuestras rutinas diarias, talleres de estimulación,
                celebraciones y espacios de ambas sedes.
              </p>
              <Link
                href="/vida-escolar"
                className="group/link mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-primary hover:text-primary-dark"
              >
                <span>Conocer la vida escolar</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </article>

          {/* Tarjeta Nuestro Equipo (foto real) */}
          <article className="bento-tile group flex flex-col overflow-hidden border-2 border-border bg-surface-sunk/65 p-3.5 lg:col-span-3">
            <div className="relative h-56 overflow-hidden rounded-[1.35rem] border-2 border-sky-bright/70 shadow-[0_5px_0_#bae6fd]">
              <Image
                src="/equipo-escuela-ruth.jpg"
                alt="Equipo de educadoras y profesionales de la Escuela de Lenguaje Ruth"
                fill
                sizes="(min-width: 1024px) 25vw, 100vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-paper/95 px-3 py-1 text-xs font-extrabold text-ink shadow-xs">
                <Users className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Equipo Ruth
              </span>
            </div>
            <div className="flex flex-1 flex-col px-2.5 pb-2 pt-5">
              <h3 className="font-display text-xl font-bold text-ink">
                Nuestro equipo
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                Educadoras diferenciales y fonoaudiólogas dedicadas al trato
                afectuoso y cercano.
              </p>
              <Link
                href="/nosotros"
                className="group/link mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-primary hover:text-primary-dark"
              >
                <span>Conocer al equipo</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </article>

          {/* Tarjeta Recursos para Familias */}
          <article className="bento-tile flex flex-col justify-between border-2 border-action-line bg-surface-warm p-6 lg:col-span-4">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-action text-action-ink shadow-[0_3px_0_#ca8a04]">
                <BookHeart className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                Recursos para familias
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Ideas prácticas y cercanas para estimular el lenguaje en casa.
              </p>
              <ul className="mt-4 space-y-2.5">
                {familyResources.slice(0, 2).map((resource) => (
                  <li key={resource.slug}>
                    <Link
                      href={`/familias/${resource.slug}`}
                      className="group/item flex min-h-14 items-center justify-between gap-3 rounded-2xl border-2 border-action-line/70 bg-surface px-4 py-3 text-sm font-bold text-ink transition-colors hover:border-primary hover:text-primary"
                    >
                      <div className="min-w-0">
                        <span className="block truncate">{resource.title}</span>
                        <span className="mt-0.5 block text-[11px] font-semibold text-muted">
                          {resource.category} · {resource.readingTime}
                        </span>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 group-hover/item:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/familias"
              className="group/link mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-primary hover:text-primary-dark"
            >
              <span>Ver todos los recursos</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
