"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { track } from "@vercel/analytics";
import { useSearchParams } from "next/navigation";
import ResponseNote from "@/components/ui/ResponseNote";
import {
  buildContactMailtoUrl,
  buildContactWhatsAppMessage,
  buildWhatsAppUrl,
  createWhatsAppUrl,
  siteConfig,
} from "@/lib/site";
import {
  admissionCutoff,
  birthdateInputBounds,
  campuses,
} from "@/content/school-data";

type FormData = {
  nombreApoderado: string;
  telefono: string;
  fechaNacimiento?: string;
  comuna?: string;
  sede?: string;
  jornada?: string;
  mensaje?: string;
  consent: boolean;
};

const quickWhatsAppUrl = createWhatsAppUrl({ source: "contact" });

const allowedLevelPrefills: Record<string, { label: string; age: string }> = {
  "Medio Mayor": { label: "Medio Mayor", age: "3 años" },
  "Pre-Kínder": { label: "Pre-Kínder", age: "4 años" },
  "Pre-Kínder (NT1)": { label: "Pre-Kínder (NT1)", age: "4 años" },
  Kínder: { label: "Kínder", age: "5 años" },
  "Kínder (NT2)": { label: "Kínder (NT2)", age: "5 años" },
};

const allowedJornadas = new Set(["Mañana", "Tarde"]);

function cleanQueryTopic(value: string | null) {
  if (!value) return undefined;
  const cleaned = value
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180);
  return cleaned || undefined;
}

function isValidBirthdate(value: string | null): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));

  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day &&
    value >= birthdateInputBounds.min &&
    value <= birthdateInputBounds.max
  );
}

export default function ContactoClient() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] flex-col items-center justify-center bg-paper px-4 pb-24 pt-32 text-center">
          <p className="font-display text-lg font-bold text-primary">
            Cargando formulario…
          </p>
        </div>
      }
    >
      <ContactoForm />
    </Suspense>
  );
}

