"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/lib/site";

export default function ShareActions() {
  const [shareCopied, setShareCopied] = useState(false);

  const shareUrl = `${siteConfig.url}/compartir`;
  const shareTitle = "Consulta cupos 2027 en Escuela de Lenguaje Ruth";
  const shareText =
    "Escuela de Lenguaje Ruth en Conchalí: Educación 100% gratuita y evaluación fonoaudiológica sin costo para niños de 3 a 5 años con TEL.";

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        toast.success("¡Enlace compartido con éxito!");
        return;
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          // si falla, copiamos directo
        }
      }
    }
    handleCopy();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareCopied(true);
      toast.success("Enlace copiado al portapapeles", {
        description: "Ya puedes pegarlo en WhatsApp o redes sociales.",
      });
      setTimeout(() => setShareCopied(false), 2500);
    } catch {
      toast.error("No se pudo copiar el enlace automáticamente.");
    }
  };

  return (
    <div className="flex w-full flex-col gap-2.5">
      <button
        type="button"
        onClick={handleShare}
        className="btn-primary-glow inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-extrabold text-white hover:bg-primary-dark cursor-pointer"
      >
        <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Compartir con un contacto</span>
      </button>

      <button
        type="button"
        onClick={handleCopy}
        className="btn-soft-tactile inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border-2 border-border bg-paper px-4 py-2.5 text-xs font-extrabold text-primary hover:border-primary cursor-pointer"
      >
        {shareCopied ? (
          <>
            <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            <span>¡Enlace copiado!</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>Copiar enlace directo</span>
          </>
        )}
      </button>
    </div>
  );
}
