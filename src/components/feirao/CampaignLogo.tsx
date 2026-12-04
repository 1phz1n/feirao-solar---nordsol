import { useId } from "react";

import { cn } from "@/lib/utils";

/**
 * Logo da campanha "Feirão Online NordSol" desenhada em vetor (SVG):
 * letras prateadas com volume, "ONLINE" e o "D" em laranja com brilho
 * e a linha de luz laranja embaixo. Fica nítida em qualquer tamanho.
 */
export function CampaignLogo({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;

  const font = {
    fontFamily: 'Montserrat, "Exo 2", sans-serif',
    fontStyle: "italic" as const,
  };

  return (
    <svg
      viewBox="0 0 1000 300"
      role="img"
      aria-label="Feirão Online NordSol"
      className={cn("h-auto w-full select-none overflow-visible", className)}
    >
      <defs>
        {/* prata: claro no topo, faixa escura no meio, reflexo embaixo */}
        <linearGradient id={id("prata")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.38" stopColor="#e9edf2" />
          <stop offset="0.52" stopColor="#a9b2bd" />
          <stop offset="0.7" stopColor="#d7dce3" />
          <stop offset="1" stopColor="#8d96a3" />
        </linearGradient>
        <linearGradient id={id("laranja")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffc14d" />
          <stop offset="0.45" stopColor="#ff8a12" />
          <stop offset="1" stopColor="#e2540a" />
        </linearGradient>
        <linearGradient id={id("laranjaD")} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#ffb12e" />
          <stop offset="0.5" stopColor="#ff7a0a" />
          <stop offset="1" stopColor="#d9480a" />
        </linearGradient>
        <linearGradient id={id("linha")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff7a12" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffe2a6" />
          <stop offset="1" stopColor="#ff7a12" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ff8a1f" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ff8a1f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("azul")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#3f9bff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#3f9bff" stopOpacity="0" />
        </radialGradient>
        <filter id={id("brilho")} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id={id("sombra")} x="-10%" y="-20%" width="120%" height="150%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* luz azul à esquerda e halo laranja atrás do D */}
      <ellipse cx="95" cy="205" rx="120" ry="70" fill={url("azul")} />
      <ellipse cx="470" cy="190" rx="150" ry="95" fill={url("halo")} />

      <g transform="translate(10 0) skewX(-3)">
        {/* ---------- FEIRÃO  ONLINE ---------- */}
        <g {...font} fontWeight={900}>
          <text
            x="152"
            y="104"
            fontSize="96"
            textLength="362"
            lengthAdjust="spacingAndGlyphs"
            fill="#0b1626"
            filter={url("sombra")}
            opacity="0.7"
          >
            FEIRÃO
          </text>
          <text
            x="157"
            y="110"
            fontSize="96"
            textLength="362"
            lengthAdjust="spacingAndGlyphs"
            fill="#3d4654"
          >
            FEIRÃO
          </text>
          <text
            x="154"
            y="106"
            fontSize="96"
            textLength="362"
            lengthAdjust="spacingAndGlyphs"
            fill="#6d7684"
          >
            FEIRÃO
          </text>
          <text
            x="152"
            y="104"
            fontSize="96"
            textLength="362"
            lengthAdjust="spacingAndGlyphs"
            fill={url("prata")}
          >
            FEIRÃO
          </text>
        </g>
        <g {...font} fontWeight={700}>
          <text
            x="548"
            y="100"
            fontSize="64"
            textLength="342"
            lengthAdjust="spacing"
            fill="#ff7a12"
            filter={url("brilho")}
            opacity="0.55"
          >
            ONLINE
          </text>
          <text
            x="550"
            y="102"
            fontSize="64"
            textLength="342"
            lengthAdjust="spacing"
            fill="#7a2c06"
          >
            ONLINE
          </text>
          <text
            x="548"
            y="100"
            fontSize="64"
            textLength="342"
            lengthAdjust="spacing"
            fill={url("laranja")}
          >
            ONLINE
          </text>
        </g>

        {/* ---------- NORDSOL ---------- */}
        <g {...font} fontWeight={900} fontSize="176">
          {/* sombra e volume (camadas deslocadas) */}
          <text
            x="52"
            y="250"
            textLength="886"
            lengthAdjust="spacingAndGlyphs"
            fill="#07111f"
            filter={url("sombra")}
            opacity="0.8"
          >
            NORDSOL
          </text>
          <text
            x="61"
            y="259"
            textLength="886"
            lengthAdjust="spacingAndGlyphs"
            fill="#2b3340"
          >
            NOR<tspan fill="#6e2604">D</tspan>SOL
          </text>
          <text
            x="57"
            y="255"
            textLength="886"
            lengthAdjust="spacingAndGlyphs"
            fill="#59626f"
          >
            NOR<tspan fill="#a63a07">D</tspan>SOL
          </text>
          {/* brilho do D */}
          <text
            x="52"
            y="250"
            textLength="886"
            lengthAdjust="spacingAndGlyphs"
            fill="none"
            filter={url("brilho")}
          >
            <tspan fill="none">NOR</tspan>
            <tspan fill="#ff7a0a">D</tspan>
            <tspan fill="none">SOL</tspan>
          </text>
          {/* face da frente */}
          <text
            x="52"
            y="250"
            textLength="886"
            lengthAdjust="spacingAndGlyphs"
            fill={url("prata")}
          >
            NOR<tspan fill={url("laranjaD")}>D</tspan>SOL
          </text>
        </g>
      </g>

      {/* ---------- linha de luz embaixo ---------- */}
      <ellipse
        cx="500"
        cy="276"
        rx="330"
        ry="14"
        fill="#ff7a12"
        opacity="0.45"
        filter={url("brilho")}
      />
      <rect x="150" y="274" width="700" height="4" rx="2" fill={url("linha")} />
      <ellipse cx="500" cy="276" rx="60" ry="3.5" fill="#fff6dc" />
    </svg>
  );
}
