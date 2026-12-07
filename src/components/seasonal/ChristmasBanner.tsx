import { Sparkles, Snowflake } from "lucide-react";

export default function ChristmasBanner() {
  return (
    <div className="bg-[#14532d] text-white border-b border-white/15">
      <p className="mx-auto flex min-h-7 max-w-7xl items-center justify-center gap-2 px-3 py-1 text-center text-[11px] font-extrabold leading-tight tracking-wide sm:text-xs">
        <Snowflake
          className="hidden h-3.5 w-3.5 shrink-0 text-[#bae6fd] sm:block"
          aria-hidden="true"
        />
        <span className="sm:hidden">
          ¡Feliz Navidad! · Cupos 2027 abiertos
        </span>
        <span className="hidden sm:inline">
          Diciembre en Escuelitas Ruth · ¡Feliz Navidad y cierre de año! ·
          Consulta cupos 2027
        </span>
        <Sparkles
          className="hidden h-3.5 w-3.5 shrink-0 text-accent-on-dark sm:block"
          aria-hidden="true"
        />
      </p>
    </div>
  );
}
