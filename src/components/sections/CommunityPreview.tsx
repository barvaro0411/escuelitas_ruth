import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { familyResources } from "@/content/family-resources";

export default function CommunityPreview() {
  return (
    <section
      className="border-b border-border bg-paper py-16 sm:py-20"
      aria-labelledby="community-preview-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            Comunidad escolar
          </p>
          <h2
            id="community-preview-title"
            className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl"
          >
            Conoce nuestra comunidad
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            Celebraciones en patio techado, nuestro equipo pedagógico y guías
            sencillas para acompañar el lenguaje desde casa.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12" data-reveal-group>
          <article className="flex flex-col lg:col-span-5">
            <Link
              href="/vida-escolar"
              className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface-sunk"
            >
              <Image
                src="/alianza-verde-patio.jpg"
                alt="Niños y educadora celebrando con pompones verdes en el patio de Escuelitas Ruth"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-[center_48%] transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>
            <div className="mt-4 flex flex-1 flex-col">
              <h3 className="font-display text-xl font-bold text-ink">
                Vida escolar
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">
                Descubre nuestras rutinas diarias, talleres de estimulación,
                celebraciones y espacios de ambas sedes.
              </p>
              <Link
                href="/vida-escolar"
                className="group/link mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
              >
                <span>Conocer la vida escolar</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover/link:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </article>

          <article className="flex flex-col lg:col-span-3">
            <Link
              href="/nosotros"
              className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface-sunk lg:aspect-[4/3]"
            >
              <Image
                src="/equipo-escuela-ruth.jpg"
                alt="Equipo de educadoras y profesionales de la Escuela de Lenguaje Ruth"
                fill
                sizes="(min-width: 1024px) 25vw, 100vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>
            <div className="mt-4 flex flex-1 flex-col">
              <h3 className="font-display text-xl font-bold text-ink">
                Nuestro equipo
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">
                Educadoras diferenciales y fonoaudiólogas dedicadas al trato
                afectuoso y cercano.
              </p>
              <Link
                href="/nosotros"
                className="group/link mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
              >
                <span>Conocer al equipo</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover/link:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 lg:col-span-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                Guías para casa
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-ink">
                Recursos para familias
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Ideas prácticas para estimular el lenguaje en casa.
              </p>
              <ul className="mt-4 divide-y divide-border border-t border-border">
                {familyResources.slice(0, 2).map((resource) => (
                  <li key={resource.slug}>
                    <Link
                      href={`/familias/${resource.slug}`}
                      className="group/item flex min-h-13 items-center justify-between gap-3 py-3 text-sm font-semibold text-ink transition-colors hover:text-primary"
                    >
                      <div className="min-w-0">
                        <span className="block truncate">{resource.title}</span>
                        <span className="mt-0.5 block text-xs font-normal text-muted">
                          {resource.category} · {resource.readingTime}
                        </span>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-primary transition-transform group-hover/item:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/familias"
              className="group/link mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
            >
              <span>Ver todos los recursos</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover/link:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
