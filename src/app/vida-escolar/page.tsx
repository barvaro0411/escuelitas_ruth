import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import Link from "next/link";
import {
  Camera,
  Heart,
  Images,
  Instagram,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import CTASection from "@/components/sections/CTASection";
import ImportantDates from "@/components/sections/ImportantDates";
import PhotoGallery from "@/components/sections/PhotoGallery";
import WeeklyUpdates from "@/components/sections/WeeklyUpdates";
import DailyRoutine from "@/components/sections/DailyRoutine";
import SpecialWorkshops from "@/components/sections/SpecialWorkshops";
import AnnualTraditions from "@/components/sections/AnnualTraditions";
import JsonLd from "@/components/seo/JsonLd";
import { galleryImages } from "@/content/gallery";
import { schoolLifeEvents } from "@/content/school-life";
import { buildBreadcrumbsJsonLd, siteConfig } from "@/lib/site";

function formatSchoolDate(date: string) {
  return new Intl.DateTimeFormat("es-CL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Santiago",
  }).format(new Date(`${date}T12:00:00`));
}

export const metadata: Metadata = {
  title: "Vida Escolar — Alegría, Talleres y Rutina",
  description:
    "Conoce cómo es un día en Escuela de Lenguaje Ruth, sus talleres lúdicos (mini chefs, cuentacuentos), hitos anuales y dependencias preparadas en Conchalí.",
  alternates: { canonical: "/vida-escolar" },
  openGraph: {
    title: "Vida Escolar | Escuela de Lenguaje Ruth",
    description:
      "Rutinas, talleres, actividades y comunidad escolar de Escuelitas Ruth.",
    url: "/vida-escolar",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Equipo educativo de Escuela de Lenguaje Ruth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vida Escolar | Escuela de Lenguaje Ruth",
    description: "Rutinas, actividades y comunidad escolar en Conchalí.",
    images: ["/og-image.jpg"],
  },
};

