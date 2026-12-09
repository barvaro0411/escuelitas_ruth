import type { CSSProperties } from "react";

type FlakeKind = "snowflake" | "star" | "dot";

type FallingFlake = {
  kind: FlakeKind;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  rotation: number;
  opacity: number;
  desktopOnly?: boolean;
};

const flakes: FallingFlake[] = [
  {
    kind: "snowflake",
    left: 2,
    size: 14,
    duration: 15.5,
    delay: -2,
    drift: 6,
    rotation: 120,
    opacity: 0.56,
  },
  {
    kind: "star",
    left: 5,
    size: 11,
    duration: 13.8,
    delay: -7,
    drift: -4,
    rotation: 90,
    opacity: 0.48,
  },
  {
    kind: "snowflake",
    left: 24,
    size: 14,
    duration: 16.5,
    delay: -4,
    drift: 16,
    rotation: -110,
    opacity: 0.56,
    desktopOnly: true,
  },
  {
    kind: "dot",
    left: 33,
    size: 8,
    duration: 12.2,
    delay: -9,
    drift: -14,
    rotation: 45,
    opacity: 0.5,
    desktopOnly: true,
  },
  {
    kind: "snowflake",
    left: 44,
    size: 17,
    duration: 17.2,
    delay: -1,
    drift: 26,
    rotation: 140,
    opacity: 0.58,
    desktopOnly: true,
  },
  {
    kind: "star",
    left: 55,
    size: 13,
    duration: 14.4,
    delay: -10,
    drift: -20,
    rotation: -95,
    opacity: 0.54,
    desktopOnly: true,
  },
  {
    kind: "snowflake",
    left: 65,
    size: 15,
    duration: 15.8,
    delay: -5.5,
    drift: 18,
    rotation: 105,
    opacity: 0.6,
    desktopOnly: true,
  },
  {
    kind: "dot",
    left: 74,
    size: 9,
    duration: 13,
    delay: -3,
    drift: -15,
    rotation: 60,
    opacity: 0.48,
    desktopOnly: true,
  },
  {
    kind: "snowflake",
    left: 91,
    size: 14,
    duration: 16.2,
    delay: -8.5,
    drift: -6,
    rotation: -125,
    opacity: 0.56,
  },
  {
    kind: "star",
    left: 95,
    size: 12,
    duration: 14.8,
    delay: -1.5,
    drift: -5,
    rotation: 110,
    opacity: 0.5,
  },
  {
    kind: "snowflake",
    left: 19,
    size: 12,
    duration: 18,
    delay: -12,
    drift: 14,
    rotation: 90,
    opacity: 0.45,
    desktopOnly: true,
  },
  {
    kind: "snowflake",
    left: 78,
    size: 13,
    duration: 17.5,
    delay: -11,
    drift: 20,
    rotation: -85,
    opacity: 0.48,
    desktopOnly: true,
  },
];

function SnowflakeGlyph() {
  return (
    <svg viewBox="0 0 28 28" fill="none" focusable="false">
      <g
        stroke="#0284c7"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 2.5v23M2.5 14h23M5.9 5.9l16.2 16.2M22.1 5.9 5.9 22.1" />
        <path d="m11.2 5.4 2.8 2.4 2.8-2.4M11.2 22.6l2.8-2.4 2.8 2.4M5.4 11.2 7.8 14l-2.4 2.8M22.6 11.2 20.2 14l2.4 2.8" />
      </g>
      <circle cx="14" cy="14" r="2.2" fill="#ffffff" stroke="#38bdf8" strokeWidth="1" />
    </svg>
  );
}

function StarGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" focusable="false">
      <path
        d="M12 2.2 14.5 8.8 21.4 9.2 16 13.7 17.7 20.5 12 16.7 6.3 20.5 8 13.7 2.6 9.2 9.5 8.8 12 2.2Z"
        fill="#facc15"
        stroke="#ca8a04"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FrostDotGlyph() {
  return (
    <svg viewBox="0 0 16 16" fill="none" focusable="false">
      <circle
        cx="8"
        cy="8"
        r="5.5"
        fill="#e0f2fe"
        stroke="#38bdf8"
        strokeWidth="1.4"
      />
      <circle cx="6.2" cy="6.2" r="1.5" fill="#ffffff" />
    </svg>
  );
}

export default function ChristmasFallingSnow() {
  return (
    <div className="christmas-falling-decorations" aria-hidden="true">
      {flakes.map((flake, index) => {
        const style = {
          left: `${flake.left}%`,
          width: `${flake.size}px`,
          height: `${flake.size}px`,
          "--snow-duration": `${flake.duration}s`,
          "--snow-delay": `${flake.delay}s`,
          "--snow-drift": `${flake.drift}px`,
          "--snow-mid-drift": `${flake.drift * 0.45}px`,
          "--snow-rotation": `${flake.rotation}deg`,
          "--snow-mid-rotation": `${flake.rotation * 0.5}deg`,
          "--snow-opacity": flake.opacity,
        } as CSSProperties;

        return (
          <span
            className={`christmas-falling-item${flake.desktopOnly ? " christmas-falling-desktop" : ""}`}
            style={style}
            key={`${flake.kind}-${index}`}
          >
            {flake.kind === "snowflake" && <SnowflakeGlyph />}
            {flake.kind === "star" && <StarGlyph />}
            {flake.kind === "dot" && <FrostDotGlyph />}
          </span>
        );
      })}
    </div>
  );
}
