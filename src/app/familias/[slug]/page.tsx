import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookHeart,
  CheckCircle2,
  Info,
  MessageCircle,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import {
  familyResources,
  getFamilyResource,
} from "@/content/family-resources";
import {
  buildBreadcrumbsJsonLd,
  createWhatsAppUrl,
  siteConfig,
} from "@/lib/site";

type ResourcePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return familyResources.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({
  params,
}: ResourcePageProps): Promise<Metadata> {
  const resource = getFamilyResource((await params).slug);
  if (!resource) return {};
  return {
    title: resource.title,
    description: resource.description,
    alternates: { canonical: `/familias/${resource.slug}` },
    openGraph: {
      title: `${resource.title} | Escuelitas Ruth`,
      description: resource.description,
      url: `/familias/${resource.slug}`,
    },
  };
}

export default async function FamilyResourcePage({
  params,
}: ResourcePageProps) {
  const resource = getFamilyResource((await params).slug);
  if (!resource) notFound();
  const whatsappUrl = createWhatsAppUrl({
    source: "family-resource",
    topic: resource.title,
  });
  const breadcrumbsJsonLd = buildBreadcrumbsJsonLd([
    { name: "Inicio", url: "/" },
    { name: "Familias", url: "/familias" },
    { name: resource.title, url: `/familias/${resource.slug}` },
  ]);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: resource.title,
    description: resource.description,
    mainEntityOfPage: `${siteConfig.url}/familias/${resource.slug}`,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <>
      <JsonLd data={breadcrumbsJsonLd} />
      <JsonLd data={articleJsonLd} />
      <article className="relative isolate overflow-hidden bg-paper pb-16 pt-24 sm:pb-20 sm:pt-28">
        <div
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-surface-sunk blur-2xl" />
          <div className="absolute -right-20 top-6 h-80 w-80 rounded-full bg-surface-warm blur-2xl" />
        </div>

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Cabecera Bento del artículo */}
          <header className="rounded-[2rem] border-2 border-border bg-surface p-6 shadow-[0_10px_28px_-16px_rgba(12,74,110,0.16)] sm:p-9">
            <Link
              href="/familias"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-paper px-4 py-1.5 text-xs font-extrabold text-primary transition-colors hover:border-primary hover:bg-surface-sunk"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Volver a recursos</span>
            </Link>

            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-surface-sunk px-3.5 py-1 text-xs font-extrabold text-primary">
              <BookHeart className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {resource.category} · {resource.readingTime}
              </span>
            </p>

            <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              {resource.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {resource.intro}
            </p>
          </header>

          {/* Cuerpo Bento */}
          <div className="mt-6 space-y-6 rounded-[2rem] border-2 border-border bg-surface p-6 sm:p-9">
            {resource.sections.map((section) => (
              <section
                key={section.title}
                className="border-b border-border/60 pb-6 last:border-b-0 last:pb-0"
              >
                <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3.5">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base leading-relaxed text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.tips && (
                  <ul className="mt-5 space-y-2.5 rounded-2xl border-2 border-action-line/80 bg-surface-warm/70 p-5">
                    {section.tips.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-2.5 text-sm font-bold text-ink/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="flex items-start gap-3 rounded-2xl border-2 border-border bg-surface-sunk/70 p-5">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-muted">
                Contenido educativo general. No reemplaza una evaluación ni
                constituye un diagnóstico.
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-action-glow inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-action px-6 py-3.5 text-center text-base font-extrabold text-action-ink hover:bg-action-hover"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Solicitar orientación por WhatsApp</span>
            </a>
          </div>
        </div>
      </article>
    </>
  );
}