export default function VidaEscolarPage() {
  const breadcrumbsJsonLd = buildBreadcrumbsJsonLd([
    { name: "Inicio", url: "/" },
    { name: "Vida Escolar", url: "/vida-escolar" },
  ]);
  const publishedEvents = schoolLifeEvents.filter((event) => event.published);

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd} />
      <div className="overflow-hidden bg-paper">
        <PageHero
          eyebrow="Nuestra comunidad"
          eyebrowIcon={Sparkles}
          title={
            <>
              <span className="marker-yellow text-ink">Vida Escolar</span> en
              Escuelitas Ruth
            </>
          }
          lead="Rutinas afectuosas, talleres prácticos, estimulación fonoaudiológica continua y patios techados diseñados para que los niños aprendan a hablar jugando."
          aside={
            <div className="grid h-full grid-cols-2 gap-3.5">
              <figure className="relative col-span-2 min-h-48 overflow-hidden rounded-[2rem] border-2 border-action-line bg-surface-warm shadow-[0_6px_0_#fde047]">
                <Image
                  src="/celebracion-patio-techado.jpg"
                  alt="Patio techado de Escuelitas Ruth preparado para celebración escolar"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                  priority
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-paper/95 px-3 py-1 text-xs font-extrabold text-ink shadow-xs">
                  Celebraciones en patio techado
                </figcaption>
              </figure>
              <figure className="relative min-h-32 overflow-hidden rounded-[1.5rem] border-2 border-sky-bright/70 bg-surface-sunk shadow-[0_4px_0_#bae6fd]">
                <Image
                  src="/dia-del-profesor-vascongados-1.jpg"
                  alt="Educadoras y párvulos celebrando el Día del Profesor en sede Vascongados"
                  fill
                  sizes="(min-width: 1024px) 21vw, 50vw"
                  className="object-cover object-[center_35%]"
                />
              </figure>
              <figure className="relative min-h-32 overflow-hidden rounded-[1.5rem] border-2 border-border bg-surface-sunk shadow-[0_4px_0_#bae6fd]">
                <Image
                  src="/vista-cordillera-escuela.jpg"
                  alt="Vista a la cordillera desde la escuela"
                  fill
                  sizes="(min-width: 1024px) 21vw, 50vw"
                  className="object-cover"
                />
              </figure>
            </div>
          }
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-action-line bg-surface-warm px-3.5 py-1.5 text-xs font-extrabold text-ink">
              100% Gratuito MINEDUC
            </span>
            <span className="inline-flex items-center rounded-full border border-border bg-surface-sunk px-3.5 py-1.5 text-xs font-extrabold text-primary">
              Fonoaudiología sin costo
            </span>
            <span className="inline-flex items-center rounded-full border border-border bg-paper px-3.5 py-1.5 text-xs font-extrabold text-ink">
              Aprender jugando
            </span>
            <span className="inline-flex items-center rounded-full border border-border bg-paper px-3.5 py-1.5 text-xs font-extrabold text-ink">
              Patios techados protegidos
            </span>
          </div>
        </PageHero>

        <SpecialWorkshops />
        <DailyRoutine />
        <WeeklyUpdates hideWhenEmpty />
        <ImportantDates hideWhenEmpty />

        {publishedEvents.length > 0 && (
          <section
            className="bg-paper py-12 sm:py-16"
            aria-labelledby="activities-title"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full border border-border bg-surface-sunk px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
                  Aprender y compartir
                </span>
                <h2
                  id="activities-title"
                  className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl"
                >
                  Actividades confirmadas
                </h2>
              </div>

              <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {publishedEvents.map((event) => (
                  <article
                    key={event.id}
                    className="bento-tile group flex flex-col overflow-hidden border-2 border-border bg-surface p-3.5"
                  >
                    {event.images && event.images.length > 0 && (
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] bg-surface-sunk">
                        <Image
                          src={event.images[0].src}
                          alt={event.images[0].alt}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        {event.images.length > 1 && (
                          <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-full bg-paper/95 px-2.5 py-1 text-[11px] font-extrabold text-ink shadow-xs">
                            <Images
                              className="h-3.5 w-3.5 text-primary"
                              aria-hidden="true"
                            />
                            <span>{event.images.length} fotos</span>
                          </div>
                        )}
                      </div>
                    )}
                    <div className="flex flex-1 flex-col px-2.5 pb-2 pt-4">
                      <span className="inline-flex w-fit items-center rounded-full bg-surface-warm px-3 py-0.5 text-[11px] font-extrabold text-ink ring-1 ring-action-line">
                        {event.category}
                      </span>
                      <h3 className="mt-2.5 font-display text-xl font-bold text-ink">
                        {event.title}
                      </h3>
                      <time
                        dateTime={event.date}
                        className="mt-1 block text-xs font-bold text-primary"
                      >
                        {formatSchoolDate(event.date)}
                      </time>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                        {event.summary}
                      </p>
                      <a
                        href="#gallery-title"
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-primary hover:text-primary-dark"
                      >
                        <Images className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Ver fotos en la galería</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <AnnualTraditions />

        {/* Galería dentro de un contenedor Bento luminoso */}
        <section
          className="bg-paper py-12 sm:py-16"
          aria-labelledby="gallery-title"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[2.25rem] border-2 border-border bg-surface-sunk/60 p-5 sm:p-8 lg:p-10">
              <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-3xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
                    <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                    Galería institucional
                  </span>
                  <h2
                    id="gallery-title"
                    className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl"
                  >
                    Vida escolar, celebraciones y espacios
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                    Recorre nuestras celebraciones, momentos de convivencia y
                    las dependencias preparadas en ambas sedes de Conchalí.
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-extrabold text-primary">
                  <Images className="h-4 w-4" aria-hidden="true" />
                  {galleryImages.length} fotografías
                </span>
              </div>

              <div className="mb-8 flex flex-col gap-4 rounded-[1.75rem] border-2 border-border bg-surface p-5 sm:flex-row sm:items-center sm:p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-surface-sunk text-primary ring-2 ring-border">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-ink">
                    Cuidado y protección de la identidad digital de nuestros
                    párvulos
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                    Priorizamos el resguardo de nuestros niños y niñas: las
                    imágenes publicadas cuentan con autorización o muestran
                    nuestras instalaciones, patios techados y celebraciones de
                    la comunidad.
                  </p>
                </div>
              </div>

              <PhotoGallery images={galleryImages} />

              {/* Tarjeta comunitaria Instagram en formato Bento */}
              <div className="mt-10 rounded-[2rem] border-2 border-action-line bg-surface-warm p-6 shadow-[0_6px_0_#fde047] sm:p-8">
                <div className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
                  <div className="max-w-2xl">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1 text-xs font-extrabold text-pink-700 ring-1 ring-pink-200">
                      <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                      Comunidad activa en Instagram
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">
                      Sigue el día a día en @escuelitasruthoficial_
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                      Publicamos videos de celebraciones, bailes típicos,
                      talleres y comunicados para apoderados.
                    </p>
                  </div>

                  <div className="flex w-full shrink-0 flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
                    <a
                      href={siteConfig.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-instagram inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-pink-300 bg-surface px-6 py-3 text-sm font-extrabold text-pink-700 cursor-pointer"
                    >
                      <Instagram className="h-5 w-5" aria-hidden="true" />
                      <span>Seguir en Instagram</span>
                    </a>
                    <Link
                      href="/contacto"
                      className="btn-primary-glow inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3 text-sm font-extrabold text-white hover:bg-primary-dark"
                    >
                      <Heart className="h-4 w-4" aria-hidden="true" />
                      <span>Agendar visita</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </div>
    </>
  );
}
