import { useId } from "react";
import { hasPencilBox, pencilViews, type PencilFocus } from "@/lib/pencil-views";

// The same specimen and close-up targets, available before the WebGL bundle loads
// and on devices that cannot start a WebGL context.
export function PencilIllustration({ focus }: { focus: PencilFocus }) {
  const id = useId();
  const fill = (name: string) => `url(#${id}-${name})`;
  const view = pencilViews[focus];

  return (
    <svg aria-hidden="true" viewBox="-7.35 -3.36 14.7 6.72" className="specimen-illustration">
      <defs>
        <linearGradient id={`${id}-paint`} x2="0%" y2="100%">
          <stop stopColor="#ffdc71" />
          <stop offset=".26" stopColor="#ffbd36" />
          <stop offset=".29" stopColor="#fbb52e" />
          <stop offset=".7" stopColor="#e79b20" />
          <stop offset=".73" stopColor="#ce7a16" />
          <stop offset="1" stopColor="#aa5612" />
        </linearGradient>
        <linearGradient id={`${id}-wood`} x2="0%" y2="100%">
          <stop stopColor="#ffe3bb" />
          <stop offset=".42" stopColor="#ecb47d" />
          <stop offset="1" stopColor="#b87547" />
        </linearGradient>
        <linearGradient id={`${id}-metal`} x2="0%" y2="100%">
          <stop stopColor="#9994a5" />
          <stop offset=".22" stopColor="#f3eef7" />
          <stop offset=".45" stopColor="#b3b0bd" />
          <stop offset=".67" stopColor="#898395" />
          <stop offset="1" stopColor="#514e60" />
        </linearGradient>
        <linearGradient id={`${id}-rubber`} x2="0%" y2="100%">
          <stop stopColor="#ffd2cb" />
          <stop offset=".53" stopColor="#eb9aa6" />
          <stop offset="1" stopColor="#b9657b" />
        </linearGradient>
        <radialGradient id={`${id}-shadow`}>
          <stop stopColor="#483466" stopOpacity=".33" />
          <stop offset="1" stopColor="#483466" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="illustration-zoom" style={{ transform: `scale(${view.zoom})` }}>
        <g transform="rotate(-24)">
          <g
            className="illustration-zoom"
            style={{ transform: `translate(${-view.x}px, ${view.y}px)` }}
          >
            {hasPencilBox(focus) && (
              <g transform="translate(0 -1.04)">
                <path d="M-5.49-.68l.29-.18H5.69l-.2.18z" fill="#f2d5aa" />
                <path d="M5.49-.68l.2-.18v1.36l-.2.18z" fill="#b18d62" />
                <rect x="-5.49" y="-.68" width="10.98" height="1.36" fill="#e2c091" />
                <path d="M-4.2-.68V.68" stroke="#6b5375" strokeWidth=".04" />
                <path d="M4.12-.68h1.37V.68H4.12z" fill="#3e3156" />
                <text
                  x="-3.65"
                  y=".09"
                  fontFamily="Georgia, serif"
                  fontSize=".52"
                  fontWeight="700"
                  fill="#3e3156"
                >
                  Pencil Lab
                </text>
                <text x="-3.62" y=".43" fontFamily="monospace" fontSize=".21" fill="#3e3156">
                  GRAPHITE PENCIL / SPECIMEN 01
                </text>
                <text
                  x="4.8"
                  y=".18"
                  textAnchor="middle"
                  fontFamily="monospace"
                  fontSize=".45"
                  fill="#fff2d1"
                >
                  HB
                </text>
              </g>
            )}
            <ellipse cx=".16" cy=".61" rx="6.25" ry=".59" fill={fill("shadow")} />
            <path d="M-5.34 0L-4.97-.072v.144z" fill="#34313d" />
            <path d="M-4.99-.065L-4.07-.316l.1.026v.58l-.1.026L-4.99.065z" fill={fill("wood")} />
            <path
              d="M-4.94-.04L-4.03-.218M-4.94.025L-4.03.171M-4.83.075L-4.03.272M-4.79-.029l.76-.104"
              stroke="#a7623b"
              strokeWidth=".009"
              opacity=".68"
            />
            <path d="M-4.10-.273l.075-.063H3.81v.672h-7.835l-.075-.063z" fill={fill("paint")} />
            <path d="M-4-.145H3.67" stroke="#fff1a0" strokeWidth=".01" opacity=".7" />
            <text
              x="-.24"
              y=".052"
              fill="#8b4e21"
              fontFamily="Georgia, serif"
              fontWeight="700"
              fontSize=".185"
            >
              PENCIL LAB
            </text>
            <path d="M.95-.005h1.14" stroke="#965121" strokeWidth=".01" />
            <text x="2.25" y=".052" fill="#8b4e21" fontFamily="monospace" fontSize=".16">
              N° 01
            </text>
            <rect
              x="2.81"
              y="-.103"
              width=".37"
              height=".21"
              rx=".011"
              stroke="#965121"
              strokeWidth=".01"
              fill="none"
            />
            <text x="2.89" y=".052" fill="#8b4e21" fontFamily="monospace" fontSize=".16">
              HB
            </text>
            <path d="M4.56-.32h.61q.167 0 .167.17v.3q0 .17-.167.17h-.61z" fill={fill("rubber")} />
            <rect x="3.64" y="-.36" width=".98" height=".72" rx=".054" fill={fill("metal")} />
            {[3.69, 3.84, 3.96, 4.24, 4.36, 4.54].map((x) => (
              <g key={x}>
                <path d={`M${x}-.34v.68`} stroke="#716a7c" strokeWidth=".021" opacity=".7" />
                <path
                  d={`M${x + 0.023}-.33v.66`}
                  stroke="#f5ecff"
                  strokeWidth=".015"
                  opacity=".76"
                />
              </g>
            ))}
          </g>
        </g>
      </g>
    </svg>
  );
}
