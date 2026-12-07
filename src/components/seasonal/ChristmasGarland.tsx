import type { CSSProperties } from "react";

type LightNode = {
  x: number;
  y: number;
  color: string;
  glow: string;
  delay: number;
  kind: "bulb" | "ornament" | "star";
};

const nodes: LightNode[] = [
  { x: 48, y: 20, color: "#facc15", glow: "rgba(250, 204, 21, 0.85)", delay: 0, kind: "bulb" },
  { x: 132, y: 34, color: "#dc2626", glow: "rgba(220, 38, 38, 0.75)", delay: 0.45, kind: "ornament" },
  { x: 218, y: 36, color: "#38bdf8", glow: "rgba(56, 189, 248, 0.8)", delay: 0.9, kind: "bulb" },
  { x: 304, y: 26, color: "#fde047", glow: "rgba(253, 224, 71, 0.9)", delay: 1.35, kind: "star" },
  { x: 392, y: 18, color: "#dc2626", glow: "rgba(220, 38, 38, 0.75)", delay: 0.3, kind: "bulb" },
  { x: 478, y: 32, color: "#facc15", glow: "rgba(250, 204, 21, 0.85)", delay: 1.1, kind: "ornament" },
  { x: 564, y: 36, color: "#38bdf8", glow: "rgba(56, 189, 248, 0.8)", delay: 0.65, kind: "bulb" },
  { x: 652, y: 27, color: "#dc2626", glow: "rgba(220, 38, 38, 0.75)", delay: 1.5, kind: "bulb" },
  { x: 720, y: 19, color: "#fde047", glow: "rgba(253, 224, 71, 0.9)", delay: 0.2, kind: "star" },
  { x: 808, y: 31, color: "#dc2626", glow: "rgba(220, 38, 38, 0.75)", delay: 0.8, kind: "ornament" },
  { x: 896, y: 36, color: "#38bdf8", glow: "rgba(56, 189, 248, 0.8)", delay: 1.25, kind: "bulb" },
  { x: 984, y: 27, color: "#facc15", glow: "rgba(250, 204, 21, 0.85)", delay: 0.55, kind: "bulb" },
  { x: 1068, y: 19, color: "#dc2626", glow: "rgba(220, 38, 38, 0.75)", delay: 1.05, kind: "bulb" },
  { x: 1154, y: 33, color: "#fde047", glow: "rgba(253, 224, 71, 0.9)", delay: 0.4, kind: "star" },
  { x: 1242, y: 36, color: "#38bdf8", glow: "rgba(56, 189, 248, 0.8)", delay: 1.4, kind: "bulb" },
  { x: 1326, y: 28, color: "#dc2626", glow: "rgba(220, 38, 38, 0.75)", delay: 0.7, kind: "ornament" },
  { x: 1400, y: 18, color: "#facc15", glow: "rgba(250, 204, 21, 0.85)", delay: 0.15, kind: "bulb" },
];

export default function ChristmasGarland({
  className = "",
  svgClassName = "h-12 sm:h-14 w-full",
}: {
  className?: string;
  svgClassName?: string;
}) {
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 68"
        className={svgClassName}
        preserveAspectRatio="xMidYMin slice"
      >
        {/* Guirnalda de pino suave */}
        <path
          d="M0 10 Q180 54 360 16 T720 18 T1080 18 T1440 12"
          fill="none"
          stroke="#15803d"
          strokeWidth="7"
          strokeLinecap="round"
          opacity="0.24"
        />
        <path
          d="M0 10 Q180 54 360 16 T720 18 T1080 18 T1440 12"
          fill="none"
          stroke="#14532d"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Hilo dorado fino */}
        <path
          d="M0 13 Q180 57 360 19 T720 21 T1080 21 T1440 15"
          fill="none"
          stroke="#eab308"
          strokeWidth="1.2"
          strokeDasharray="4 6"
          opacity="0.72"
        />

        {nodes.map((node, index) => {
          const style = {
            animationDelay: `${node.delay}s`,
            "--bulb-glow": node.glow,
          } as CSSProperties;

          if (node.kind === "ornament") {
            return (
              <g
                key={index}
                className="christmas-ornament-sway"
                style={{ animationDelay: `${node.delay}s` }}
              >
                <line
                  x1={node.x}
                  y1={node.y - 4}
                  x2={node.x}
                  y2={node.y + 4}
                  stroke="#ca8a04"
                  strokeWidth="1.5"
                />
                <rect
                  x={node.x - 3}
                  y={node.y + 2}
                  width="6"
                  height="3.5"
                  rx="1"
                  fill="#eab308"
                />
                <circle
                  cx={node.x}
                  cy={node.y + 12}
                  r="7.5"
                  fill={node.color}
                  stroke="#ffffff"
                  strokeWidth="1.4"
                />
                <circle
                  cx={node.x - 2.4}
                  cy={node.y + 9.5}
                  r="2.1"
                  fill="#ffffff"
                  opacity="0.65"
                />
              </g>
            );
          }

          if (node.kind === "star") {
            return (
              <g key={index} className="christmas-bulb" style={style}>
                <line
                  x1={node.x}
                  y1={node.y - 4}
                  x2={node.x}
                  y2={node.y + 5}
                  stroke="#ca8a04"
                  strokeWidth="1.4"
                />
                <path
                  d={`M${node.x} ${node.y + 3} L${node.x + 2.5} ${node.y + 9} L${node.x + 8.6} ${node.y + 9.4} L${node.x + 3.8} ${node.y + 13.4} L${node.x + 5.4} ${node.y + 19.4} L${node.x} ${node.y + 15.8} L${node.x - 5.4} ${node.y + 19.4} L${node.x - 3.8} ${node.y + 13.4} L${node.x - 8.6} ${node.y + 9.4} L${node.x - 2.5} ${node.y + 9} Z`}
                  fill={node.color}
                  stroke="#ca8a04"
                  strokeWidth="1"
                />
              </g>
            );
          }

          return (
            <g key={index} className="christmas-bulb" style={style}>
              <rect
                x={node.x - 2.2}
                y={node.y - 1}
                width="4.4"
                height="4.2"
                rx="1.1"
                fill="#14532d"
              />
              <ellipse
                cx={node.x}
                cy={node.y + 8.5}
                rx="4.6"
                ry="6.5"
                fill={node.color}
                stroke="#ffffff"
                strokeWidth="1"
              />
              <ellipse
                cx={node.x - 1.4}
                cy={node.y + 6.5}
                rx="1.2"
                ry="2.1"
                fill="#ffffff"
                opacity="0.72"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
