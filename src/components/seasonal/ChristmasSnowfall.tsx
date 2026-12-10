"use client";

import { useEffect, useRef } from "react";

type SnowFlake = {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  windBase: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  opacity: number;
  layer: 0 | 1 | 2;
};

function createFlake(width: number, height: number, randomY: boolean): SnowFlake {
  const roll = Math.random();
  // Tres planos de profundidad para que la nevada se sienta real y orgánica
  const layer: 0 | 1 | 2 = roll < 0.5 ? 0 : roll < 0.85 ? 1 : 2;

  const radius =
    layer === 0
      ? 1.0 + Math.random() * 0.9
      : layer === 1
        ? 1.9 + Math.random() * 1.4
        : 3.2 + Math.random() * 1.9;

  const speedY =
    layer === 0
      ? 0.32 + Math.random() * 0.28
      : layer === 1
        ? 0.62 + Math.random() * 0.45
        : 1.05 + Math.random() * 0.55;

  const opacity =
    layer === 0
      ? 0.72 + Math.random() * 0.2
      : layer === 1
        ? 0.85 + Math.random() * 0.14
        : 0.92 + Math.random() * 0.08;

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -radius * 3 - Math.random() * 30,
    radius,
    speedY,
    windBase: (Math.random() - 0.35) * 0.22,
    swayAmp: layer === 0 ? 0.25 : layer === 1 ? 0.5 : 0.78,
    swaySpeed: 0.008 + Math.random() * 0.012,
    phase: Math.random() * Math.PI * 2,
    opacity,
    layer,
  };
}

/**
 * Nevada suave en Canvas con tres planos de profundidad y deriva natural.
 * Solo corre cuando el tema `navidad` está activo y el usuario no prefiere
 * movimiento reducido; se pausa automáticamente si la pestaña queda oculta.
 */
export default function ChristmasSnowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const isChristmasActive = () =>
      document.documentElement.dataset.navidad === "true";

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes: SnowFlake[] = [];
    let rafId: number | null = null;
    let tick = 0;

    const populate = () => {
      const targetCount = width < 640 ? 56 : width < 1024 ? 90 : 125;
      flakes = Array.from({ length: targetCount }, () =>
        createFlake(width, height, true),
      );
    };

    const renderFlakes = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const flake = flakes[i];
        flake.y += flake.speedY;
        flake.x +=
          flake.windBase +
          Math.sin(tick * flake.swaySpeed + flake.phase) * flake.swayAmp;

        if (flake.y > height + flake.radius * 3) {
          flakes[i] = createFlake(width, height, false);
          continue;
        }
        if (flake.x > width + 16) flake.x = -12;
        if (flake.x < -16) flake.x = width + 12;

        // Gradiente radial suave: centro blanco nieve con contorno apenas perceptible
        // para que se lea natural tanto sobre el cielo azul invernal como sobre papel claro.
        const r = flake.radius;
        const grad = ctx.createRadialGradient(
          flake.x,
          flake.y,
          0,
          flake.x,
          flake.y,
          r * 1.45,
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${flake.opacity})`);
        grad.addColorStop(0.58, `rgba(241, 248, 255, ${flake.opacity * 0.85})`);
        grad.addColorStop(1, "rgba(186, 218, 242, 0)");

        ctx.save();
        // Contorno celeste frío muy sutil para que cada copo se distinga de día y brille sobre fondos azules
        ctx.shadowColor = `rgba(21, 87, 153, ${flake.layer === 2 ? 0.34 : 0.24})`;
        ctx.shadowBlur = 3;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, r * 1.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      populate();
      if (isChristmasActive()) renderFlakes();
    };

    const drawFrame = () => {
      if (document.hidden || !isChristmasActive()) {
        rafId = null;
        return;
      }

      renderFlakes();
      rafId = window.requestAnimationFrame(drawFrame);
    };

    const start = () => {
      if (rafId !== null || document.hidden || !isChristmasActive()) return;
      rafId = window.requestAnimationFrame(drawFrame);
    };

    const stop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.clearRect(0, 0, width, height);
    };

    resize();
    start();

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        start();
      }
    };

    const observer = new MutationObserver(() => {
      if (isChristmasActive()) start();
      else stop();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-navidad"],
    });

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="christmas-snow-canvas pointer-events-none fixed inset-0 z-30"
    />
  );
}
