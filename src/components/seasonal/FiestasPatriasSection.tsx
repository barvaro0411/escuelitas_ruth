import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Dices,
  Flower2,
  MessageCircle,
  Music2,
  Palette,
  Sparkles,
  Wind,
} from "lucide-react";
import { createWhatsAppUrl } from "@/lib/site";
import ChileanBunting from "./ChileanBunting";

const activities = [
  {
    title: "Cueca",
    description: "Movimiento, ritmo y expresión corporal.",
    icon: Sparkles,
    color: "bg-red-50 text-[#a51f2b] ring-2 ring-red-200/80",
  },
  {
    title: "Volantines",
    description: "Color, imaginación y tradición.",
    icon: Wind,
    color: "bg-surface-sunk text-primary ring-2 ring-border",
  },
  {
    title: "Juegos típicos",
    description: "Aprender y compartir jugando.",
    icon: Dices,
    color: "bg-surface-warm text-ink ring-2 ring-action-line",
  },
  {
    title: "Actividades artísticas",
    description: "Crear con distintas formas y materiales.",
    icon: Palette,
    color: "bg-surface-sunk text-primary ring-2 ring-border",
  },
  {
    title: "Música chilena",
    description: "Sonidos y canciones de nuestro país.",
    icon: Music2,
    color: "bg-surface-warm text-ink ring-2 ring-action-line",
  },
  {
    title: "Nuestras tradiciones",
    description: "Conocer Chile desde la infancia.",
    icon: Flower2,
    color: "bg-primary text-white shadow-[0_2px_0_#082f49]",
  },
];

const septemberWhatsAppUrl = createWhatsAppUrl({ source: "seasonal" });

export default function FiestasPatriasSection() {
  return (
    <section
      aria-labelledby="septiembre-ruth"
      className="bg-paper py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.25rem] border-2 border-[#e5c58e] bg-[#fffaf0] p-6 pt-12 sm:p-9 sm:pt-14 lg:p-11">
          <ChileanBunting className="absolute inset-x-0 top-0 opacity-85" />

          <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#b4232e]/25 bg-surface px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#9f1d29]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Edición septiembre</span>
              </div>
              <h2
                id="septiembre-ruth"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                Septiembre en Escuelitas Ruth
              </h2>
              <p className="mt-1 font-display text-2xl font-bold text-primary">
                ¡Tiki Tiki Tiii!
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                Durante este mes nuestros niños y niñas disfrutan las
                tradiciones de Chile a través del juego, la música, la expresión
                artística y actividades en comunidad.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {activities.map((activity) => (
                  <article
                    key={activity.title}
                    className="bento-tile flex gap-3 border-2 border-border bg-surface p-4"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${activity.color}`}
                    >
                      <activity.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-ink">
                        {activity.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">
                        {activity.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 rounded-[1.75rem] bg-primary-dark p-5 text-white sm:flex-row sm:items-center sm:p-6">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-accent-on-dark">
                    Matrículas 2027
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold">
                    ¿Buscas un cupo para tu hijo o hija?
                  </h3>
                  <p className="mt-1 max-w-md text-xs leading-relaxed text-white/85 sm:text-sm">
                    Te orientamos sobre sedes, requisitos y evaluación
                    fonoaudiológica sin costo.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-2">
                  <a
                    href={septemberWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir WhatsApp para consultar cupos y agendar evaluación"
                    className="btn-action-glow inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-action px-4 py-2.5 text-xs font-extrabold text-action-ink hover:bg-action-hover sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Consultar cupos</span>
                  </a>
                  <Link
                    href="/matriculas-2027-conchali"
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-2xl border border-white/35 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20"
                  >
                    <span>Ver requisitos</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <figure className="overflow-hidden rounded-[2rem] border-2 border-[#e5c58e] bg-surface p-3 shadow-[0_6px_0_#fde047] lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem]">
                <Image
                  src="/patio-fiestas-patrias.jpg"
                  alt="Patio techado de Escuelitas Ruth ambientado para Fiestas Patrias con guirnaldas y banderas chilenas"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-paper/95 px-3 py-1 text-xs font-extrabold text-ink shadow-xs">
                  Patio techado · Conchalí
                </span>
              </div>
              <figcaption className="px-2 pb-1 pt-3 text-center">
                <p className="font-display text-base font-bold text-ink">
                  Patio listo para celebrar en comunidad
                </p>
                <p className="mt-0.5 text-xs font-semibold text-muted">
                  Espacios amplios y protegidos para los juegos y tradiciones de
                  septiembre
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
