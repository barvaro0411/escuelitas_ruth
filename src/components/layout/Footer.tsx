import Image from "next/image";
import Link from "next/link";
import { Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";
import ChristmasMode from "@/components/seasonal/ChristmasMode";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      data-cta="footer"
      className="border-t border-white/10 bg-[#0e2a47] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-white/10">
                <Image
                  src="/icon-512.png"
                  alt="Escuela de Lenguaje Ruth Logo"
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </div>
              <div>
                <span className="block font-display text-lg font-bold leading-tight text-white">
                  Escuelitas Ruth
                </span>
                <span className="text-xs font-medium text-white/70">
                  Conchalí · MINEDUC
                </span>
              </div>
            </Link>

            <p className="max-w-xs text-sm leading-relaxed text-white/80">
              Especialistas en desarrollo del lenguaje y comunicación infantil.
              Educación 100% gratuita de 3 a 5 años 11 meses.
            </p>

            <p className="text-xs font-semibold tracking-wide text-accent-on-dark">
              {siteConfig.contact.addresses
                .map((addr) => `RBD ${addr.rbd}`)
                .join(" · ")}
            </p>

            <ChristmasMode>
              <p className="text-xs leading-relaxed text-white/75">
                Felices fiestas y un excelente 2027 les desea nuestra comunidad
                educativa.
              </p>
            </ChristmasMode>

            <div className="pt-1">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visitar perfil de Instagram de Escuelitas Ruth"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10 cursor-pointer"
              >
                <Instagram size={15} className="shrink-0" aria-hidden="true" />
                <span>@escuelitasruthoficial_</span>
              </a>
            </div>
          </div>

          {/* Navegación */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
              Navegación
            </h4>
            <ul className="space-y-2.5">
              {[
                { name: "Inicio", href: "/" },
                { name: "Nosotros", href: "/nosotros" },
                { name: "Programa Educativo", href: "/programa-educativo" },
                { name: "Matrículas 2027", href: "/matriculas-2027-conchali" },
                { name: "Admisión", href: "/admision" },
                { name: "Sedes", href: "/sedes" },
                { name: "Vida Escolar", href: "/vida-escolar" },
                { name: "Recursos para familias", href: "/familias" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Información */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
              Información
            </h4>
            <ul className="space-y-2.5">
              {[
                { name: "Preguntas Frecuentes", href: "/preguntas-frecuentes" },
                { name: "¿Qué es el TEL?", href: "/trastorno-especifico-lenguaje" },
                { name: "Requisitos de Matrícula", href: "/admision#requisitos" },
                { name: "Contacto", href: "/contacto" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
              Contacto y sedes
            </h4>
            <ul className="space-y-3.5">
              {siteConfig.contact.addresses.map((addr) => (
                <li key={addr.id} className="flex items-start gap-2.5">
                  <MapPin
                    size={15}
                    className="mt-1 shrink-0 text-accent-on-dark"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-white/60">
                      {addr.name}
                    </p>
                    <a
                      href={addr.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white/85 transition-colors hover:text-white"
                    >
                      {addr.label}
                    </a>
                  </div>
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <Phone
                  size={15}
                  className="shrink-0 text-accent-on-dark"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.phone.href}
                  className="text-sm text-white/85 transition-colors hover:text-white"
                >
                  {siteConfig.contact.phone.label}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  size={15}
                  className="shrink-0 text-accent-on-dark"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.email.href}
                  className="text-sm text-white/85 transition-colors hover:text-white"
                >
                  {siteConfig.contact.email.label}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  size={15}
                  className="mt-0.5 shrink-0 text-accent-on-dark"
                  aria-hidden="true"
                />
                <span className="text-xs leading-relaxed text-white/75">
                  {siteConfig.contact.hours}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/65">
            © {currentYear} Escuela de Lenguaje Ruth · Conchalí, Chile. Todos
            los derechos reservados.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacidad"
              className="text-xs text-white/65 transition-colors hover:text-white"
            >
              Privacidad
            </Link>
            <Link
              href="/terminos"
              className="text-xs text-white/65 transition-colors hover:text-white"
            >
              Términos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
