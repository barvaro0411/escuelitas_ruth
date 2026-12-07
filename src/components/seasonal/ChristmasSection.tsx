import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Gift,
  GraduationCap,
  Heart,
  MessageCircle,
  Music2,
  Sparkles,
  TreePine,
} from "lucide-react";
import { createWhatsAppUrl } from "@/lib/site";
import ChristmasGarland from "./ChristmasGarland";

const activities = [
  {
    title: "Fiesta de Fin de Año · 15 dic",
    description:
      "Convivencia recreativa en patio techado con juegos y sorpresas.",
    icon: Gift,
    color: "bg-red-50 text-[#b91c1c] ring-2 ring-red-200/90",
  },
  {
    title: "Bailes de Navidad · 16 dic",
    description:
      "Villancicos, coreografías y canciones navideñas de cada curso.",
    icon: Music2,
    color: "bg-emerald-50 text-[#14532d] ring-2 ring-emerald-200/90",
  },
  {
    title: "Graduación de Kínder · 18 dic",
    description:
      "Solemne ceremonia de licenciatura rumbo a 1° Básico.",
    icon: GraduationCap,
    color: "bg-surface-warm text-ink ring-2 ring-action-line",
  },
  {
    title: "Cuentos y Villancicos",
    description:
      "Vocabulario navideño, rimas y expresión oral a través de relatos.",
    icon: BookOpen,
    color: "bg-surface-sunk text-primary ring-2 ring-border",
  },
  {
    title: "Árbol de los Deseos",
    description:
      "Actividades para compartir el valor de la amistad y la solidaridad.",
    icon: TreePine,
    color: "bg-emerald-50 text-[#14532d] ring-2 ring-emerald-200/90",
  },
  {
    title: "Talleres Navideños",
    description:
      "Manualidades, tarjetas y adornos creados junto a las educadoras.",
    icon: Heart,
    color: "bg-red-50 text-[#b91c1c] ring-2 ring-red-200/90",
  },
];

const christmasWhatsAppUrl = createWhatsAppUrl({ source: "seasonal" });

export default function ChristmasSection() {
  return (
    <section
      id="navidad"
      aria-labelledby="navidad-ruth"
      className="scroll-mt-28 bg-paper py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.25rem] border-2 border-[#bbf7d0] bg-[#f7fcf8] p-6 pt-12 shadow-[0_14px_34px_-18px_rgba(20,83,45,0.16)] sm:p-9 sm:pt-14 lg:p-11">
          <ChristmasGarland className="absolute inset-x-0 top-0 opacity-95" />

          <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#14532d]/20 bg-surface px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#14532d]">
                <Sparkles className="h-3.5 w-3.5 text-[#b91c1c]" aria-hidden="true" />
                <span>Edición Navidad · Diciembre</span>
              </div>
              <h2
                id="navidad-ruth"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                Nuestra Navidad y Cierre de Año
              </h2>
              <p className="mt-1 font-display text-xl font-bold text-[#14532d] sm:text-2xl">
                ¡Felices Fiestas junto a toda la comunidad!
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                En diciembre celebramos cada logro de nuestros niños y niñas con
                villancicos, cuentos navideños, muestras artísticas y la
                emotiva licenciatura de Kínder en nuestras dos sedes de Conchalí.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {activities.map((activity) => (
                  <article
                    key={activity.title}
                    className="bento-tile flex gap-3 border-2 border-[#dcfce7] bg-surface p-4"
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

              <div className="mt-6 flex flex-col justify-between gap-4 rounded-[1.75rem] bg-[#14532d] p-5 text-white sm:flex-row sm:items-center sm:p-6">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-accent-on-dark">
                    Matrículas 2027 · 100% Gratuitas
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold">
                    Asegura el cupo de tu hijo(a) antes de fin de año
                  </h3>
                  <p className="mt-1 max-w-md text-xs leading-relaxed text-white/85 sm:text-sm">
                    Te orientamos sobre sedes, jornadas y evaluación
                    fonoaudiológica sin costo para comenzar el 2027 tranquilo.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-2">
                  <a
                    href={christmasWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir WhatsApp para consultar cupos 2027 y evaluación en diciembre"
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

            <figure className="overflow-hidden rounded-[2rem] border-2 border-[#bbf7d0] bg-surface p-3 shadow-[0_6px_0_#fde047] lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem]">
                <Image
                  src="/celebracion-patio-techado.jpg"
                  alt="Patio techado de Escuelitas Ruth preparado para las celebraciones de Navidad y cierre de año escolar"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#14532d]/95 px-3 py-1 text-xs font-extrabold text-white shadow-xs">
                  <TreePine
                    className="h-3.5 w-3.5 text-accent-on-dark"
                    aria-hidden="true"
                  />
                  <span>Navidad · Ambas sedes</span>
                </span>
              </div>
              <figcaption className="px-2 pb-1 pt-3 text-center">
                <p className="font-display text-base font-bold text-ink">
                  Celebramos el cierre del año en comunidad
                </p>
                <p className="mt-0.5 text-xs font-semibold text-muted">
                  Patios techados listos para los bailes de Navidad, villancicos
                  y graduación de Kínder
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
