"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home, MessageCircle, RefreshCw } from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/lib/site";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Error en la aplicación:", error);
  }, [error]);

  const whatsAppUrl = buildWhatsAppUrl(
    "Hola, ocurrió un inconveniente técnico al navegar en su sitio web y quisiera consultar información sobre la Escuela de Lenguaje Ruth.",
  );

  return (
    <div className="flex min-h-[78vh] items-center justify-center bg-paper px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-lg rounded-[2.25rem] border-2 border-action-line bg-surface p-7 text-center shadow-[0_8px_0_#fde047] sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-warm text-ink ring-2 ring-action-line">
          <AlertTriangle className="h-8 w-8 text-primary" aria-hidden="true" />
        </div>

        <h1 className="mt-5 font-display text-3xl font-bold text-ink sm:text-4xl">
          Algo no salió como esperábamos
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          Ocurrió un inconveniente temporal al cargar esta sección. Puedes
          intentar recargar la página o volver al inicio.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-primary-glow inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3 text-sm font-extrabold text-white hover:bg-primary-dark cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Volver a intentar</span>
          </button>

          <Link
            href="/"
            className="btn-soft-tactile inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-border bg-paper px-6 py-3 text-sm font-extrabold text-primary hover:border-primary"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Ir al inicio</span>
          </Link>
        </div>

        <div className="mt-7 border-t border-border pt-5">
          <p className="text-xs font-semibold text-muted">
            ¿Necesitas contactarnos directamente?
          </p>
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-extrabold text-primary hover:underline"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Escríbenos por WhatsApp o llama al{" "}
              {siteConfig.contact.phone.label}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
