"use client";

import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { createWhatsAppUrl } from "@/lib/site";

const whatsappUrl = createWhatsAppUrl({ source: "floating" });

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipDismissed, setTooltipDismissed] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const scrolled = window.scrollY > 420;
      setIsVisible(scrolled);
      if (scrolled && !tooltipDismissed) {
        setShowTooltip(true);
      }
    };
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, [tooltipDismissed]);

  return (
    <div
      data-cta="boton-flotante"
      className={`pointer-events-none fixed bottom-6 right-6 z-40 hidden items-center gap-3 transition-[opacity,transform] duration-300 lg:flex ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      {showTooltip && !tooltipDismissed && isVisible && (
        <div className="pointer-events-auto flex items-center gap-2 rounded-full border-2 border-border bg-surface/98 px-4 py-2 shadow-md backdrop-blur-md animate-fade-up">
          <span className="text-xs font-extrabold text-ink">
            ¿Dudas de matrícula? Escríbenos
          </span>
          <button
            type="button"
            onClick={() => {
              setShowTooltip(false);
              setTooltipDismissed(true);
            }}
            aria-label="Cerrar aviso de WhatsApp"
            className="rounded-full p-1 text-muted transition-colors hover:bg-surface-sunk hover:text-ink cursor-pointer"
          >
            <X size={13} />
          </button>
        </div>
      )}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp para consultar disponibilidad 2027"
        aria-hidden={!isVisible}
        tabIndex={isVisible ? 0 : -1}
        className={`flex h-14 w-14 items-center justify-center rounded-full bg-[#22c55e] text-white shadow-[0_4px_0_#15803d] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#16a34a] hover:shadow-[0_6px_0_#15803d] active:translate-y-0.5 active:shadow-[0_1px_0_#15803d] ${
          isVisible ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <MessageCircle size={25} aria-hidden="true" />
      </a>
    </div>
  );
}
