"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MessageCircle, TreePine } from "lucide-react";
import { createWhatsAppUrl } from "@/lib/site";

type SeasonalMessage = {
  eyebrow: string;
  title: string;
  description: string;
};

const pageMessages: Record<string, SeasonalMessage> = {
  "/nosotros": {
    eyebrow: "Navidad junto al equipo",
    title: "Cerramos el año agradeciendo la confianza de cada familia",
    description:
      "Mientras preparamos las celebraciones de diciembre, seguimos orientando con cercanía sobre matrículas 2027.",
  },
  "/programa-educativo": {
    eyebrow: "Aprender también es celebrar",
    title: "Villancicos, cuentos y lenguaje que florecen en diciembre",
    description:
      "Cada actividad navideña fortalece el vocabulario, la narración y la confianza al hablar en comunidad.",
  },
  "/vida-escolar": {
    eyebrow: "Diciembre en Escuelitas Ruth",
    title: "Bailes de Navidad, fiesta de cierre y graduación de Kínder",
    description:
      "Conoce el ambiente cálido y familiar que viven nuestros párvulos al cerrar un año lleno de avances.",
  },
  "/trastorno-especifico-lenguaje": {
    eyebrow: "Orientación para tu familia",
    title: "Termina el año con tranquilidad y agenda tu evaluación gratuita",
    description:
      "Si notas dudas en el lenguaje de tu hijo(a), nuestras fonoaudiólogas pueden orientarte sin costo.",
  },
  "/admision": {
    eyebrow: "Matrículas 2027 · Edición Navidad",
    title: "Regala a tu familia un comienzo tranquilo para el año escolar 2027",
    description:
      "Consulta requisitos, sede disponible y coordina tu evaluación fonoaudiológica gratuita antes de fin de año.",
  },
  "/contacto": {
    eyebrow: "Conversemos este diciembre",
    title: "Estamos listos para orientar a tu familia en estas fiestas",
    description:
      "Escríbenos para resolver dudas sobre cupos 2027, edades, sedes y evaluación fonoaudiológica sin costo.",
  },
  "/preguntas-frecuentes": {
    eyebrow: "¿Aún tienes dudas?",
    title: "Te acompañamos a preparar el 2027 con toda claridad",
    description:
      "Nuestro equipo responde tus preguntas de matrícula y evaluación por WhatsApp de manera directa.",
  },
};

function getPageMessage(pathname: string): SeasonalMessage {
  if (pathname.startsWith("/matriculas-2027")) {
    return {
      eyebrow: "Navidad y matrículas 2027",
      title: "Asegura hoy la vacante de tu hijo(a) para el 2027",
      description:
        "Revisa la sede más cercana y consulta directamente por cupos, requisitos y evaluación fonoaudiológica gratuita.",
    };
  }

  return (
    pageMessages[pathname] ?? {
      eyebrow: "Navidad en Escuelitas Ruth",
      title: "Un cierre de año lleno de alegría y nuevas oportunidades",
      description:
        "Si estás buscando apoyo de lenguaje gratuito para tu hijo(a), conversemos sobre cupos 2027.",
    }
  );
}

export default function ChristmasPageCta() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  const message = getPageMessage(pathname);
  const whatsAppUrl = createWhatsAppUrl({ source: "seasonal" });

  return (
    <div className="navidad-only">
      <section
        aria-label="Orientación de matrícula en Navidad"
        className="bg-paper py-8 sm:py-10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 rounded-[2rem] border-2 border-[#bbf7d0] bg-[#f7fcf8] p-6 shadow-[0_6px_0_#fde047] sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#14532d]/20 bg-surface px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-[#14532d]">
                <TreePine className="h-3.5 w-3.5 text-[#15803d]" aria-hidden="true" />
                <span>{message.eyebrow}</span>
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">
                {message.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                {message.description}
              </p>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto sm:flex-row lg:flex-col">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir WhatsApp para consultar cupos y evaluación 2027"
                className="btn-action-glow inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-action px-5 py-3 text-sm font-extrabold text-action-ink hover:bg-action-hover"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Consultar cupos 2027</span>
              </a>
              <Link
                href="/matriculas-2027-conchali"
                className="btn-soft-tactile inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-border bg-surface px-5 py-3 text-sm font-extrabold text-primary hover:border-primary"
              >
                <span>Ver requisitos</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
