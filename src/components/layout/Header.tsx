"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram, Menu, MessageCircle, PhoneCall, X } from "lucide-react";
import { createWhatsAppUrl, siteConfig } from "@/lib/site";
import FiestasPatriasBanner from "@/components/seasonal/FiestasPatriasBanner";
import FiestasPatriasMode from "@/components/seasonal/FiestasPatriasMode";

const desktopNavigation = [
  { name: "Inicio", href: "/" },
  { name: "Matrícula", href: "/matriculas-2027-conchali" },
  { name: "Niveles", href: "/programa-educativo#niveles" },
  { name: "Sedes", href: "/sedes" },
  { name: "Vida Escolar", href: "/vida-escolar" },
  { name: "Contacto", href: "/contacto" },
];

const mobileNavigation = [
  { name: "Inicio", href: "/" },
  { name: "Matrícula", href: "/matriculas-2027-conchali" },
  { name: "Niveles", href: "/programa-educativo#niveles" },
  { name: "Sedes", href: "/sedes" },
  { name: "Vida Escolar", href: "/vida-escolar" },
  { name: "Familias", href: "/familias" },
  { name: "Nosotros", href: "/nosotros" },
  { name: "Contacto", href: "/contacto" },
];

const headerWhatsAppUrl = createWhatsAppUrl({ source: "header" });

function isActiveRoute(pathname: string, href: string) {
  const routePath = href.split("#")[0];
  if (routePath === "/") return pathname === "/";
  return pathname.startsWith(routePath);
}

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [mobileMenuOpen]);

  return (
    <header data-cta="cabecera" className="fixed inset-x-0 top-0 z-50">
      <FiestasPatriasMode>
        <FiestasPatriasBanner />
      </FiestasPatriasMode>

      <nav
        aria-label="Navegación principal"
        className={`border-b transition-[background-color,box-shadow,border-color] duration-200 ${
          scrolled
            ? "border-border bg-white/96 shadow-[0_6px_20px_-14px_rgba(12,45,72,0.18)] backdrop-blur-md"
            : "border-border/80 bg-white/95 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3"
            aria-label="Ir al inicio de Escuela de Lenguaje Ruth"
          >
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full sm:h-11 sm:w-11">
              <Image
                src="/icon-512.png"
                alt="Logo Escuela de Lenguaje Ruth"
                fill
                sizes="44px"
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                Escuelitas Ruth
              </span>
              <span className="text-[11px] font-medium text-muted">
                Escuela de Lenguaje · Conchalí
              </span>
            </div>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {desktopNavigation.map((item) => {
              const active = isActiveRoute(pathname, item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-surface-sunk font-semibold text-primary"
                      : "text-ink/80 hover:bg-surface-sunk/60 hover:text-primary"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            <div className="mx-2 h-5 w-px bg-border" aria-hidden="true" />

            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram oficial de Escuelitas Ruth"
              title="Instagram @escuelitasruthoficial_"
              className="btn-instagram inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-muted cursor-pointer"
            >
              <Instagram size={16} aria-hidden="true" />
            </a>

            <a
              href={headerWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir WhatsApp para consultar disponibilidad 2027"
              className="btn-primary-glow ml-1.5 inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-[#10457a] cursor-pointer"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>Consultar cupos</span>
            </a>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-ink transition-colors hover:bg-surface-sunk hover:text-primary lg:hidden cursor-pointer"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-controls="mobile-navigation"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-16 -z-10 bg-primary-dark/30 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        id="mobile-navigation"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
        className={`border-b border-border bg-white shadow-lg transition-all duration-200 ease-out lg:hidden ${
          mobileMenuOpen
            ? "max-h-[calc(100dvh-4rem)] overflow-y-auto opacity-100"
            : "pointer-events-none max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl space-y-3 px-4 pb-6 pt-4">
          <p className="text-xs font-semibold text-primary">
            Matrícula 2027 · Conchalí · 100% Gratuita
          </p>

          <div className="grid grid-cols-2 gap-1.5">
            {mobileNavigation.map((item) => {
              const active = isActiveRoute(pathname, item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-surface-sunk font-semibold text-primary"
                      : "text-ink/85 hover:bg-surface-sunk/60 hover:text-primary"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          <a
            href={headerWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Abrir WhatsApp para consultar disponibilidad 2027"
            className="btn-action-glow flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-action px-5 py-3 text-sm font-bold text-action-ink hover:bg-action-hover"
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>Consultar disponibilidad por WhatsApp</span>
          </a>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <a
              href={siteConfig.contact.phone.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
            >
              <PhoneCall size={15} aria-hidden="true" />
              <span>Llamar: {siteConfig.contact.phone.label}</span>
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Instagram de Escuelitas Ruth"
              className="btn-instagram flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-muted"
            >
              <Instagram size={15} aria-hidden="true" />
              <span>@escuelitasruthoficial_</span>
            </a>
          </div>

          <p className="pt-1 text-center text-xs text-muted">
            {siteConfig.contact.hours}
          </p>
        </div>
      </div>
    </header>
  );
}
