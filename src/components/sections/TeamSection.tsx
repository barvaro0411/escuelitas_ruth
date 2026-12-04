import {
  Building2,
  CheckCircle2,
  GraduationCap,
  Heart,
  HeartHandshake,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Smile,
  Sparkles,
  Users,
} from "lucide-react";

type TeamArea = {
  title: string;
  role: string;
  badge: string;
  description: string;
  keyPoints: string[];
  icon: typeof MessageCircle;
  cardTone: string;
  iconBg: string;
};

const teamAreasData: TeamArea[] = [
  {
    title: "Área Fonoaudiológica",
    role: "Fonoaudiólogas Clínicas y Educacionales",
    badge: "En ambas sedes",
    description:
      "Profesionales tituladas encargadas de la evaluación diagnóstica de ingreso y terapias de estimulación del lenguaje.",
    keyPoints: [
      "Evaluaciones fonoaudiológicas integrales sin costo",
      "Salas de fonoaudiología equipadas en cada sede",
      "Plan de Apoyo Individualizado y seguimiento continuo",
    ],
    icon: MessageCircle,
    cardTone: "border-sky-bright/70 bg-surface-sunk shadow-[0_6px_0_#bae6fd]",
    iconBg: "bg-primary text-white shadow-[0_3px_0_#082f49]",
  },
  {
    title: "Educación Diferencial",
    role: "Profesoras Especialistas en TEL",
    badge: "Docencia especializada",
    description:
      "Educadoras diferenciales dedicadas a Medio Mayor, Pre-Kínder y Kínder, adaptando las bases curriculares con metodologías lúdicas.",
    keyPoints: [
      "Planificaciones pedagógicas adaptadas por nivel",
      "Talleres de conciencia fonológica y apresto escolar",
      "Grupos reducidos por sala para mayor dedicación",
    ],
    icon: GraduationCap,
    cardTone: "border-action-line bg-surface-warm shadow-[0_6px_0_#fde047]",
    iconBg: "bg-action text-action-ink shadow-[0_3px_0_#ca8a04]",
  },
  {
    title: "Asistentes de Aula",
    role: "Técnicas en Educación Parvularia",
    badge: "Cuidado y afecto",
    description:
      "Técnicas con vocación y calidez que acompañan a los párvulos en sala, rutinas de autonomía, colación y recreos.",
    keyPoints: [
      "Acompañamiento cercano durante toda la jornada",
      "Fomento de hábitos de autonomía y autocuidado",
      "Supervisión atenta en patios techados de juegos",
    ],
    icon: Heart,
    cardTone: "border-border bg-surface shadow-[0_6px_0_#cbe6f9]",
    iconBg: "bg-surface-sunk text-primary ring-2 ring-border",
  },
  {
    title: "Dirección y Convivencia",
    role: "Gestión Pedagógica y Familia",
    badge: "Vínculo cercano",
    description:
      "Equipo directivo enfocado en mantener comunicación abierta con apoderados y velar por la gratuidad MINEDUC y el bienestar escolar.",
    keyPoints: [
      "Atención directa y personalizada a los apoderados",
      "Orientación para reforzar el lenguaje en el hogar",
      "Gestión transparente de matrículas y cupos",
    ],
    icon: Users,
    cardTone: "border-action-line/80 bg-surface shadow-[0_6px_0_#fde047]",
    iconBg: "bg-surface-warm text-ink ring-2 ring-action-line",
  },
];

export default function TeamSection() {
  return (
    <section
      className="bg-paper py-12 sm:py-16"
      aria-labelledby="team-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl" data-reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-sunk px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-primary">
            <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
            Comunidad y vocación
          </span>
          <h2
            id="team-title"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Nuestro Equipo Multidisciplinario
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
            Un trabajo coordinado y afectuoso entre fonoaudiólogas, educadoras
            diferenciales, técnicas en párvulos y dirección en nuestras dos
            sedes de Conchalí.
          </p>
        </div>

        {/* Tarjeta Bento resumen de equidad entre sedes */}
        <div className="mt-8 rounded-[2.25rem] border-2 border-border bg-surface-sunk/65 p-6 sm:p-8 lg:p-9">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-border pb-7 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-xs font-extrabold text-primary ring-1 ring-border">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Mismo estándar de calidad y cariño en ambas sedes
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
                Equipos completos y dedicados en Conchalí
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                Tanto en Sede Vascongados como en Sede General Gambino contamos
                con equipos profesionales estables y comprometidos con cada
                niño.
              </p>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-3 sm:flex-row md:w-auto md:flex-col">
              <div className="rounded-2xl border-2 border-border bg-surface px-4 py-3.5">
                <div className="flex items-center gap-2 text-xs font-extrabold text-primary">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  <span>Sede Vascongados 4314</span>
                </div>
                <p className="mt-1 flex items-center gap-1 text-[11px] font-bold text-muted">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  RBD 26106-8 · Conchalí
                </p>
              </div>
              <div className="rounded-2xl border-2 border-action-line bg-surface-warm px-4 py-3.5">
                <div className="flex items-center gap-2 text-xs font-extrabold text-ink">
                  <Building2 className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Sede Gral. Gambino 4613</span>
                </div>
                <p className="mt-1 flex items-center gap-1 text-[11px] font-bold text-muted">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  RBD 10375-6 · Conchalí
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-surface text-primary ring-2 ring-border">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-ink">
                  Habilitadas por MINEDUC y Salud
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Títulos reconocidos y especialización en lenguaje infantil.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-action text-action-ink shadow-[0_2px_0_#ca8a04]">
                <Smile className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-ink">
                  Atención en Grupos Reducidos
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Cupos limitados por sala para dedicación personal a cada niño.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-[0_2px_0_#082f49]">
                <Heart className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-ink">
                  Canal Abierto con las Familias
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Reuniones periódicas, informes y comunicación constante.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Áreas Profesionales */}
        <div
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          data-reveal-group
        >
          {teamAreasData.map((area) => {
            const Icon = area.icon;
            return (
              <article
                key={area.title}
                className={`bento-tile flex flex-col justify-between border-2 p-6 ${area.cardTone}`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${area.iconBg}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-extrabold text-ink shadow-2xs">
                      {area.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold leading-snug text-ink">
                    {area.title}
                  </h3>
                  <p className="mt-1 text-xs font-extrabold text-primary">
                    {area.role}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {area.description}
                  </p>

                  <ul className="mt-4 space-y-2 rounded-2xl bg-surface/85 p-3.5">
                    {area.keyPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs font-semibold leading-snug text-muted"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center justify-between pt-2 text-[11px] font-extrabold text-primary">
                  <span>En ambas sedes</span>
                  <span className="text-muted">100% Gratuito</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
