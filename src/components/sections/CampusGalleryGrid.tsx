"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { CampusGalleryImage } from "@/content/school-data";

export default function CampusGalleryGrid({
  images,
  campusName,
}: {
  images: readonly CampusGalleryImage[];
  campusName: string;
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const selected = selectedIndex === null ? null : images[selectedIndex];

  const close = useCallback(() => {
    setSelectedIndex(null);
    requestAnimationFrame(() => openerRef.current?.focus());
  }, []);

  const showPrevious = useCallback(
    () =>
      setSelectedIndex((index) =>
        index === null ? null : (index - 1 + images.length) % images.length,
      ),
    [images.length],
  );

  const showNext = useCallback(
    () =>
      setSelectedIndex((index) =>
        index === null ? null : (index + 1) % images.length,
      ),
    [images.length],
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft" && images.length > 1) showPrevious();
      if (event.key === "ArrowRight" && images.length > 1) showNext();
      if (event.key === "Tab" && dialogRef.current) {
        const controls = [
          ...dialogRef.current.querySelectorAll<HTMLElement>(
            "button:not([disabled]), a[href]",
          ),
        ];
        const first = controls[0];
        const last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [close, images.length, selectedIndex, showNext, showPrevious]);

  if (images.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={(event) => {
              openerRef.current = event.currentTarget;
              setSelectedIndex(index);
            }}
            aria-label={`Ampliar fotografía de ${campusName}: ${image.title}`}
            className="group overflow-hidden rounded-2xl border-2 border-border bg-surface p-1.5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-sky-bright hover:shadow-md cursor-pointer"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-sunk">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 20vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-paper/95 px-2.5 py-0.5 text-[11px] font-extrabold text-ink shadow-xs transition-colors group-hover:bg-action"
                aria-hidden="true"
              >
                <Expand className="h-3 w-3" />
                <span className="hidden sm:inline">Ver</span>
              </span>
            </div>
            <p className="px-1.5 pb-1 pt-2 text-xs font-extrabold text-ink transition-colors group-hover:text-primary">
              {image.title}
            </p>
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-primary-dark/95 p-3 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${campusName}: ${selected.title}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div
            ref={dialogRef}
            className="relative flex h-full w-full max-w-5xl flex-col"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={close}
              className="mb-3 ml-auto flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface text-primary-dark transition-colors hover:bg-action"
              aria-label="Cerrar fotografía"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-3xl bg-black/30">
              <Image
                src={selected.src}
                alt={selected.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 text-white">
              <div>
                <p className="font-display text-lg font-bold">
                  {selected.title}
                </p>
                <p className="text-xs font-semibold text-white/80">
                  {campusName} · Foto {(selectedIndex ?? 0) + 1} de{" "}
                  {images.length}
                </p>
              </div>
              {images.length > 1 && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={showPrevious}
                    className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-white/10 transition-colors hover:bg-white/20"
                    aria-label="Fotografía anterior"
                  >
                    <ChevronLeft aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-white/10 transition-colors hover:bg-white/20"
                    aria-label="Fotografía siguiente"
                  >
                    <ChevronRight aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
