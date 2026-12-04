"use client";

import { useRef, useState, type ComponentType, type FormEvent } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { track } from "@vercel/analytics";
import {
  AlertCircle,
  ArrowRight,
  Baby,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { createWhatsAppUrl } from "@/lib/site";
import {
  admissionCutoff,
  campuses,
  schoolLevels,
  type CampusId,
  type LevelId,
} from "@/content/school-data";

type CalculationResult = {
  status: "eligible" | "too_young" | "too_old";
  levelName: string;
  levelId?: LevelId;
  ageAtCutoff: { years: number; months: number };
  campusIds: readonly CampusId[];
  journeys: readonly string[];
  description: string;
  bulletPoints: string[];
  icon: ComponentType<{ className?: string }>;
};

export function calculateEligibility(
  dateStr: string,
): CalculationResult | null {
  if (!dateStr) return null;

  const [yearValue, monthValue, dayValue] = dateStr.split("-");
  const year = Number(yearValue);
  const month = Number(monthValue) - 1;
  const day = Number(dayValue);

  if (!year || month < 0 || !day || year < 1900 || year > admissionCutoff.year)
    return null;

  const birthDate = new Date(year, month, day);
  const cutoffDate = new Date(admissionCutoff.year, 2, 31);

  if (
    Number.isNaN(birthDate.getTime()) ||
    birthDate.getFullYear() !== year ||
    birthDate.getMonth() !== month ||
    birthDate.getDate() !== day
  ) {
    return null;
  }

  let age = cutoffDate.getFullYear() - birthDate.getFullYear();
  let ageMonths = cutoffDate.getMonth() - birthDate.getMonth();
  if (cutoffDate.getDate() < birthDate.getDate()) ageMonths -= 1;
  if (ageMonths < 0) {
    age -= 1;
    ageMonths += 12;
  }

  const level = schoolLevels.find((item) => item.ageYears === age);

  if (level?.id === "medio-mayor") {
    return {
      status: "eligible",
      levelName: level.name,
      levelId: level.id,
      ageAtCutoff: { years: age, months: ageMonths },
      campusIds: level.campusIds,
      journeys: level.journeys,
      icon: Baby,
      description: `Por su edad le corresponde Medio Mayor en ${admissionCutoff.year}. El ingreso se confirma con la evaluación fonoaudiológica.`,
      bulletPoints: [
        "Educación 100% gratuita para la familia.",
        "Evaluación fonoaudiológica inicial sin costo.",
        "Apoyo pedagógico y estimulación continua del lenguaje.",
      ],
    };
  }

  if (level?.id === "prekinder") {
    return {
      status: "eligible",
      levelName: level.name,
      levelId: level.id,
      ageAtCutoff: { years: age, months: ageMonths },
      campusIds: level.campusIds,
      journeys: level.journeys,
      icon: GraduationCap,
      description: `Por su edad le corresponde Pre-Kínder en ${admissionCutoff.year}. El ingreso se confirma con la evaluación fonoaudiológica.`,
      bulletPoints: [
        "Educación 100% gratuita para la familia.",
        "Evaluación fonoaudiológica inicial sin costo.",
        "Trabajo integrado de articulación y conciencia fonológica.",
      ],
    };
  }

  if (level?.id === "kinder") {
    return {
      status: "eligible",
      levelName: level.name,
      levelId: level.id,
      ageAtCutoff: { years: age, months: ageMonths },
      campusIds: level.campusIds,
      journeys: level.journeys,
      icon: GraduationCap,
      description: `Por su edad le corresponde Kínder en ${admissionCutoff.year}. El ingreso se confirma con la evaluación fonoaudiológica.`,
      bulletPoints: [
        "Preparación para la transición a Educación Básica.",
        "Acompañamiento de educadoras y fonoaudiólogas.",
        "Fortalecimiento de la autonomía y habilidades pre-lectoras.",
      ],
    };
  }

  if (age < 3) {
    return {
      status: "too_young",
      levelName: "Menor de 3 años",
      ageAtCutoff: { years: age, months: ageMonths },
      campusIds: [],
      journeys: [],
      icon: Baby,
      description: `Al ${admissionCutoff.label} tendrá menos de 3 años. Escríbenos para orientación.`,
      bulletPoints: [
        `La edad mínima para Medio Mayor es 3 años cumplidos al ${admissionCutoff.label}.`,
        "Te invitamos a contactarnos para orientarte en estimulación temprana.",
      ],
    };
  }

  return {
    status: "too_old",
    levelName: "Mayor de 5 años 11 meses",
    ageAtCutoff: { years: age, months: ageMonths },
    campusIds: [],
    journeys: [],
    icon: GraduationCap,
    description: `Al ${admissionCutoff.label} tendrá 6 años o más. Podemos orientarte.`,
    bulletPoints: [
      "Las escuelas de lenguaje atienden hasta Kínder (5 años 11 meses).",
      "Te asesoramos en los pasos siguientes de postulación.",
    ],
  };
}

const MESES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

const DIAS = Array.from({ length: 31 }, (_, index) => index + 1);
const ANIOS = Array.from(
  { length: 8 },
  (_, index) => admissionCutoff.year - 8 + index,
);
const QUICK_YEARS = [
  admissionCutoff.year - 3,
  admissionCutoff.year - 4,
  admissionCutoff.year - 5,
];

function revealResult(region: HTMLElement, action: HTMLElement) {
  const root = getComputedStyle(document.documentElement);
  const visibleTop = parseFloat(root.scrollPaddingTop) || 0;
  const visibleBottom =
    window.innerHeight - (parseFloat(root.scrollPaddingBottom) || 0);

  const isVisible =
    region.getBoundingClientRect().top >= visibleTop &&
    action.getBoundingClientRect().bottom <= visibleBottom;
  if (isVisible) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  region.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start",
  });
}

