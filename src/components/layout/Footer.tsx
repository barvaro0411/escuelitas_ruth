import Image from "next/image";
import Link from "next/link";
import { Clock, Instagram, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site";
import ChristmasMode from "@/components/seasonal/ChristmasMode";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="bg-paper pt-4">
      <footer
        data-cta="footer"
        className="relative overflow-hidden rounded-t-[2.25rem] bg-primary-dark text-white sm:rounded-t-[3rem]"
      >
        <div
          className="footer-accent-bar h-2 w-full bg-gradient-to-r from-sky-bright via-action to-sky-bright"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 lg:px-8">
          <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Marca */}
            <div className="space-y-4">
              <Link href="/" className="group flex items-center gap-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[#fffdf5] ring-2 ring-action">
                  <Image
                    src="/logo.jpg"
                    alt="Escuela de Lenguaje Ruth Logo"
                    fill
                    sizes="48px"
                    className="scale-[1.12] object-cover"
                  />
                </div>
                <div>
                  <span className="block font-display text-xl font-bold leading-tight text-white">
                    Escuelitas Ruth
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-accent-on-dark">
                    Conchalí · MINEDUC
                  </span>
                </div>
              </Link>
              <p className="max-w-xs text-sm leading-relaxed text-white/85">
                Especialistas en el desarrollo del lenguaje y la comunicación
                infantil. Educación 100% gratuita de 3 a 5 años 11 meses.
              </p>
              <p className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold tracking-wide text-accent-on-dark">
                {siteConfig.contact.addresses
                  .map((addr) => `RBD ${addr.rbd}`)
                  .join(" · ")}
              </p>
              <ChristmasMode>
                <p className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/35 bg-[#14532d] px-3 py-1 text-xs font-extrabold text-accent-on-dark">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>¡Feliz Navidad y próspero 2027!</span>
                </p>
              </ChristmasMode>
              <div className="pt-1">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visitar perfil de Instagram de Escuelitas Ruth"
                  className="btn-instagram inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  <Instagram size={16} className="shrink-0 text-pink-300" />
                  <span>@escuelitasruthoficial_</span>
                </a>
              </div>
            </div>

            {/* Navegación */}
            <div>
              <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-[0.12em] text-accent-on-dark">
                Navegación
              </h4>
              <ul className="space-y-2.5">
                {[
                  { name: "Inicio", href: "/" },
                  { name: "Nosotros", href: "/nosotros" },
                  { name: "Programa Educativo", href: "/programa-educativo" },
                  {
                    name: "Matrículas 2027",
                    href: "/matriculas-2027-conchali",
                  },
                  { name: "Admisión", href: "/admision" },
                  { name: "Sedes", href: "/sedes" },
                  { name: "Vida Escolar", href: "/vida-escolar" },
                  { name: "Recursos para familias", href: "/familias" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm font-semibold text-white/85 transition-colors hover:text-accent-on-dark"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Información */}
            <div>
              <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-[0.12em] text-accent-on-dark">
                Información
              </h4>
              <ul className="space-y-2.5">
                {[
                  {
                    name: "Preguntas Frecuentes",
                    href: "/preguntas-frecuentes",
                  },
                  {
                    name: "¿Qué es el TEL?",
                    href: "/trastorno-especifico-lenguaje",
                  },
                  {
                    name: "Requisitos de Matrícula",
                    href: "/admision#requisitos",
                  },
                  { name: "Contacto", href: "/contacto" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm font-semibold text-white/85 transition-colors hover:text-accent-on-dark"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contacto */}
            <div>
              <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-[0.12em] text-accent-on-dark">
                Contacto y sedes
              </h4>
              <ul className="space-y-3.5">
                {siteConfig.contact.addresses.map((addr) => (
                  <li key={addr.id} className="flex items-start gap-2.5">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-accent-on-dark"
                    />
                    <div>
                      <p className="mb-0.5 text-xs font-bold text-white/70">
                        {addr.name}
                      </p>
                      <a
                        href={addr.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-white/90 transition-colors hover:text-accent-on-dark"
                      >
                        {addr.label}
                      </a>
                    </div>
                  </li>
                ))}
                <li className="flex items-center gap-2.5">
                  <Phone size={16} className="shrink-0 text-accent-on-dark" />
                  <a
                    href={siteConfig.contact.phone.href}
                    className="text-sm font-semibold text-white/90 transition-colors hover:text-accent-on-dark"
                  >
                    {siteConfig.contact.phone.label}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail size={16} className="shrink-0 text-accent-on-dark" />
                  <a
                    href={siteConfig.contact.email.href}
                    className="text-sm font-semibold text-white/90 transition-colors hover:text-accent-on-dark"
                  >
                    {siteConfig.contact.email.label}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock
                    size={16}
                    className="mt-0.5 shrink-0 text-accent-on-dark"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold leading-relaxed text-white/80">
                    {siteConfig.contact.hours}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 sm:flex-row">
            <p className="text-xs font-semibold text-white/75">
              © {currentYear} Escuela de Lenguaje Ruth · Conchalí, Chile. Todos
              los derechos reservados.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacidad"
                className="text-xs font-semibold text-white/75 transition-colors hover:text-white"
              >
                Privacidad
              </Link>
              <Link
                href="/terminos"
                className="text-xs font-semibold text-white/75 transition-colors hover:text-white"
              >
                Términos
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
