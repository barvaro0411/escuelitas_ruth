import Link from "next/link";
import { ArrowLeft, Home, MapPin, MessageCircle, Search } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site";

export default function NotFound() {
  const whatsAppUrl = buildWhatsAppUrl(
    "Hola, no encontré una página en su sitio web y quisiera consultar información sobre la Escuela de Lenguaje Ruth.",
  );

  return (
    <div className="relative isolate flex min-h-[82vh] items-center justify-center overflow-hidden bg-paper px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-surface-sunk blur-2xl" />
        <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-surface-warm blur-2xl" />
      </div>

      <div className="mx-auto max-w-2xl rounded-[2.25rem] border-2 border-border bg-surface p-6 text-center shadow-[0_8px_0_#bae6fd] sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-sunk px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
          <Search className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Página no encontrada (Error 404)</span>
        </div>

        <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          Esta página ya no está{" "}
          <span className="marker-yellow text-ink">disponible</span>
        </h1>

        <p className="mt-3 text-base leading-relaxed text-muted">
          La dirección puede haber cambiado. Aquí tienes los accesos directos
          para continuar:
        </p>

        <div className="mt-7 grid grid-cols-1 gap-3 text-left sm:grid-cols-3">
          <Link
            href="/"
            className="bento-tile flex flex-col justify-between border-2 border-border bg-surface-sunk/60 p-4"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white">
                <Home className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-3 font-display text-base font-bold text-ink">
                Portada
              </h2>
              <p className="mt-1 text-xs text-muted">
                Calculadora de nivel y novedades.
              </p>
            </div>
            <span className="mt-3 text-xs font-extrabold text-primary">
              Ir al inicio →
            </span>
          </Link>

          <Link
            href="/sedes"
            className="bento-tile flex flex-col justify-between border-2 border-action-line bg-surface-warm p-4"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-action text-action-ink">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-3 font-display text-base font-bold text-ink">
                Sedes
              </h2>
              <p className="mt-1 text-xs text-muted">
                Vascongados 4314 y Gambino 4613.
              </p>
            </div>
            <span className="mt-3 text-xs font-extrabold text-primary">
              Ver direcciones →
            </span>
          </Link>

          <Link
            href="/admision"
            className="bento-tile flex flex-col justify-between border-2 border-border bg-paper p-4"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-surface text-primary ring-2 ring-border">
                <Search className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-3 font-display text-base font-bold text-ink">
                Admisión 2027
              </h2>
              <p className="mt-1 text-xs text-muted">
                Pasos y evaluación gratuita.
              </p>
            </div>
            <span className="mt-3 text-xs font-extrabold text-primary">
              Ver admisión →
            </span>
          </Link>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="btn-primary-glow inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3 text-sm font-extrabold text-white hover:bg-primary-dark sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Volver al inicio</span>
          </Link>

          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-action-glow inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-action px-6 py-3 text-sm font-extrabold text-action-ink hover:bg-action-hover sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Consultar por WhatsApp</span>
          </a>
        </div>

        <p className="mt-6 text-xs font-semibold text-muted">
          Si necesitas ayuda directa, llámanos al{" "}
          <a
            href={siteConfig.contact.phone.href}
            className="font-extrabold text-primary underline hover:text-primary-dark"
          >
            {siteConfig.contact.phone.label}
          </a>
        </p>
      </div>
    </div>
  );
}