export default function AgeCalculator() {
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [hasCalculated, setHasCalculated] = useState(false);
  const resultRegionRef = useRef<HTMLDivElement>(null);
  const resultActionRef = useRef<HTMLAnchorElement>(null);

  const birthdate =
    day && month && year
      ? `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`
      : "";
  const result = hasCalculated ? calculateEligibility(birthdate) : null;
  const hasDateError = hasCalculated && !result;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const calculated = calculateEligibility(birthdate);
    track("calculator_submit", {
      status: calculated?.status ?? "invalid",
      level: calculated?.levelName ?? "none",
    });
    flushSync(() => setHasCalculated(true));
    if (resultRegionRef.current && resultActionRef.current) {
      revealResult(resultRegionRef.current, resultActionRef.current);
    }
  };

  const handleReset = () => {
    setDay("");
    setMonth("");
    setYear("");
    setHasCalculated(false);
  };

  const selectClass = `block w-full min-w-0 cursor-pointer rounded-2xl border-2 bg-paper px-2 py-3 text-sm font-bold text-ink outline-none transition-all duration-200 focus:bg-surface focus:ring-4 sm:px-3 ${
    hasDateError
      ? "border-red-500 focus:border-red-600 focus:ring-red-500/15"
      : "border-border focus:border-primary focus:ring-primary/15 hover:border-sky-bright"
  }`;

  const formattedDate = birthdate
    ? birthdate.split("-").reverse().join("/")
    : "";
  const whatsappUrl = result
    ? createWhatsAppUrl({
        source: "calculator",
        level: result.status === "eligible" ? result.levelName : undefined,
        birthdate: formattedDate,
      })
    : "#";
  const resultCampuses =
    result?.campusIds
      .map((campusId) => campuses.find((campus) => campus.id === campusId))
      .filter((campus): campus is (typeof campuses)[number] =>
        Boolean(campus),
      ) ?? [];
  const ageAtCutoffLabel = result
    ? `${result.ageAtCutoff.years} ${result.ageAtCutoff.years === 1 ? "año" : "años"} y ${result.ageAtCutoff.months} ${result.ageAtCutoff.months === 1 ? "mes" : "meses"}`
    : "";
  const contactPrefillHref = result
    ? `/contacto?${new URLSearchParams({
        ...(result.status === "eligible" ? { level: result.levelName } : {}),
        ...(birthdate ? { birthdate } : {}),
      }).toString()}`
    : "/contacto";

  return (
    <section
      id="calculadora"
      data-cta="calculadora"
      className="relative w-full scroll-mt-24 overflow-hidden bg-paper py-12 sm:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Contenedor Bento amplio en celeste suave */}
        <div className="rounded-[2.25rem] border-2 border-border bg-surface-sunk/65 p-5 sm:p-8 lg:p-10">
          <div className="mb-6 max-w-3xl sm:mb-8" data-reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-primary shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-action-hover" aria-hidden="true" />
              <span>Calculadora de Nivel {admissionCutoff.year}</span>
            </div>

            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              ¿Qué nivel le corresponde a tu hijo?
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Ingresa su fecha de nacimiento para verificar su nivel según el
              corte oficial al{" "}
              <strong className="text-ink">{admissionCutoff.label}</strong>.
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
            {/* Panel de entrada */}
            <form
              noValidate
              onSubmit={handleSubmit}
              className="min-w-0 w-full rounded-[1.75rem] border-2 border-border bg-surface p-5 shadow-[0_6px_0_#bae6fd] sm:p-7 lg:col-span-5"
            >
              <fieldset
                aria-invalid={hasDateError}
                aria-describedby={
                  hasDateError ? "birthdate-error" : "birthdate-help"
                }
              >
                <legend className="sr-only">Fecha de nacimiento</legend>

                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-surface-warm text-ink ring-2 ring-action-line">
                    <Calendar className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-base font-bold leading-tight text-ink">
                      Fecha de nacimiento
                    </p>
                    <p className="text-xs font-semibold text-muted">
                      Cálculo exacto al {admissionCutoff.label}
                    </p>
                  </div>
                </div>

                {/* Accesos rápidos de año */}
                <div className="mb-3 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold text-muted">
                    Año rápido:
                  </span>
                  {QUICK_YEARS.map((quickYear) => {
                    const active = year === String(quickYear);
                    return (
                      <button
                        key={quickYear}
                        type="button"
                        onClick={() => {
                          setYear(String(quickYear));
                          setHasCalculated(false);
                        }}
                        className={`rounded-full px-2.5 py-1 text-xs font-extrabold transition-colors cursor-pointer ${
                          active
                            ? "bg-primary text-white"
                            : "bg-surface-sunk text-primary hover:bg-sky-bright/25"
                        }`}
                      >
                        {quickYear}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-[1fr_1.5fr_1fr] gap-2">
                  <div>
                    <label
                      htmlFor="birth-day"
                      className="mb-1 block text-[11px] font-extrabold uppercase tracking-[0.08em] text-muted"
                    >
                      Día
                    </label>
                    <select
                      id="birth-day"
                      value={day}
                      onChange={(event) => {
                        setDay(event.target.value);
                        setHasCalculated(false);
                      }}
                      className={selectClass}
                    >
                      <option value="">—</option>
                      {DIAS.map((value) => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="birth-month"
                      className="mb-1 block text-[11px] font-extrabold uppercase tracking-[0.08em] text-muted"
                    >
                      Mes
                    </label>
                    <select
                      id="birth-month"
                      value={month}
                      onChange={(event) => {
                        setMonth(event.target.value);
                        setHasCalculated(false);
                      }}
                      className={selectClass}
                    >
                      <option value="">—</option>
                      {MESES.map((name, index) => (
                        <option key={name} value={index + 1}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="birth-year"
                      className="mb-1 block text-[11px] font-extrabold uppercase tracking-[0.08em] text-muted"
                    >
                      Año
                    </label>
                    <select
                      id="birth-year"
                      value={year}
                      onChange={(event) => {
                        setYear(event.target.value);
                        setHasCalculated(false);
                      }}
                      className={selectClass}
                    >
                      <option value="">—</option>
                      {ANIOS.map((value) => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </fieldset>

              {hasDateError ? (
                <p
                  id="birthdate-error"
                  role="alert"
                  className="mt-3 rounded-2xl border border-red-200 bg-red-50 p-3 text-xs font-extrabold leading-relaxed text-red-700"
                >
                  Ingresa una fecha válida dentro del rango indicado para el
                  proceso {admissionCutoff.year}.
                </p>
              ) : (
                <p
                  id="birthdate-help"
                  className="mt-3 text-xs leading-relaxed text-muted"
                >
                  Si cumple años antes o después del{" "}
                  <strong className="text-ink">31 de marzo</strong>, cambia el
                  nivel asignado por normativa MINEDUC.
                </p>
              )}

              <div className="mt-5 flex gap-2">
                <button
                  type="submit"
                  className="btn-primary-glow inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-extrabold text-white hover:bg-primary-dark cursor-pointer"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Calcular nivel para {admissionCutoff.year}</span>
                </button>
                {hasCalculated && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-12 items-center justify-center rounded-2xl border-2 border-border bg-paper px-3.5 text-xs font-extrabold text-muted transition-colors hover:border-primary hover:text-ink cursor-pointer"
                    title="Limpiar fecha"
                  >
                    Limpiar
                  </button>
                )}
              </div>

              <p className="mt-4 flex items-start gap-2 border-t border-border/60 pt-3 text-xs leading-relaxed text-muted">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  La vacante se confirma tras la evaluación fonoaudiológica{" "}
                  <strong className="text-ink">gratuita</strong> en la escuela.
                </span>
              </p>
            </form>

            {/* Panel de resultado */}
            <div
              ref={resultRegionRef}
              aria-live="polite"
              className="min-w-0 w-full scroll-mt-4 lg:col-span-7"
            >
              {!result ? (
                <div className="min-w-0 rounded-[1.75rem] border-2 border-border bg-surface p-6 sm:p-7">
                  <span className="inline-flex rounded-full bg-surface-warm px-3 py-1 text-xs font-extrabold text-ink ring-1 ring-action-line">
                    ¿Cómo funciona el corte?
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-ink">
                    Regla del 31 de marzo (MINEDUC)
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Para escuelas de lenguaje en Chile se toma la edad cumplida
                    al{" "}
                    <strong className="text-ink">{admissionCutoff.label}</strong>
                    . Por eso dos niños nacidos el mismo año pueden ir a niveles
                    distintos según su mes:
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border-2 border-sky-bright/70 bg-surface-sunk/65 p-4">
                      <span className="inline-flex rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-extrabold text-primary">
                        Antes del 31 de marzo
                      </span>
                      <p className="mt-2 font-display text-base font-bold text-ink">
                        Ej.: 15 de marzo de {admissionCutoff.year - 4}
                      </p>
                      <p className="mt-1 text-xs font-semibold leading-relaxed text-muted">
                        Cumple 4 años antes del corte → le corresponde{" "}
                        <strong className="text-ink">Pre-Kínder (NT1)</strong>.
                      </p>
                    </div>

                    <div className="rounded-2xl border-2 border-action-line bg-surface-warm/75 p-4">
                      <span className="inline-flex rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
                        Después del 31 de marzo
                      </span>
                      <p className="mt-2 font-display text-base font-bold text-ink">
                        Ej.: 10 de mayo de {admissionCutoff.year - 4}
                      </p>
                      <p className="mt-1 text-xs font-semibold leading-relaxed text-muted">
                        Aún tiene 3 años al corte → le corresponde{" "}
                        <strong className="text-ink">Medio Mayor</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-paper px-4 py-3 text-xs font-bold text-ink">
                    <span>
                      Ingresa la fecha exacta a la izquierda para confirmar su
                      nivel al instante.
                    </span>
                    <Link
                      href="/admision"
                      className="inline-flex items-center gap-1 font-extrabold text-primary hover:underline"
                    >
                      <span>Ver requisitos</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="animate-fade-up relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[1.75rem] border-2 border-primary/40 bg-surface p-5 shadow-[0_8px_0_#bae6fd] sm:p-7">
                  <div className="mb-4 flex min-w-0 items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                          result.status === "eligible"
                            ? "bg-primary text-white shadow-[0_3px_0_#082f49]"
                            : "bg-surface-warm text-ink ring-2 ring-action-line"
                        }`}
                      >
                        <result.icon className="h-6 w-6" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-primary">
                          Resultado del cálculo
                        </p>
                        <h3 className="min-w-0 font-display text-2xl font-bold leading-tight text-ink">
                          {result.status === "eligible"
                            ? `Le corresponde ${result.levelName}`
                            : result.levelName}
                        </h3>
                      </div>
                    </div>
                    <span
                      className={`hidden shrink-0 rounded-full px-3.5 py-1.5 text-xs font-extrabold sm:inline-flex ${
                        result.status === "eligible"
                          ? "bg-emerald-100 text-emerald-900"
                          : "bg-surface-warm text-ink"
                      }`}
                    >
                      {result.status === "eligible"
                        ? "✓ Cumple edad"
                        : "Orientación"}
                    </span>
                  </div>

                  <p className="mb-4 text-sm font-medium leading-relaxed text-muted sm:text-base">
                    {result.description}
                  </p>

                  <a
                    ref={resultActionRef}
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-action-glow mb-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-action px-5 py-3.5 text-center text-sm font-extrabold text-action-ink hover:bg-action-hover sm:text-base cursor-pointer"
                  >
                    <MessageCircle className="h-5 w-5 shrink-0" />
                    <span>
                      {result.status === "eligible"
                        ? `Consultar cupos para ${result.levelName}`
                        : "Pedir Orientación por WhatsApp"}
                    </span>
                  </a>

                  <div className="mb-4 flex items-center justify-between rounded-2xl border-2 border-border bg-surface-sunk/70 p-4">
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-primary">
                        Edad al {admissionCutoff.label}
                      </p>
                      <p className="mt-0.5 font-display text-xl font-bold text-ink">
                        {ageAtCutoffLabel}
                      </p>
                    </div>
                    <span className="rounded-full bg-surface px-3.5 py-1 text-xs font-extrabold text-primary ring-1 ring-border">
                      {formattedDate}
                    </span>
                  </div>

                  {result.status === "eligible" && (
                    <div className="mb-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-border bg-paper p-4">
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-primary">
                          Sedes disponibles
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {resultCampuses.map((campus) => (
                            <li
                              key={campus.id}
                              className="flex items-start gap-2 text-xs font-extrabold text-ink"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                                aria-hidden="true"
                              />
                              {campus.name}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-2xl border border-border bg-paper p-4">
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-primary">
                          Jornadas · Costo $0
                        </p>
                        <p className="mt-2 text-xs font-extrabold text-ink">
                          {result.journeys.join(" y ")}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          Mañana 08:15–12:15 · Tarde 13:30–17:15
                        </p>
                      </div>
                    </div>
                  )}

                  <ul className="space-y-2">
                    {result.bulletPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs font-semibold leading-snug text-muted sm:text-sm"
                      >
                        {result.status === "eligible" ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                        ) : (
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        )}
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                    <Link
                      href={contactPrefillHref}
                      className="group flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-2xl border-2 border-border bg-surface-sunk/60 px-4 py-2.5 text-center text-xs font-extrabold text-primary transition-colors hover:border-primary hover:bg-surface-sunk sm:text-sm"
                    >
                      <span>Formulario con estos datos</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                    {result.status === "eligible" && (
                      <Link
                        href="/sedes"
                        className="group flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-2xl border-2 border-border bg-surface px-4 py-2.5 text-center text-xs font-bold text-ink transition-colors hover:border-primary hover:text-primary sm:text-sm"
                      >
                        <span>Ver fotos y sedes</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
