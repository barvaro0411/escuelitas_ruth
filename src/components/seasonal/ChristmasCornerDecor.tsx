export default function ChristmasCornerDecor() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 140 140"
      className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 sm:h-34 sm:w-34"
    >
      {/* Halo dorado suave */}
      <circle cx="96" cy="44" r="46" fill="#fef9dc" opacity="0.95" />
      {/* Hojas de acebo ilustradas */}
      <path
        d="M94 42c-16-4-28 4-36 16 14 2 26-2 36-16Z"
        fill="#15803d"
        stroke="#14532d"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M98 46c4 16-2 29-14 39-3-14 0-27 14-39Z"
        fill="#16a34a"
        stroke="#14532d"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M98 40c8-12 20-16 32-12-8 10-18 16-32 12Z"
        fill="#15803d"
        stroke="#14532d"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Frutos rojos de acebo */}
      <circle
        cx="95"
        cy="43"
        r="5.5"
        fill="#dc2626"
        stroke="#991b1b"
        strokeWidth="1.4"
      />
      <circle
        cx="104"
        cy="49"
        r="5"
        fill="#ef4444"
        stroke="#991b1b"
        strokeWidth="1.4"
      />
      <circle
        cx="89"
        cy="51"
        r="4.5"
        fill="#dc2626"
        stroke="#991b1b"
        strokeWidth="1.4"
      />
      <circle cx="93.5" cy="41.5" r="1.4" fill="#ffffff" opacity="0.8" />
      <circle cx="102.5" cy="47.5" r="1.3" fill="#ffffff" opacity="0.8" />
      {/* Estrellita navideña dorada */}
      <path
        d="M66 24 L68.2 29.4 L74 29.8 L69.5 33.6 L70.9 39.2 L66 36.1 L61.1 39.2 L62.5 33.6 L58 29.8 L63.8 29.4 Z"
        fill="#facc15"
        stroke="#ca8a04"
        strokeWidth="1.1"
      />
    </svg>
  );
}
