import {
  admissionCutoff,
  campuses,
  type CampusId,
} from "@/content/school-data";
import { CANONICAL_SITE_URL } from "../../site.constants";

export const siteConfig = {
  name: "Escuela de Lenguaje Ruth",
  shortName: "Escuelitas Ruth",
  // Fuente única para canónicas, Open Graph, sitemap, robots y JSON-LD.
  // Debe permanecer estable también en previews para consolidar la autoridad
  // SEO en el dominio oficial de producción.
  url: CANONICAL_SITE_URL,
  admissionYear: admissionCutoff.year,
  description:
    "Escuela de lenguaje particular subvencionada con dos sedes en Conchalí, 100% gratuita para las familias, con evaluación fonoaudiológica sin costo y apoyo especializado para niños y niñas con TEL.",
  contact: {
    phone: {
      label: "+56 2 2728 7128",
      href: "tel:+56227287128",
    },
    whatsapp: {
      label: "+56 9 9660 6714",
      number: "56996606714",
    },
    email: {
      label: "ruthvillaloboschile@gmail.com",
      href: "mailto:ruthvillaloboschile@gmail.com",
    },
    addresses: campuses.map((campus) => ({
      id: campus.id,
      name: campus.name,
      rbd: campus.rbd,
      label: campus.address,
      street: campus.street,
      locality: campus.locality,
      region: campus.region,
      country: campus.country,
      postalCode: campus.postalCode,
      geo: campus.geo,
      href: campus.mapHref,
    })),
    /** @deprecated Use addresses[0] directly. Kept for backward compatibility. */
    get address() {
      return this.addresses[0];
    },
    hours:
      "Lunes a viernes: mañana de 08:15 a 12:15 y tarde de 13:30 a 17:15 hrs.",
  },
  social: {
    instagram: "https://www.instagram.com/escuelitasruthoficial_/",
  },
  routes: [
    "/",
    "/matriculas-2027-conchali",
    "/matriculas-2027-santiago-norte",
    "/trastorno-especifico-lenguaje",
    "/admision",
    "/contacto",
    "/nosotros",
    "/programa-educativo",
    "/sedes",
    "/vida-escolar",
    "/familias",
    "/preguntas-frecuentes",
    "/compartir",
    "/privacidad",
    "/terminos",
  ],
};

type ContactMessageData = {
  nombre?: string;
  nombreApoderado?: string;
  email?: string;
  telefono?: string;
  nombreNino?: string;
  edadNino?: string;
  fechaNacimiento?: string;
  comuna?: string;
  sede?: string;
  jornada?: string;
  diagnostico?: string;
  mensaje?: string;
};

export function buildWhatsAppUrl(message: string) {
  const safeMessage = truncateByCodePoint(toWellFormed(message).trim(), 2_000);
  return `https://wa.me/${siteConfig.contact.whatsapp.number}?text=${encodeURIComponent(safeMessage)}`;
}

export type WhatsAppContext = {
  source:
    | "header"
    | "hero"
    | "floating"
    | "sticky"
    | "calculator"
    | "campus"
    | "level"
    | "admission"
    | "faq"
    | "seasonal"
    | "contact"
    | "family-resource"
    | "speech-checklist";
  campusId?: CampusId;
  level?: string;
  birthdate?: string;
  topic?: string;
};

