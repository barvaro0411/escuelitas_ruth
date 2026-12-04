"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, PhoneCall } from "lucide-react";
import { createWhatsAppUrl, siteConfig } from "@/lib/site";

const stickyWhatsAppUrl = createWhatsAppUrl({ source: "sticky" });

/**
 * Barra fija de matrícula para móvil y tablet.
 */
export default function EnrollmentBar() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [finalCtaVisiblePath, setFinalCtaVisiblePath] = useState<string | null>(
    null,
  );
  const [formFocused, setFormFocused] = useState(false);

  useEffect(() => {
    const updateScroll = () => setPastHero(window.scrollY > 420);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, [pathname]);

  useEffect(() => {
    const finalCta = document.getElementById("consulta-final");
    if (!finalCta || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) =>
        setFinalCtaVisiblePath(entry.isIntersecting ? pathname : null),
      { threshold: 0.12 },
    );
    observer.observe(finalCta);
    return () => observer.disconnect();
  }, [pathname]);

  const finalCtaVisible = finalCtaVisiblePath === pathname;

  useEffect(() => {
    const syncFocus = () => {
      const active = document.activeElement;
      setFormFocused(
        active instanceof HTMLElement &&
          active !== document.body &&
          Boolean(active.closest("form")),
      );
    };
    const onFocusOut = () => requestAnimationFrame(syncFocus);

    document.addEventListener("focusin", syncFocus);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("focusin", syncFocus);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const isVisible = pastHero && !finalCtaVisible && !formFocused;

  return (
    <div
      data-cta="barra-movil"
      inert={!isVisible}
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-2.5 pt-1 transition-[transform,opacity] duration-300 lg:hidden ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      }`}
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-3xl items-center gap-2.5 rounded-full border-2 border-action/80 bg-primary-dark/96 px-3.5 py-2 shadow-xl backdrop-blur-md">
        <div className="min-w-0 flex-1 pl-1">
          <p className="truncate font-display text-sm font-bold leading-tight text-white">
            Matrícula {siteConfig.admissionYear}
            <span className="hidden min-[430px]:inline"> abierta</span>
          </p>
          <p className="truncate text-[11px] font-bold text-accent-on-dark">
            100% Gratuita · Conchalí
          </p>
        </div>

        <a
          href={stickyWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Abrir WhatsApp para consultar cupos ${siteConfig.admissionYear}`}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-action px-4 py-2.5 text-[13px] font-extrabold text-action-ink transition-colors hover:bg-action-hover"
        >
          <MessageCircle className="h-[17px] w-[17px]" aria-hidden="true" />
          <span>Consultar cupos</span>
        </a>

        <a
          href={siteConfig.contact.phone.href}
          aria-label={`Llamar al colegio, ${siteConfig.contact.phone.label}`}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          <PhoneCall className="h-[17px] w-[17px]" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