function ContactoForm() {
  const searchParams = useSearchParams();
  const levelParam = searchParams?.get("level");
  const birthdateParam = searchParams?.get("birthdate");
  const sedeParam = searchParams?.get("sede");
  const jornadaParam = searchParams?.get("jornada");
  const topicParam = cleanQueryTopic(searchParams?.get("topic") ?? null);

  const levelPrefill = levelParam
    ? allowedLevelPrefills[levelParam]
    : undefined;
  const validBirthdate = isValidBirthdate(birthdateParam);
  const sedePrefill = sedeParam
    ? campuses.find((campus) => campus.id === sedeParam)?.name
    : undefined;
  const jornadaPrefill =
    jornadaParam && allowedJornadas.has(jornadaParam)
      ? jornadaParam
      : undefined;

  const [preparedSubmission, setPreparedSubmission] = useState<{
    whatsappUrl: string;
    messageText: string;
    data: FormData;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<FormData>({
    defaultValues: { consent: false },
  });

  useEffect(() => {
    if (validBirthdate && birthdateParam) {
      setValue("fechaNacimiento", birthdateParam);
    }

    if (sedePrefill) {
      setValue("sede", sedePrefill);
    }

    if (jornadaPrefill) {
      setValue("jornada", jornadaPrefill);
    }

    if (levelPrefill && topicParam) {
      setValue(
        "mensaje",
        `Hola, revisé la guía orientativa para ${levelPrefill.label} (${topicParam}) y quisiera agendar una evaluación fonoaudiológica sin costo para ${admissionCutoff.year}.`,
      );
    } else if (levelPrefill) {
      setValue(
        "mensaje",
        `Hola, mi hijo(a) tiene edad para ${levelPrefill.label}. Quisiera consultar disponibilidad para ${admissionCutoff.year} y agendar evaluación gratuita.`,
      );
    } else if (topicParam) {
      setValue(
        "mensaje",
        `Hola, quisiera orientación y evaluación fonoaudiológica sin costo (${topicParam}) para ${admissionCutoff.year}.`,
      );
    } else if (sedePrefill) {
      setValue(
        "mensaje",
        `Hola, quisiera consultar disponibilidad ${admissionCutoff.year} en ${sedePrefill} y coordinar una evaluación o visita.`,
      );
    }
  }, [
    birthdateParam,
    jornadaPrefill,
    levelPrefill,
    sedePrefill,
    setValue,
    topicParam,
    validBirthdate,
  ]);

  const onSubmit = (data: FormData) => {
    const messageText = buildContactWhatsAppMessage(data);
    const whatsappUrl = buildWhatsAppUrl(messageText);
    setPreparedSubmission({ whatsappUrl, messageText, data });
    setCopied(false);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    track("contact_form_submit", { channel: "whatsapp" });

    toast.success("WhatsApp está listo con tu consulta", {
      description: "Revisa el mensaje en WhatsApp y envíalo cuando gustes.",
      action: {
        label: "Reabrir",
        onClick: () =>
          window.open(whatsappUrl, "_blank", "noopener,noreferrer"),
      },
    });
  };

  const onEmailSubmit = (data: FormData) => {
    const targetUrl = buildContactMailtoUrl(data);
    track("contact_form_submit", { channel: "email" });
    window.location.assign(targetUrl);
  };

  const handleCopyPrepared = async () => {
    if (!preparedSubmission) return;
    try {
      await navigator.clipboard.writeText(preparedSubmission.messageText);
      setCopied(true);
      track("contact_message_copy");
      toast.success("Mensaje copiado al portapapeles");
    } catch {
      toast.error("No pudimos copiar automáticamente. Puedes usar el correo.");
    }
  };

  const fieldClass =
    "min-h-12 w-full rounded-2xl border-2 border-border bg-paper px-4 py-3 text-base font-bold text-ink outline-none transition-colors hover:border-sky-bright focus:border-primary focus:bg-surface focus:ring-4 focus:ring-primary/15";

  return (
    <div className="seasonal-page-offset relative isolate overflow-hidden bg-paper pb-18 pt-22 sm:pt-26">
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-surface-sunk blur-2xl" />
        <div className="absolute -right-20 top-6 h-80 w-80 rounded-full bg-surface-warm blur-2xl" />
        <div className="dot-pattern absolute inset-0 opacity-45 [mask-image:radial-gradient(75%_65%_at_50%_28%,#000,transparent)]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabecera Bento compacta para mantener el formulario visible de entrada en móvil */}
        <div className="relative mb-5 overflow-hidden rounded-[2rem] border-2 border-border bg-surface p-5 shadow-[0_12px_30px_-16px_rgba(12,74,110,0.16)] sm:mb-7 sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="inline-flex rounded-full border border-border bg-surface-sunk px-3 py-1 text-xs font-extrabold text-primary">
                Contacto y admisión 2027
              </p>
              <h1 className="mt-2.5 font-display text-2xl font-bold leading-tight text-ink sm:text-4xl">
                Consulta cupos y agenda tu{" "}
                <span className="marker-yellow text-ink">evaluación</span>
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                Completa los datos básicos y abriremos WhatsApp con tu consulta
                lista para revisar antes de enviarla.
              </p>
            </div>
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="contacto-directo"
              className="btn-action-glow inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-2xl bg-action px-5 py-3 text-sm font-extrabold text-action-ink hover:bg-action-hover"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>WhatsApp sin formulario</span>
            </a>
          </div>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          <section
            data-cta="formulario-contacto"
            className="rounded-[2rem] border-2 border-border bg-surface p-5 shadow-[0_6px_0_#bae6fd] sm:p-8 lg:col-span-7"
          >
            <div className="mb-5">
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                Cuéntanos cómo orientarte
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                El diagnóstico previo no es necesario para escribirnos.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-4"
              noValidate
            >
              <div>
                <label
                  htmlFor="nombreApoderado"
                  className="mb-1.5 block text-sm font-extrabold text-ink"
                >
                  Nombre del apoderado/a{" "}
                  <span className="font-semibold text-muted">
                    (obligatorio)
                  </span>
                </label>
                <input
                  id="nombreApoderado"
                  type="text"
                  autoComplete="name"
                  maxLength={100}
                  aria-required="true"
                  aria-invalid={Boolean(errors.nombreApoderado)}
                  aria-describedby={
                    errors.nombreApoderado ? "nombreApoderado-error" : undefined
                  }
                  {...register("nombreApoderado", {
                    required: "Escribe tu nombre para poder orientarte.",
                    maxLength: {
                      value: 100,
                      message: "Usa máximo 100 caracteres.",
                    },
                    validate: (value) =>
                      value.trim().length > 0 ||
                      "Escribe tu nombre para poder orientarte.",
                  })}
                  className={fieldClass}
                  placeholder="Ej.: María González"
                />
                {errors.nombreApoderado && (
                  <p
                    id="nombreApoderado-error"
                    role="alert"
                    className="mt-1 text-sm font-bold text-red-700"
                  >
                    {errors.nombreApoderado.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="telefono"
                  className="mb-1.5 block text-sm font-extrabold text-ink"
                >
                  Teléfono o WhatsApp{" "}
                  <span className="font-semibold text-muted">
                    (obligatorio)
                  </span>
                </label>
                <input
                  id="telefono"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={30}
                  aria-required="true"
                  aria-invalid={Boolean(errors.telefono)}
                  aria-describedby={
                    errors.telefono ? "telefono-error" : undefined
                  }
                  {...register("telefono", {
                    required: "Escribe un teléfono para poder contactarte.",
                    maxLength: {
                      value: 30,
                      message: "Usa máximo 30 caracteres.",
                    },
                    pattern: {
                      value: /^[+()\d\s-]{8,30}$/,
                      message: "Ingresa un teléfono válido.",
                    },
                    validate: (value) => {
                      const digits = value.replace(/\D/g, "");
                      return (
                        digits.length >= 8 ||
                        "Ingresa un número de teléfono con al menos 8 dígitos."
                      );
                    },
                  })}
                  className={fieldClass}
                  placeholder="+56 9 1234 5678"
                />
                {errors.telefono && (
                  <p
                    id="telefono-error"
                    role="alert"
                    className="mt-1 text-sm font-bold text-red-700"
                  >
                    {errors.telefono.message}
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fechaNacimiento"
                    className="mb-1.5 block text-sm font-extrabold text-ink"
                  >
                    Fecha de nacimiento{" "}
                    <span className="font-semibold text-muted">(opcional)</span>
                  </label>
                  <input
                    id="fechaNacimiento"
                    type="date"
                    min={birthdateInputBounds.min}
                    max={birthdateInputBounds.max}
                    {...register("fechaNacimiento")}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="comuna"
                    className="mb-1.5 block text-sm font-extrabold text-ink"
                  >
                    Comuna{" "}
                    <span className="font-semibold text-muted">(opcional)</span>
                  </label>
                  <input
                    id="comuna"
                    type="text"
                    autoComplete="address-level2"
                    maxLength={80}
                    {...register("comuna")}
                    className={fieldClass}
                    placeholder="Ej.: Conchalí"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="sede"
                    className="mb-1.5 block text-sm font-extrabold text-ink"
                  >
                    Sede de preferencia{" "}
                    <span className="font-semibold text-muted">(opcional)</span>
                  </label>
                  <select
                    id="sede"
                    {...register("sede")}
                    defaultValue=""
                    className={fieldClass}
                  >
                    <option value="">Aún no lo sé</option>
                    {campuses.map((campus) => (
                      <option key={campus.id} value={campus.name}>
                        {campus.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="jornada"
                    className="mb-1.5 block text-sm font-extrabold text-ink"
                  >
                    Jornada preferida{" "}
                    <span className="font-semibold text-muted">(opcional)</span>
                  </label>
                  <select
                    id="jornada"
                    {...register("jornada")}
                    defaultValue=""
                    className={fieldClass}
                  >
                    <option value="">Cualquiera disponible</option>
                    <option value="Mañana">Mañana</option>
                    <option value="Tarde">Tarde</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="mensaje"
                  className="mb-1.5 block text-sm font-extrabold text-ink"
                >
                  Mensaje{" "}
                  <span className="font-semibold text-muted">(opcional)</span>
                </label>
                <textarea
                  id="mensaje"
                  maxLength={500}
                  rows={4}
                  {...register("mensaje")}
                  className="w-full resize-y rounded-2xl border-2 border-border bg-paper px-4 py-3 text-base font-bold text-ink outline-none transition-colors hover:border-sky-bright focus:border-primary focus:bg-surface focus:ring-4 focus:ring-primary/15"
                  placeholder="Cuéntanos qué necesitas saber…"
                />
              </div>

              <div>
                <label className="flex items-start gap-3 rounded-2xl border-2 border-border bg-paper p-4 text-sm leading-relaxed text-muted">
                  <input
                    type="checkbox"
                    aria-required="true"
                    aria-invalid={Boolean(errors.consent)}
                    {...register("consent", {
                      required:
                        "Necesitamos tu autorización para preparar el mensaje.",
                    })}
                    className="mt-1 h-4 w-4 shrink-0 accent-primary"
                  />
                  <span>
                    Autorizo que estos datos se incorporen en un mensaje de
                    WhatsApp para responder mi consulta. No se almacenan en
                    servidores de la escuela. Revisa la{" "}
                    <Link
                      href="/privacidad"
                      className="font-extrabold text-primary underline underline-offset-2"
                    >
                      política de privacidad
                    </Link>
                    .
                  </span>
                </label>
                {errors.consent && (
                  <p
                    role="alert"
                    className="mt-1 text-sm font-bold text-red-700"
                  >
                    {errors.consent.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="btn-primary-glow inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-base font-extrabold text-white hover:bg-primary-dark cursor-pointer"
              >
                <Send className="h-5 w-5" aria-hidden="true" />
                <span>Abrir WhatsApp con mi consulta</span>
              </button>

              {preparedSubmission && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-5 text-left"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-base font-bold text-ink">
                        Tu consulta quedó preparada
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                        Si WhatsApp no se abrió, puedes reabrirlo, copiar el
                        texto o enviarlo por correo:
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <a
                          href={preparedSubmission.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-action-glow inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-action px-3.5 py-2 text-xs font-extrabold text-action-ink hover:bg-action-hover"
                        >
                          <MessageCircle
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                          <span>Reabrir WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyPrepared}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border-2 border-border bg-surface px-3.5 py-2 text-xs font-extrabold text-ink transition-colors hover:border-primary hover:text-primary cursor-pointer"
                        >
                          {copied ? (
                            <Check
                              className="h-4 w-4 text-emerald-700"
                              aria-hidden="true"
                            />
                          ) : (
                            <Copy className="h-4 w-4" aria-hidden="true" />
                          )}
                          <span>
                            {copied ? "Mensaje copiado" : "Copiar texto"}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onEmailSubmit(preparedSubmission.data)}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border-2 border-border bg-surface px-3.5 py-2 text-xs font-extrabold text-ink transition-colors hover:border-primary hover:text-primary cursor-pointer"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Enviar por correo</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <p className="text-center text-xs font-semibold text-muted sm:text-sm">
                Se abrirá WhatsApp con tus datos ya escritos. Tú revisas el
                mensaje y decides si lo envías.
              </p>

              <ResponseNote align="center" className="mx-auto max-w-md" />

              <p className="text-center text-sm text-muted">
                ¿No usas WhatsApp?{" "}
                <button
                  type="button"
                  onClick={handleSubmit(onEmailSubmit)}
                  className="inline cursor-pointer border-none bg-transparent p-0 text-sm font-extrabold text-primary underline underline-offset-2 hover:text-primary-dark"
                >
                  Envíanos estos datos por correo
                </button>
                .
              </p>
            </form>

            <div className="mt-6 border-t border-border pt-5 text-center">
              <p className="text-sm font-semibold text-muted">
                ¿Prefieres escribir directamente?
              </p>
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir WhatsApp directo"
                className="mt-2 inline-flex items-center gap-2 text-sm font-extrabold text-primary hover:text-primary-dark"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>Abrir WhatsApp directo</span>
              </a>
            </div>
          </section>

          <aside className="space-y-5 lg:col-span-5">
            <div className="rounded-[2rem] border-2 border-action-line bg-surface-warm p-6 shadow-[0_6px_0_#fde047] sm:p-7">
              <span className="inline-flex rounded-full bg-surface px-3 py-1 text-xs font-extrabold text-primary ring-1 ring-border">
                Dónde encontrarnos
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-ink">
                Dos sedes en Conchalí
              </h2>
              <div className="mt-5 space-y-3.5">
                {siteConfig.contact.addresses.map((address) => (
                  <div
                    key={address.id}
                    className="rounded-2xl border border-action-line/70 bg-surface p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-base font-bold text-ink">
                        {address.name}
                      </p>
                      <span className="rounded-full bg-surface-sunk px-2.5 py-0.5 text-[11px] font-extrabold text-primary">
                        RBD {address.rbd}
                      </span>
                    </div>
                    <a
                      href={address.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-start gap-2 text-sm font-bold text-primary hover:underline"
                    >
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{address.label}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border-2 border-border bg-surface p-6 shadow-[0_6px_0_#bae6fd] sm:p-7">
              <h2 className="font-display text-2xl font-bold text-ink">
                Canales directos
              </h2>
              <div className="mt-4 space-y-3 text-sm font-bold text-ink">
                <a
                  href={siteConfig.contact.phone.href}
                  className="flex items-center gap-3 rounded-2xl border-2 border-border bg-paper px-4 py-3 transition-colors hover:border-primary hover:text-primary"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-sunk text-primary">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{siteConfig.contact.phone.label}</span>
                </a>
                <a
                  href={siteConfig.contact.email.href}
                  className="flex items-center gap-3 break-all rounded-2xl border-2 border-border bg-paper px-4 py-3 transition-colors hover:border-primary hover:text-primary"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-sunk text-primary">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{siteConfig.contact.email.label}</span>
                </a>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram oficial de Escuelitas Ruth"
                  className="flex items-center gap-3 rounded-2xl border-2 border-border bg-paper px-4 py-3 transition-colors hover:border-pink-300 hover:text-pink-700"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>@escuelitasruthoficial_</span>
                </a>
                <p className="flex items-start gap-3 rounded-2xl border-2 border-border bg-surface-sunk/70 px-4 py-3 text-xs font-semibold leading-relaxed text-ink/85 sm:text-sm">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.hours}</span>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
