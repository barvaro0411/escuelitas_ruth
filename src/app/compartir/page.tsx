import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, MapPin, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site";
import ShareActions from "@/app/compartir/ShareActions";

export const metadata: Metadata = {
  title: "Comparte las matrículas 2027",
  description:
    "Consulta cupos 2027 en Escuela de Lenguaje Ruth, Conchalí. Educación gratuita y evaluación fonoaudiológica sin costo para niños de 3 a 5 años 11 meses con TEL.",
  alternates: {
    canonical: "/compartir",
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Consulta cupos 2027 — Escuela de Lenguaje Ruth",
    description:
      "Escuela gratuita en Conchalí para niños con TEL. Evaluación sin costo. Comparte con familias que lo necesiten.",
    url: "/compartir",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Consulta cupos 2027 — Escuela de Lenguaje Ruth",
    description:
      "Escuela gratuita en Conchalí para niños con TEL. Evaluación sin costo.",
    images: ["/og-image.jpg"],
  },
};

const whatsappUrl = buildWhatsAppUrl(
  "Hola, me compartieron información sobre Escuela de Lenguaje Ruth y quiero consultar un cupo 2027.",
);

const pills = [
  "100% Gratuita · Sin matrícula",
  "Evaluación fonoaudiológica sin costo",
  "Medio Mayor, Pre-Kínder y Kínder",
];

export default function CompartirPage() {
  return (
    <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-paper px-4 pb-16 pt-26">
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-surface-sunk blur-2xl" />
        <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-surface-warm blur-2xl" />
        <div className="dot-pattern absolute inset-0 opacity-45" />
      </div>

      <div className="mx-auto flex w-full max-w-md flex-col items-center gap-6 rounded-[2.25rem] border-2 border-border bg-surface p-7 text-center shadow-[0_10px_0_#bae6fd] sm:p-9">
        <div className="flex flex-col items-center gap-3">
          <div className="relative h-20 w-20 overflow-hidden rounded-full bg-[#fffdf5] ring-4 ring-sky-bright/70">
            <Image
              src="/logo.jpg"
              alt="Logo Escuela de Lenguaje Ruth"
              fill
              sizes="80px"
              className="scale-[1.12] object-cover"
              priority
            />
          </div>
          <p className="rounded-full bg-surface-sunk px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
            {siteConfig.name}
          </p>
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
            Consulta cupos 2027{" "}
            <span className="marker-yellow text-ink">hoy</span>
          </h1>
          <p className="text-base font-bold text-muted">
            Educación gratuita · Conchalí
          </p>
        </div>

        <div className="flex w-full flex-col gap-2.5">
          {pills.map((label) => (
            <div
              key={label}
              className="flex w-full items-center gap-3 rounded-2xl border-2 border-border bg-paper px-4 py-3 text-left text-sm font-extrabold text-ink"
            >
              <CheckCircle2
                className="h-5 w-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>{label}</span>
            </div>
          ))}
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-action-glow inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-action px-6 py-4 text-lg font-extrabold text-action-ink hover:bg-action-hover"
        >
          <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>Consultar cupo ahora</span>
        </a>

        <ShareActions />

        <div className="h-px w-full bg-border" />

        <div className="flex items-center justify-center gap-2 text-xs font-bold text-muted sm:text-sm">
          <MapPin
            className="h-4 w-4 shrink-0 text-primary"
            aria-hidden="true"
          />
          <span>
            2 sedes en Conchalí: Vascongados 4314 · Gral. Gambino 4613
          </span>
        </div>
      </div>
    </div>
  );
}