export function createWhatsAppMessage(context: WhatsAppContext) {
  const year = siteConfig.admissionYear;
  const campus = context.campusId
    ? campuses.find((item) => item.id === context.campusId)
    : undefined;

  if (context.source === "calculator" && context.level) {
    const birthdate = context.birthdate
      ? ` Mi hijo/a nació el ${context.birthdate}.`
      : "";
    return `Hola, utilicé la calculadora de nivel y a mi hijo/a le correspondería ${context.level}.${birthdate} Quisiera consultar disponibilidad para ${year} y la evaluación fonoaudiológica sin costo.`;
  }

  if (context.source === "speech-checklist") {
    const level = context.level ? ` (edad para ${cleanContactField(context.level, 60)})` : "";
    const topic = context.topic
      ? ` y marqué señales sobre ${cleanContactField(context.topic, 180)}`
      : "";
    return `Hola, revisé la guía orientativa de lenguaje en su web${level}${topic}. Quisiera agendar una evaluación fonoaudiológica sin costo para ${year}.`;
  }

  if (campus) {
    const level = context.level ? ` para ${context.level}` : "";
    return `Hola, quisiera información sobre matrícula ${year}${level} en la sede ${campus.shortName}. Quisiera consultar disponibilidad y próximos pasos.`;
  }

  if (context.level) {
    return `Hola, quisiera consultar disponibilidad para ${context.level} ${year} y conocer los próximos pasos de admisión.`;
  }

  if (context.source === "family-resource") {
    const topic = context.topic ? ` sobre “${context.topic}”` : "";
    return `Hola, leí el recurso${topic} en su web y quisiera recibir orientación sobre el lenguaje de mi hijo/a.`;
  }

  const messages: Partial<Record<WhatsAppContext["source"], string>> = {
    header: `Hola, quisiera consultar disponibilidad de matrícula ${year} y conocer los requisitos.`,
    hero: `Hola, quisiera consultar disponibilidad ${year} y agendar una evaluación fonoaudiológica sin costo.`,
    floating: `Hola, estoy visitando la web de Escuelitas Ruth y quisiera consultar disponibilidad ${year}.`,
    sticky: `Hola, quisiera consultar cupos de matrícula ${year} en Conchalí y los pasos para postular.`,
    admission: `Hola, quisiera orientación sobre los requisitos y el proceso de admisión ${year}.`,
    faq: `Hola, revisé las preguntas frecuentes y quisiera resolver una duda sobre matrícula ${year}.`,
    seasonal: `Hola, quisiera consultar cupos ${year}, sedes y evaluación fonoaudiológica sin costo.`,
    contact: `Hola, quisiera consultar disponibilidad ${year} y agendar una evaluación fonoaudiológica sin costo.`,
  };

  return (
    messages[context.source] ??
    `Hola, quisiera recibir información sobre matrícula ${year}.`
  );
}

export function createWhatsAppUrl(context: WhatsAppContext) {
  return buildWhatsAppUrl(createWhatsAppMessage(context));
}

export function buildContactWhatsAppMessage(data: ContactMessageData) {
  // Aunque estos datos solo salen hacia WhatsApp, se acotan y se eliminan
  // controles/saltos de línea para evitar URLs gigantes o campos falsificados.
  const nombreApoderado = cleanContactField(
    data.nombreApoderado || data.nombre,
    100,
  );
  const telefono = cleanContactField(data.telefono, 30);
  const email = cleanContactField(data.email, 254);
  const nombreNino = cleanContactField(data.nombreNino, 100);
  const edadNino = cleanContactField(data.edadNino, 40);
  const fechaNacimiento = cleanContactField(data.fechaNacimiento, 10);
  const comuna = cleanContactField(data.comuna, 80);
  const sede = cleanContactField(data.sede, 80);
  const jornada = cleanContactField(data.jornada, 80);
  const diagnostico = cleanContactField(data.diagnostico, 100);
  const mensaje = cleanContactField(data.mensaje, 500);

  const parts = [
    `Hola, me gustaría recibir más información sobre cupos y matrículas ${siteConfig.admissionYear}.`,
    nombreApoderado ? `Apoderado/a: ${nombreApoderado}` : null,
    telefono ? `Teléfono: ${telefono}` : null,
    email ? `Correo: ${email}` : null,
    nombreNino ? `Niño/a: ${nombreNino}` : null,
    edadNino ? `Edad: ${edadNino}` : null,
    fechaNacimiento ? `Fecha de nacimiento: ${fechaNacimiento}` : null,
    comuna ? `Comuna: ${comuna}` : null,
    sede ? `Sede de preferencia: ${sede}` : null,
    jornada ? `Jornada preferida: ${jornada}` : null,
    diagnostico ? `Diagnóstico o evaluación previa: ${diagnostico}` : null,
    mensaje ? `Mensaje: ${mensaje}` : null,
  ];

  return parts.filter(Boolean).join("\n");
}

