import {
  Compass,
  Heart,
  Music,
  Sparkles,
  Smile,
  Utensils,
} from "lucide-react";

type Workshop = {
  title: string;
  badge: string;
  tagline: string;
  description: string;
  benefits: string[];
  icon: typeof Sparkles;
  cardTone: string;
  iconBg: string;
};

const workshops: Workshop[] = [
  {
    title: "Taller de Mini Chefs",
    badge: "Gorritos de chef",
    tagline: "Vocabulario, texturas y seguimiento de recetas",
    description:
      "Con gorritos y delantales, los párvulos decoran alfajores, galletitas y brochetas de fruta. Manipular ingredientes estimula el habla y la motricidad fina.",
    benefits: [
      "Secuencias temporales (primero, luego, al final)",
      "Nuevas palabras (sabores, texturas, utensilios)",
      "Coordinación viso-motriz de dedos y manos",
    ],
    icon: Utensils,
    cardTone: "border-action-line bg-surface-warm shadow-[0_6px_0_#fde047]",
    iconBg: "bg-action text-action-ink shadow-[0_3px_0_#ca8a04]",
  },
  {
    title: "Cuentacuentos y Títeres",
    badge: "Juego dramático",
    tagline: "Expresión oral, entonación y emociones",
    description:
      "A través de marionetas y personajes, los niños participan activamente de historias interactivas que desbloquean la timidez y despiertan la pronunciación.",
    benefits: [
      "Articulación de sonidos y modulación de la voz",
      "Identificación y expresión de emociones",
      "Comprensión de narraciones orales",
    ],
    icon: Smile,
    cardTone: "border-sky-bright/70 bg-surface-sunk shadow-[0_6px_0_#bae6fd]",
    iconBg: "bg-primary text-white shadow-[0_3px_0_#082f49]",
  },
  {
    title: "Rondas, Rimas y Música",
    badge: "Ritmo y sílabas",
    tagline: "Ritmo silábico y discriminación auditiva",
    description:
      "Con maracas, pandero y canciones diseñadas junto a fonoaudiólogas, segmentamos palabras en sílabas y reconocemos sonidos jugando en círculo.",
    benefits: [
      "Conciencia fonológica preventiva para la lectura",
      "Separación de palabras en sílabas aplaudiendo",
      "Desarrollo del ritmo y coordinación auditiva",
    ],
    icon: Music,
    cardTone: "border-border bg-surface shadow-[0_6px_0_#cbe6f9]",
    iconBg: "bg-surface-sunk text-primary ring-2 ring-border",
  },
  {
    title: "Pequeños Científicos",
    badge: "Curiosidad activa",
    tagline: "Exploración sensorial y descripción",
    description:
      "Experimentos seguros con agua, burbujas, masas y naturaleza. Los niños describen colores, texturas y formulan preguntas enriqueciendo su lenguaje.",
    benefits: [
      "Uso de adjetivos (suave, áspero, frío, elástico)",
      "Formulación de preguntas ('¿por qué?', '¿cómo?')",
      "Asombro y trabajo cooperativo en equipo",
    ],
    icon: Compass,
    cardTone: "border-action-line/80 bg-surface shadow-[0_6px_0_#fde047]",
    iconBg: "bg-surface-warm text-ink ring-2 ring-action-line",
  },
];

export default function SpecialWorkshops() {
  return (
    <section
      aria-labelledby="workshops-title"
      className="bg-paper py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl" data-reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-sunk px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Talleres que despiertan el habla
          </span>

          <h2
            id="workshops-title"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Aprender jugando cada semana
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            Cada experiencia está pensada para que los niños se diviertan,
            ganen confianza y practiquen su lenguaje de forma natural.
          </p>
        </div>

        <div
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          data-reveal-group
        >
          {workshops.map((workshop) => {
            const Icon = workshop.icon;
            return (
              <article
                key={workshop.title}
                className={`bento-tile flex flex-col justify-between border-2 p-6 ${workshop.cardTone}`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${workshop.iconBg}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-extrabold text-ink shadow-2xs">
                      {workshop.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold leading-snug text-ink">
                    {workshop.title}
                  </h3>

                  <p className="mt-1 text-xs font-extrabold text-primary">
                    {workshop.tagline}
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {workshop.description}
                  </p>

                  <div className="mt-4 rounded-2xl bg-surface/85 p-3.5">
                    <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.08em] text-primary">
                      ¿Qué estimulamos?
                    </p>
                    <ul className="space-y-1.5">
                      {workshop.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2 text-xs font-semibold leading-snug text-muted"
                        >
                          <span
                            className="font-extrabold text-primary"
                            aria-hidden="true"
                          >
                            •
                          </span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between pt-2 text-xs font-extrabold text-primary">
                  <span className="inline-flex items-center gap-1">
                    <Heart
                      className="h-3.5 w-3.5 text-primary"
                      aria-hidden="true"
                    />
                    Incluido ($0)
                  </span>
                  <span className="text-[11px] text-muted">Ambas sedes</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
