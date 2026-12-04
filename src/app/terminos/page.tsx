import { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos de Uso",
  description:
    "Condiciones generales de uso del sitio web oficial de Escuela de Lenguaje Ruth.",
  alternates: { canonical: "/terminos" },
  openGraph: {
    title: "Términos de Uso | Escuela de Lenguaje Ruth",
    description:
      "Condiciones generales de uso del sitio web oficial de Escuela de Lenguaje Ruth.",
    url: "/terminos",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Términos de Uso | Escuela de Lenguaje Ruth",
    description:
      "Condiciones generales de uso del sitio web oficial de Escuela de Lenguaje Ruth.",
    images: ["/og-image.jpg"],
  },
};

export default function TerminosPage() {
  return (
    <div className="overflow-hidden bg-paper">
      <PageHero
        eyebrow="Información legal"
        eyebrowIcon={FileText}
        title="Términos de Uso"
        lead="Condiciones generales de acceso y uso del sitio web informativo de Escuela de Lenguaje Ruth."
      />

      <div className="bg-paper pb-18 pt-4">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-5 rounded-[2rem] border-2 border-border bg-surface p-6 text-base leading-relaxed text-muted shadow-[0_6px_0_#bae6fd] sm:p-9">
            <p className="inline-flex rounded-full bg-surface-sunk px-3.5 py-1 text-xs font-extrabold text-primary">
              Última actualización: 24 de agosto de 2026
            </p>
            <p>
              Este sitio entrega información institucional, de admisión y
              contacto de {siteConfig.name}. Los contenidos pueden actualizarse
              para reflejar cambios en cupos, horarios, requisitos o procesos
              internos.
            </p>
            <p>
              La información publicada no reemplaza la orientación directa del
              equipo de la escuela. Para confirmar cupos, fechas de evaluación o
              documentos requeridos, comunícate por los canales oficiales.
            </p>
            <p>
              Los enlaces externos, como Google Maps, WhatsApp o Instagram,
              funcionan bajo las políticas de sus respectivas plataformas.
            </p>

            <div className="pt-3">
              <Link
                href="/matriculas-2027-conchali"
                className="btn-primary-glow inline-flex min-h-12 items-center gap-2 rounded-2xl bg-primary px-6 py-3 text-sm font-extrabold text-white hover:bg-primary-dark"
              >
                <span>Ver matrículas 2027</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
