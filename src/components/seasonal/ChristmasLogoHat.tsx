export default function ChristmasLogoHat() {
  return (
    <svg
      viewBox="0 0 44 36"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute -left-2 -top-2.5 z-10 h-7 w-7 -rotate-12 drop-shadow-[0_1px_1px_rgba(15,41,66,0.28)]"
    >
      {/* Gorro rojo de Navidad */}
      <path
        d="M6 25C8 12 18 4 31 7c4 1 7 4 8 8-6-2-11-1-15 3 2 2 3 5 3 7H6Z"
        fill="#dc2626"
        stroke="#991b1b"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Sombra sutil */}
      <path
        d="M12 22c3-7 10-12 19-11"
        stroke="#fca5a5"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Borde blanco esponjoso */}
      <rect
        x="3.5"
        y="22.5"
        width="26"
        height="7.5"
        rx="3.75"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.4"
      />
      {/* Pompón */}
      <circle
        cx="38"
        cy="15.5"
        r="4.2"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.3"
      />
    </svg>
  );
}
