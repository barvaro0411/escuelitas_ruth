import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type PageHeroProps = {
  variant?: "light" | "dark";
  eyebrow?: string;
  eyebrowIcon?: LucideIcon;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  footer?: ReactNode;
  decoration?: ReactNode;
  ctaZone?: string;
  className?: string;
};

/**
 * Cabecera editorial limpia para páginas internas:
 * prioriza tipografía clara, aire y fotografía real sin cajas ni adornos repetitivos.
 */
export default function PageHero({
  eyebrow,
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
      className={`relative isolate overflow-hidden border-b border-border bg-gradient-to-b from-[#eaf3fc] to-[#f7fafd] pb-10 pt-24 sm:pb-12 sm:pt-28 ${className}`}
    >
      {decoration}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={
            aside
              ? "grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
              : "max-w-3xl"
          }
        >
          <div className={aside ? "lg:col-span-7" : ""}>
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                {eyebrow}
              </p>
            )}

            <h1 className="mt-3 text-balance font-display text-3xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl">
              {title}
            </h1>

            {lead && (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {lead}
              </p>
            )}

            {children && <div className="mt-6">{children}</div>}
          </div>

          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>

        {footer && <div className="mt-8">{footer}</div>}
      </div>
    </section>
  );
}
