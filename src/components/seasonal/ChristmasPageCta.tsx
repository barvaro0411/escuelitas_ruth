"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MessageCircle } from "lucide-react";
import { createWhatsAppUrl } from "@/lib/site";

type SeasonalMessage = {
  eyebrow: string;
  title: string;
  description: string;
};

const pageMessages: Record<string, SeasonalMessage> = {
  "/nosotros": {
    eyebrow: "Diciembre junto al equipo",
    title: "Cerramos el año agradeciendo la confianza de cada familia",
    description:
      "Mientras preparamos las celebraciones de fin de año, seguimos orientando sobre matrículas 2027 sin costo.",
  },
  "/programa-educativo": {
    eyebrow: "Diciembre en Escuelitas Ruth",
    title: "Villancicos, cuentos y lenguaje que crecen en comunidad",
    description:
      "Cada actividad de fin de año fortalece el vocabulario, la narración y la seguridad al hablar.",
  },
  "/vida-escolar": {
    eyebrow: "Cierre de año escolar",
    title: "Bailes de Navidad, convivencia y graduación de Kínder",
    description:
      "Conoce las celebraciones con las que despedimos el año junto a nuestras familias en Conchalí.",
  },
  "/trastorno-especifico-lenguaje": {
    eyebrow: "Orientación en diciembre",
    title: "Termina el año con tranquilidad y agenda tu evaluación gratuita",
    description:
      "Si notas dudas en el lenguaje de tu hijo(a), nuestras fonoaudiólogas pueden orientarte sin costo.",
  },
  "/admision": {
    eyebrow: "Matrículas 2027 · Diciembre",
    title: "Asegura el cupo escolar de tu hijo(a) antes de las vacaciones",
    description:
      "Consulta requisitos, sede disponible y coordina tu evaluación fonoaudiológica gratuita.",
  },
  "/contacto": {
    eyebrow: "Atención en diciembre",
    title: "Seguimos respondiendo consultas de matrícula 2027",
    description:
      "Escríbenos para revisar cupos, edades, sedes y fechas de evaluación fonoaudiológica sin costo.",
  },
  "/preguntas-frecuentes": {
    eyebrow: "¿Aún tienes dudas?",
    title: "Te ayudamos a preparar el año escolar 2027 con claridad",
    description:
      "Nuestro equipo responde tus preguntas de matrícula y evaluación directamente por WhatsApp.",
  },
};

function getPageMessage(pathname: string): SeasonalMessage {
  if (pathname.startsWith("/matriculas-2027")) {
    return {
      eyebrow: "Diciembre · Matrículas 2027",
      title: "Asegura la vacante de tu hijo(a) antes de fin de año",
      description:
        "Revisa la sede más cercana y consulta directamente por cupos, requisitos y evaluación gratuita.",
    };
  }

  return (
    pageMessages[pathname] ?? {
      eyebrow: "Diciembre en Escuelitas Ruth",
      title: "Cerramos el año escolar acompañando a nuevas familias",
      description:
        "Si buscas apoyo de lenguaje gratuito para tu hijo(a), conversemos sobre cupos 2027.",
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
        aria-label="Orientación de matrícula en diciembre"
        className="border-t border-white/15 bg-gradient-to-r from-[#124b85] to-[#1b69b5] py-10 text-white sm:py-12"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#fde68a]">
              {message.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
              {message.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
              {message.description}
            </p>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir WhatsApp para consultar cupos y evaluación 2027"
              className="btn-action-glow inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-action px-5 py-3 text-sm font-bold text-action-ink hover:bg-action-hover"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Consultar cupos 2027</span>
            </a>
            <Link
              href="/matriculas-2027-conchali"
              className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <span>Ver requisitos</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
