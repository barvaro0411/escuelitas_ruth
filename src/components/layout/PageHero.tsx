import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import ChristmasCornerDecor from "@/components/seasonal/ChristmasCornerDecor";
import ChristmasMode from "@/components/seasonal/ChristmasMode";

type PageHeroProps = {
  /** Conservado por compatibilidad; todas las cabeceras siguen el formato Bento luminoso de Inicio. */
  variant?: "light" | "dark";
  eyebrow?: string;
  eyebrowIcon?: LucideIcon;
  title: ReactNode;
  lead?: ReactNode;
  /** Botones, badges o listas bajo la bajada. */
  children?: ReactNode;
  /** Columna derecha opcional: mosaico de fotos reales, tarjeta de datos o resumen Bento. */
  aside?: ReactNode;
  /** Bloque inferior opcional dentro de la grilla Bento (por ejemplo, franja de 3 datos rápidos). */
  footer?: ReactNode;
  /** Capas decorativas opcionales (compatibilidad). */
  decoration?: ReactNode;
  /** Zona de atribución para analítica (`data-cta`). */
  ctaZone?: string;
  className?: string;
};

/**
 * Cabecera Bento Cálido & Ilustrado para todas las páginas internas:
 * replica la tarjeta luminosa, el fondo crema con manchas suaves y la grilla
 * asimétrica del Hero de Inicio.
 */
export default function PageHero({
  eyebrow,
  eyebrowIcon: EyebrowIcon,
  title,
  lead,
  children,
  aside,
  footer,
  decoration,
  ctaZone,
  className = "",
}: PageHeroProps) {
  return (
    <section
      data-cta={ctaZone}
      className={`seasonal-page-offset relative isolate overflow-hidden bg-paper pb-10 pt-22 sm:pb-12 sm:pt-26 lg:pt-25 ${className}`}
    >
      {/* Mismo ambiente ilustrado suave que la portada */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-surface-sunk blur-2xl" />
        <div className="absolute -right-20 top-6 h-80 w-80 rounded-full bg-surface-warm blur-2xl" />
        <div className="dot-pattern absolute inset-0 opacity-45 [mask-image:radial-gradient(75%_65%_at_50%_28%,#000,transparent)]" />
      </div>

      {decoration}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={
            aside
              ? "grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5"
              : "grid grid-cols-1 gap-4"
          }
        >
          <div
            className={`relative flex flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-border bg-surface p-6 shadow-[0_14px_34px_-18px_rgba(12,74,110,0.16)] sm:p-8 lg:p-10 ${
              aside ? "lg:col-span-7" : ""
            }`}
          >
            {/* Detalle ilustrado esquina superior derecha (igual a Hero.tsx) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="pointer-events-none absolute -right-5 -top-5 h-28 w-28 text-surface-warm opacity-90 sm:h-32 sm:w-32"
            >
              <circle cx="64" cy="56" r="44" fill="currentColor" />
              <circle cx="30" cy="30" r="10" fill="#e0f2fe" />
            </svg>
            <ChristmasMode>
              <ChristmasCornerDecor />
            </ChristmasMode>

            <div className="relative max-w-3xl">
              {eyebrow && (
                <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-sunk px-3.5 py-1.5 text-xs font-extrabold text-primary">
                  {EyebrowIcon && (
                    <EyebrowIcon
                      className="h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                  )}
                  <span>{eyebrow}</span>
                </p>
              )}

              <h1 className="mt-4 text-balance font-display text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl">
                {title}
              </h1>

              {lead && (
                <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                  {lead}
                </p>
              )}

              {children && <div className="mt-6">{children}</div>}
            </div>
          </div>

          {aside && <div className="lg:col-span-5">{aside}</div>}

          {footer && (
            <div className={aside ? "lg:col-span-12" : ""}>{footer}</div>
          )}
        </div>
      </div>
    </section>
  );
}
