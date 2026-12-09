"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram, Menu, MessageCircle, PhoneCall, X } from "lucide-react";
import { createWhatsAppUrl, siteConfig } from "@/lib/site";
import FiestasPatriasBanner from "@/components/seasonal/FiestasPatriasBanner";
import FiestasPatriasMode from "@/components/seasonal/FiestasPatriasMode";
import ChristmasBanner from "@/components/seasonal/ChristmasBanner";
import ChristmasLogoHat from "@/components/seasonal/ChristmasLogoHat";
import ChristmasMode from "@/components/seasonal/ChristmasMode";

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
    const handleScroll = () => setScrolled(window.scrollY > 16);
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
      <ChristmasMode>
        <ChristmasBanner />
      </ChristmasMode>

      <div className="mx-auto max-w-7xl px-3 pt-2.5 sm:px-6 lg:px-8">
        <nav
          aria-label="Navegación principal"
          className={`flex items-center justify-between gap-3 rounded-full border-2 px-3 py-2 transition-[background-color,border-color,box-shadow] duration-250 sm:px-4 ${
            scrolled
              ? "border-border bg-surface/95 shadow-[0_12px_28px_-14px_rgba(12,74,110,0.22)] backdrop-blur-md"
              : "border-border/80 bg-paper/92 shadow-[0_6px_20px_-12px_rgba(12,74,110,0.12)] backdrop-blur-md"
          }`}
        >
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 pl-0.5"
            aria-label="Ir al inicio de Escuela de Lenguaje Ruth"
          >
            <div className="relative h-10 w-10 shrink-0 sm:h-11 sm:w-11">
              <ChristmasMode>
                <ChristmasLogoHat />
              </ChristmasMode>
              <div className="relative h-full w-full overflow-hidden rounded-full bg-paper ring-2 ring-sky-bright transition-transform duration-200 group-hover:scale-105">
                <Image
                  src="/icon-512.png"
                  alt="Logo Escuela de Lenguaje Ruth"
                  fill
                  sizes="44px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                Escuelitas Ruth
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.11em] text-primary lg:hidden xl:block">
                Escuela de Lenguaje Gratuita
              </span>
            </div>
          </Link>

          <div className="hidden items-center gap-1 lg:flex xl:gap-1.5">
            {desktopNavigation.map((item) => {
              const active = isActiveRoute(pathname, item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-bold transition-colors xl:px-3.5 xl:text-sm ${
                    active
                      ? "bg-surface-sunk text-primary ring-1 ring-border"
                      : "text-muted hover:bg-surface-sunk/70 hover:text-primary"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram oficial de Escuelitas Ruth"
              title="Visitar Instagram oficial @escuelitasruthoficial_"
              className="btn-instagram ml-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-border bg-surface text-pink-600 cursor-pointer xl:ml-1.5 xl:h-10 xl:w-10"
            >
              <Instagram size={16} aria-hidden="true" />
            </a>

            <a
              href={headerWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir WhatsApp para consultar disponibilidad 2027"
              className="btn-action-glow ml-1 inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-action px-3.5 py-2 text-xs font-extrabold text-action-ink hover:bg-action-hover cursor-pointer xl:ml-1.5 xl:px-4.5 xl:text-sm"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>Consultar cupos</span>
            </a>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-border bg-surface text-ink transition-colors hover:border-primary hover:bg-surface-sunk hover:text-primary lg:hidden cursor-pointer"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-controls="mobile-navigation"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </div>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-[4.5rem] -z-10 bg-primary-dark/35 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        id="mobile-navigation"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
        className={`mx-3 mt-2 overflow-hidden rounded-3xl border-2 border-border bg-paper/98 shadow-xl backdrop-blur-md transition-all duration-250 ease-out sm:mx-6 lg:hidden ${
          mobileMenuOpen
            ? "max-h-[calc(100dvh-5.5rem)] overflow-y-auto opacity-100"
            : "pointer-events-none max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="space-y-1.5 p-4 pb-5">
          <p className="inline-flex items-center rounded-full bg-surface-warm px-3 py-1 text-xs font-extrabold text-ink">
            Cupos 2027 · Conchalí · 100% Gratuita
          </p>

          <div className="grid grid-cols-2 gap-1.5 pt-1">
            {mobileNavigation.map((item) => {
              const active = isActiveRoute(pathname, item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-2xl px-3.5 py-2.5 text-sm font-bold transition-colors ${
                    active
                      ? "bg-surface-sunk text-primary ring-1 ring-border"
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
            className="btn-action-glow mt-3 flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-action px-5 py-3.5 text-base font-extrabold text-action-ink hover:bg-action-hover"
          >
            <MessageCircle size={19} aria-hidden="true" />
            Consultar disponibilidad por WhatsApp
          </a>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <a
              href={siteConfig.contact.phone.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-11 items-center justify-center gap-2 rounded-2xl border-2 border-border bg-surface px-4 py-2 text-xs font-extrabold text-primary transition-colors hover:border-primary hover:bg-surface-sunk"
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
              className="btn-instagram flex min-h-11 items-center justify-center gap-2 rounded-2xl border-2 border-border bg-surface px-4 py-2 text-xs font-extrabold text-muted"
            >
              <Instagram
                size={15}
                className="text-pink-600"
                aria-hidden="true"
              />
              <span>@escuelitasruthoficial_</span>
            </a>
          </div>

          <p className="pt-2 text-center text-xs font-semibold text-muted">
            {siteConfig.contact.hours}
          </p>
        </div>
      </div>
    </header>
  );
}