export function buildContactMailtoUrl(data: ContactMessageData) {
  // Alternativa para quien no usa WhatsApp: abre el cliente de correo con el
  // asunto y el cuerpo ya redactados a partir del formulario. Reutiliza el
  // mismo saneo de campos que el mensaje de WhatsApp.
  const subject = `Consulta de matrícula ${siteConfig.admissionYear}`;
  const body = buildContactWhatsAppMessage(data);

  return `${siteConfig.contact.email.href}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

function cleanContactField(value: string | undefined, maxLength: number) {
  if (!value) return "";

  const withoutControls = toWellFormed(value)
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return truncateByCodePoint(withoutControls, maxLength);
}

function truncateByCodePoint(value: string, maxLength: number) {
  return Array.from(value).slice(0, maxLength).join("");
}

function toWellFormed(value: string) {
  let result = "";

  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);

    if (code >= 0xd800 && code <= 0xdbff) {
      const nextCode = value.charCodeAt(index + 1);
      if (nextCode >= 0xdc00 && nextCode <= 0xdfff) {
        result += value[index] + value[index + 1];
        index += 1;
      } else {
        result += "�";
      }
    } else if (code >= 0xdc00 && code <= 0xdfff) {
      result += "�";
    } else {
      result += value[index];
    }
  }

  return result;
}

export function buildSchoolJsonLd() {
  const openingHours = [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:15",
      closes: "12:15",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "13:30",
      closes: "17:15",
    },
  ];

  const organization = {
    "@type": ["EducationalOrganization", "School"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: `${siteConfig.url}/og-image.jpg`,
    telephone: siteConfig.contact.phone.label,
    email: siteConfig.contact.email.label,
    sameAs: [siteConfig.social.instagram],
    priceRange: "Gratis ($0)",
    isAccessibleForFree: true,
    areaServed: [
      { "@type": "AdministrativeArea", name: "Conchalí" },
      { "@type": "AdministrativeArea", name: "Huechuraba" },
      { "@type": "AdministrativeArea", name: "Renca" },
      { "@type": "AdministrativeArea", name: "Recoleta" },
      { "@type": "AdministrativeArea", name: "Independencia" },
      { "@type": "AdministrativeArea", name: "Quilicura" },
      { "@type": "AdministrativeArea", name: "Santiago Norte" },
    ],
    subOrganization: siteConfig.contact.addresses.map((addr) => ({
      "@type": ["School", "LocalBusiness"],
      "@id": `${siteConfig.url}/#sede-${addr.id}`,
      name: `${siteConfig.name} - ${addr.name}`,
      description: `Sede ${addr.name} en Conchalí con RBD oficial ${addr.rbd}. Educación y fonoaudiología gratuita para niños de 3 a 5 años con TEL.`,
      identifier: {
        "@type": "PropertyValue",
        propertyID: "RBD MINEDUC",
        value: addr.rbd,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: addr.street,
        addressLocality: addr.locality,
        addressRegion: addr.region,
        addressCountry: addr.country,
        postalCode: addr.postalCode,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: addr.geo.latitude,
        longitude: addr.geo.longitude,
      },
      telephone: siteConfig.contact.phone.label,
      openingHoursSpecification: openingHours,
      priceRange: "Gratis ($0)",
      isAccessibleForFree: true,
      hasMap: addr.href,
    })),
  };

  const website = {
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.shortName,
    alternateName: siteConfig.name,
    inLanguage: "es-CL",
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organization, website] as const,
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ q: string; a: string } | { question: string; answer: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => {
      const question = "q" in faq ? faq.q : faq.question;
      const answer = "a" in faq ? faq.a : faq.answer;
      return {
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      };
    }),
  };
}

export function buildBreadcrumbsJsonLd(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.url.startsWith("/") ? item.url : `/${item.url}`}`,
    })),
  };
}
