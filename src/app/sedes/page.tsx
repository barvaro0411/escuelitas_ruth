import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarClock,
  Camera,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import CTASection from "@/components/sections/CTASection";
import CampusGalleryGrid from "@/components/sections/CampusGalleryGrid";
import JsonLd from "@/components/seo/JsonLd";
import { campuses, schoolLevels } from "@/content/school-data";
import { buildBreadcrumbsJsonLd, createWhatsAppUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sedes en Conchalí — Vascongados y Gral. Gambino",
  description:
    "Conoce direcciones, RBD, niveles, jornadas y mapas de las dos sedes de Escuela de Lenguaje Ruth en Conchalí.",
  alternates: { canonical: "/sedes" },
  openGraph: {
    title: "Sedes | Escuela de Lenguaje Ruth",
    description:
      "Información de las sedes Vascongados y Gral. Gambino en Conchalí.",
    url: "/sedes",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Las sedes de Escuela de Lenguaje Ruth en Conchalí",
      },
    ],
  },
};

export default function SedesPage() {
  const breadcrumbsJsonLd = buildBreadcrumbsJsonLd([
    { name: "Inicio", url: "/" },
    { name: "Sedes", url: "/sedes" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd} />
      <div className="overflow-hidden bg-paper">
        <PageHero
          eyebrow="Dos sedes en Conchalí"
          eyebrowIcon={MapPin}
          title={
            <>
              Conoce{" "}
              <span className="marker-yellow text-ink">nuestras sedes</span>
            </>
          }
          lead="Compara ubicación, espacios, niveles y jornadas de Vascongados y General Gambino. Ambas son 100% gratuitas y cuentan con evaluación sin costo."
          aside={
            <div className="grid h-full grid-cols-2 gap-3.5">
              {campuses.map((campus, index) => (
                <a
                  key={campus.id}
                  href={`#${campus.id}`}
                  className={`group relative min-h-48 overflow-hidden rounded-[1.75rem] border-2 bg-surface-sunk ${
                    index === 0
                      ? "border-sky-bright/70 shadow-[0_6px_0_#bae6fd]"
                      : "border-action-line shadow-[0_6px_0_#fde047]"
                  }`}
                >
                  <Image
                    src={campus.gallery[0].src}
                    alt={`Fachada de ${campus.name}`}
                    fill
                    sizes="(min-width: 1024px) 21vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-paper/95 px-3 py-1 text-xs font-extrabold text-ink shadow-xs">
                    {campus.shortName}
                  </span>
                </a>
              ))}
            </div>
          }
        >
          <div className="flex flex-wrap gap-2.5">
            {campuses.map((campus) => (
              <a
                key={campus.id}
                href={`#${campus.id}`}
                className="btn-soft-tactile inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-border bg-surface-sunk/65 px-4 py-2 text-xs font-extrabold text-primary hover:border-sky-bright sm:text-sm"
              >
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>Ir a {campus.name}</span>
              </a>
            ))}
          </div>
        </PageHero>

        <section data-cta="pagina-sedes" className="bg-paper py-10 sm:py-14">
          <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
            {campuses.map((campus, index) => {
              const levels = schoolLevels.filter((level) =>
                campus.levelIds.includes(level.id),
              );
              const whatsappUrl = createWhatsAppUrl({
                source: "campus",
                campusId: campus.id,
              });
              const hasPublishedMedia =
                campus.gallery.length > 0 ||
                campus.media.videoUrl ||
                campus.media.virtualTourUrl ||
                campus.media.panoramas.length > 0;
              const isWarm = index === 1;

              return (
                <article
                  id={campus.id}
                  key={campus.id}
                  data-reveal
                  className={`scroll-mt-28 rounded-[2.25rem] border-2 bg-surface p-5 sm:p-8 ${
                    isWarm
                      ? "border-action-line shadow-[0_8px_0_#fde047]"
                      : "border-border shadow-[0_8px_0_#bae6fd]"
                  }`}
                >
                  <div className="grid gap-7 lg:grid-cols-12">
                    {/* Tarjeta Bento de identidad de la sede */}
                    <div
                      className={`flex flex-col justify-between rounded-[1.75rem] border-2 p-6 sm:p-7 lg:col-span-5 ${
                        isWarm
                          ? "border-action-line/80 bg-surface-warm"
                          : "border-border bg-surface-sunk/75"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                              isWarm
                                ? "bg-action text-action-ink shadow-[0_3px_0_#ca8a04]"
                                : "bg-primary text-white shadow-[0_3px_0_#082f49]"
                            }`}
                          >
                            <Building2 className="h-6 w-6" aria-hidden="true" />
                          </div>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-extrabold text-primary ring-1 ring-border">
                            <ShieldCheck
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            RBD {campus.rbd}
                          </span>
                        </div>

                        <h2 className="mt-5 font-display text-3xl font-bold text-ink">
                          {campus.name}
                        </h2>

                        <p className="mt-2.5 flex items-start gap-2 text-sm font-bold text-ink">
                          <MapPin
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>
                            {campus.address}
                            <span className="mt-0.5 block text-xs font-semibold text-muted">
                              {campus.reference}
                            </span>
                          </span>
                        </p>

                        <p className="mt-4 text-sm leading-relaxed text-muted">
                          {campus.description}
                        </p>

                        <ul className="mt-5 space-y-2 rounded-2xl bg-surface/85 p-4">
                          {campus.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2 text-xs font-bold text-ink/85 sm:text-sm"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                                aria-hidden="true"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-action-glow inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-action px-4 py-3 text-sm font-extrabold text-action-ink hover:bg-action-hover"
                        >
                          <MessageCircle
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                          <span>Consultar cupos</span>
                        </a>
                        <a
                          href={campus.mapHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-soft-tactile inline-flex min-h-12 items-center justify-center gap-1.5 rounded-2xl border-2 border-border bg-surface px-4 py-3 text-sm font-extrabold text-primary hover:border-primary"
                        >
                          <span>Mapa</span>
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    {/* Información educativa + galería de la sede */}
                    <div className="space-y-5 lg:col-span-7">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border-2 border-border bg-paper p-5">
                          <p className="text-xs font-extrabold uppercase tracking-[0.1em] text-primary">
                            Niveles impartidos
                          </p>
                          <ul className="mt-3 space-y-2">
                            {levels.map((level) => (
                              <li
                                key={level.id}
                                className="flex items-start gap-2 text-sm font-bold text-ink"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                                  aria-hidden="true"
                                />
                                {level.name}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-2xl border-2 border-border bg-paper p-5">
                          <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.1em] text-primary">
                            <CalendarClock
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                            Jornadas
                          </p>
                          <p className="mt-3 font-display text-lg font-bold text-ink">
                            {campus.journeys.join(" y ")}
                          </p>
                          <p className="mt-1 text-xs font-bold text-muted">
                            Mañana 08:15–12:15 · Tarde 13:30–17:15
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-muted">
                            Consulta disponibilidad para la jornada que necesita
                            tu familia.
                          </p>
                        </div>
                      </div>

                      <div className="rounded-2xl border-2 border-border bg-paper p-5">
                        <div className="mb-4 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <Camera
                              className="h-5 w-5 text-primary"
                              aria-hidden="true"
                            />
                            <h3 className="font-display text-lg font-bold text-ink">
                              Fotografías de la sede (clic para ampliar)
                            </h3>
                          </div>
                          <span className="rounded-full bg-surface-sunk px-3 py-1 text-xs font-extrabold text-primary">
                            {campus.gallery.length} fotos
                          </span>
                        </div>

                        {hasPublishedMedia ? (
                          <div className="space-y-4">
                            {campus.gallery.length > 0 && (
                              <CampusGalleryGrid
                                images={campus.gallery}
                                campusName={campus.name}
                              />
                            )}
                            {campus.media.panoramas.length > 0 && (
                              <div className="grid grid-cols-2 gap-3">
                                {campus.media.panoramas.map((image) => (
                                  <figure
                                    key={image.src}
                                    className="overflow-hidden rounded-2xl border-2 border-border bg-surface"
                                  >
                                    <div className="relative aspect-[2/1]">
                                      <Image
                                        src={image.src}
                                        alt={image.alt}
                                        fill
                                        sizes="(min-width: 1024px) 25vw, 50vw"
                                        className="object-cover"
                                      />
                                    </div>
                                    <figcaption className="p-2 text-xs font-semibold text-muted">
                                      {image.title}
                                    </figcaption>
                                  </figure>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <p className="text-sm leading-relaxed text-muted">
                            Se publicarán fotografías adicionales cuando exista
                            material autorizado.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}

            <div className="pt-2 text-center">
              <Link
                href="/contacto"
                className="btn-primary-glow group inline-flex min-h-12 items-center gap-2 rounded-2xl bg-primary px-7 py-3.5 text-sm font-extrabold text-white hover:bg-primary-dark"
              >
                <span>Coordinar una visita a la sede</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </section>

        <CTASection />
      </div>
    </>
  );
}
