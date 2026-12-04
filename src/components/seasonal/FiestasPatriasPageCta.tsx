"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { createWhatsAppUrl } from "@/lib/site";

type SeasonalMessage = {
  eyebrow: string;
  title: string;
  description: string;
};

const pageMessages: Record<string, SeasonalMessage> = {
  "/nosotros": {
    eyebrow: "Septiembre junto al equipo",
    title: "Conoce a quienes acompañarán cada pequeño gran paso",
    description:
      "Mientras celebramos nuestras tradiciones, mantenemos el mismo compromiso: una orientación cercana para tu familia.",
  },
  "/programa-educativo": {
    eyebrow: "Aprender también es celebrar",
    title: "Juego, lenguaje y tradiciones que se viven en comunidad",
    description:
      "Este septiembre cada experiencia educativa se llena de música, expresión y oportunidades para comunicarse.",
  },
  "/vida-escolar": {
    eyebrow: "Vida escolar en septiembre",
    title: "Tradiciones que se aprenden jugando",
    description:
      "Conoce el ambiente cercano y alegre que queremos compartir con cada niño y niña de Escuelitas Ruth.",
  },
  "/trastorno-especifico-lenguaje": {
    eyebrow: "Orientación para tu familia",
    title: "Este septiembre, da el primer paso con tranquilidad",
    description:
      "Si tienes dudas sobre lenguaje o evaluación, nuestro equipo puede orientarte de forma clara y sin costo.",
  },
  "/admision": {
    eyebrow: "Matrículas 2027",
    title: "Que septiembre también sea el comienzo de un nuevo camino",
    description:
      "Consulta requisitos, sede y evaluación para avanzar acompañado desde la primera conversación.",
  },
  "/contacto": {
    eyebrow: "Conversemos este septiembre",
    title: "Estamos listos para orientar a tu familia",
    description:
      "Escríbenos para resolver dudas sobre cupos, edades, sedes y evaluación fonoaudiológica.",
  },
  "/preguntas-frecuentes": {
    eyebrow: "¿Aún tienes dudas?",
    title: "Después de la cueca, conversemos sobre el próximo paso",
    description:
      "Nuestro equipo responde tus preguntas de matrícula y evaluación por WhatsApp de manera directa.",
  },
};

function getPageMessage(pathname: string): SeasonalMessage {
  if (pathname.startsWith("/matriculas-2027")) {
    return {
      eyebrow: "Fiestas Patrias y matrículas 2027",
      title: "Celebremos un septiembre con más oportunidades",
      description:
        "Revisa la sede que te acomoda y consulta directamente por cupos, requisitos y evaluación sin costo.",
    };
  }

  return (
    pageMessages[pathname] ?? {
      eyebrow: "Septiembre en Escuelitas Ruth",
      title: "Una celebración llena de aprendizaje y nuevas oportunidades",
      description:
        "Si estás buscando apoyo de lenguaje para tu hijo o hija, conversemos sobre cupos y evaluación.",
    }
  );
}

export default function FiestasPatriasPageCta() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  const message = getPageMessage(pathname);
  const whatsAppUrl = createWhatsAppUrl({ source: "seasonal" });

  return (
    <div className="fiestas-only">
      <section
        aria-label="Orientación de matrícula en septiembre"
        className="bg-paper py-8 sm:py-10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 rounded-[2rem] border-2 border-[#e5c58e] bg-[#fffaf0] p-6 shadow-[0_6px_0_#fde047] sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#b4232e]/20 bg-surface px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-[#9f1d29]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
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
                aria-label="Abrir WhatsApp para consultar cupos y evaluación"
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
