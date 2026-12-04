import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookHeart, Info } from "lucide-react";
import CTASection from "@/components/sections/CTASection";
import JsonLd from "@/components/seo/JsonLd";
import { familyResources } from "@/content/family-resources";
import { buildBreadcrumbsJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Recursos para Familias — Lenguaje y Comunicación",
  description:
    "Orientaciones generales y juegos cotidianos para acompañar el lenguaje y la comunicación infantil en casa.",
  alternates: { canonical: "/familias" },
  openGraph: {
    title: "Recursos para Familias | Escuela de Lenguaje Ruth",
    description: "Lecturas breves para acompañar el lenguaje en casa.",
    url: "/familias",
    images: [
      {
        url: "/family-support.jpg",
        width: 1024,
        height: 1024,
        alt: "Familia compartiendo una lectura",
      },
    ],
  },
};

const cardTones = [
  "border-sky-bright/70 bg-surface-sunk shadow-[0_6px_0_#bae6fd]",
  "border-action-line bg-surface-warm shadow-[0_6px_0_#fde047]",
  "border-border bg-surface shadow-[0_6px_0_#cbe6f9]",
];

export default function FamiliasPage() {
  const breadcrumbsJsonLd = buildBreadcrumbsJsonLd([
    { name: "Inicio", url: "/" },
    { name: "Recursos para familias", url: "/familias" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd} />
      <div className="overflow-hidden bg-paper">
        <PageHero
          eyebrow="Acompañamiento cotidiano"
          eyebrowIcon={BookHeart}
          title={
            <>
              Recursos para{" "}
              <span className="marker-yellow text-ink">familias</span>
            </>
          }
          lead="Ideas claras, juegos cotidianos y lecturas breves para acompañar la comunicación y el lenguaje de tu hijo en casa con tranquilidad."
          aside={
            <figure className="relative h-full min-h-56 overflow-hidden rounded-[2rem] border-2 border-action-line bg-surface-warm shadow-[0_6px_0_#fde047]">
              <Image
                src="/family-support.jpg"
                alt="Familia compartiendo lectura y juegos del lenguaje en casa"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
                priority
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-paper/95 px-3 py-1 text-xs font-extrabold text-ink shadow-xs">
                Guías breves para casa
              </figcaption>
            </figure>
          }
        />

        <section className="bg-paper py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {familyResources.map((resource, index) => (
                <article
                  key={resource.slug}
                  className={`bento-tile flex flex-col justify-between border-2 p-6 sm:p-7 ${cardTones[index % cardTones.length]}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface text-primary ring-2 ring-border">
                        <BookHeart className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-extrabold text-primary">
                        {resource.readingTime}
                      </span>
                    </div>

                    <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.1em] text-primary">
                      {resource.category}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold leading-snug text-ink">
                      {resource.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {resource.description}
                    </p>
                  </div>

                  <Link
                    href={`/familias/${resource.slug}`}
                    className="group mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-primary hover:text-primary-dark"
                  >
                    <span>Leer recurso</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-8 flex items-start gap-3.5 rounded-[1.75rem] border-2 border-border bg-surface-sunk/70 p-6">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-muted">
                Estos contenidos son orientaciones generales y no reemplazan una
                evaluación profesional. Si tienes dudas sobre el desarrollo de
                tu hijo o hija, solicita una evaluación fonoaudiológica sin
                costo.
              </p>
            </div>
          </div>
        </section>

        <CTASection />
      </div>
    </>
  );
}
