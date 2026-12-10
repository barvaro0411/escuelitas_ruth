import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { createWhatsAppUrl } from "@/lib/site";

const decemberDates = [
  {
    date: "15 dic",
    title: "Fiesta de Fin de Año Escolar",
    detail: "Convivencia recreativa en patio techado con juegos y sorpresas.",
  },
  {
    date: "16 dic",
    title: "Muestra de Bailes de Navidad",
    detail: "Villancicos y presentaciones preparadas por cada curso junto a sus educadoras.",
  },
  {
    date: "18 dic",
    title: "Graduación de Kínder y Término de Año",
    detail: "Ceremonia de licenciatura para los párvulos que pasan a 1° Básico.",
  },
];

const christmasWhatsAppUrl = createWhatsAppUrl({ source: "seasonal" });

export default function ChristmasSection() {
  return (
    <section
      id="navidad"
      aria-labelledby="navidad-ruth"
      className="scroll-mt-24 bg-paper py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-3xl p-6 text-white shadow-[0_24px_60px_-32px_rgba(18,75,133,0.45)] sm:p-10 lg:p-12"
          style={{
            background: "linear-gradient(135deg, #124b85 0%, #1b69b5 100%)",
          }}
        >
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#fde68a]">
                Diciembre en Escuelitas Ruth
              </p>
              <h2
                id="navidad-ruth"
                className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Navidad en comunidad y matrículas 2027
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                Cerramos el año celebrando los avances de cada niño y niña con
                villancicos, juegos en patio techado y la graduación de Kínder
                en nuestras sedes de Vascongados y General Gambino.
              </p>

              <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {decemberDates.map((item) => (
                  <li
                    key={item.date}
                    className="rounded-2xl border border-white/15 bg-white/12 p-4 backdrop-blur-xs"
                  >
                    <span className="font-display text-xs font-bold uppercase tracking-wider text-[#fde68a]">
                      {item.date}
                    </span>
                    <h3 className="mt-1.5 font-display text-sm font-semibold leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/80">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={christmasWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir WhatsApp para consultar cupos 2027 y evaluación en diciembre"
                  className="btn-action-glow inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-action px-6 py-3 text-sm font-bold text-action-ink hover:bg-action-hover"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Consultar cupos 2027 antes de fin de año</span>
                </a>
                <Link
                  href="/vida-escolar#agenda"
                  className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/12"
                >
                  <span>Ver calendario completo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <figure className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/20 bg-white/10">
                <Image
                  src="/celebracion-patio-techado.jpg"
                  alt="Patio techado de Escuelitas Ruth preparado para las celebraciones de diciembre y cierre de año escolar"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs leading-relaxed text-white/80">
                Patio techado en Conchalí listo para las muestras de bailes de
                Navidad y la despedida del año escolar.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
