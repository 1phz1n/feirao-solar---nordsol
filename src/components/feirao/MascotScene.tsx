import { useEffect, useState } from "react";

import fundo from "@/assets/fundo-solar.webp";
import inversor from "@/assets/inversor-goodwe.webp";
import { cn } from "@/lib/utils";

type MascotSceneProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** Máscaras que fundem a foto no fundo claro da página. */
// Degradês longos e suaves, para a foto se fundir no preto sem marca de corte
const fadeLeft =
  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 12%, rgba(0,0,0,0.4) 24%, rgba(0,0,0,0.75) 36%, #000 50%)";
const fadeBottom =
  "linear-gradient(to bottom, #000 0%, #000 52%, rgba(0,0,0,0.75) 66%, rgba(0,0,0,0.35) 82%, transparent 100%)";
const fadeTop =
  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.3) 12%, rgba(0,0,0,0.7) 26%, #000 42%)";

/** Espera as imagens decodificarem, para tudo aparecer junto e sem efeito. */
function useImagesReady(urls: string[]) {
  const [ready, setReady] = useState(false);
  const key = urls.join("|");

  useEffect(() => {
    let active = true;
    const decode = (url: string) => {
      const img = new Image();
      img.src = url;
      return img.decode().catch(() => undefined);
    };
    Promise.all(key.split("|").map(decode)).then(() => active && setReady(true));
    return () => {
      active = false;
    };
  }, [key]);

  return ready;
}

/**
 * Fundo do computador: foto real de telhado com placas solares, no lado direito da tela,
 * se fundindo no preto à esquerda e embaixo, onde fica o texto.
 */
export function SolarBackdrop({ mascot }: { mascot: string }) {
  const ready = useImagesReady([fundo, inversor, mascot]);
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute right-0 top-0 hidden h-[82%] w-[66%] lg:block", !ready && "invisible")}
    >
      {/* brilho azul do céu se espalhando no preto, para a transição ficar natural */}
      <div className="absolute -inset-x-[10%] -top-[10%] bottom-0 bg-[radial-gradient(60%_55%_at_65%_30%,rgba(24,128,224,0.22),transparent_70%)]" />
      <div className="h-full w-full" style={{ maskImage: fadeLeft, WebkitMaskImage: fadeLeft }}>
        <img
          src={fundo}
          alt=""
          className="h-full w-full select-none object-cover object-[45%_center] saturate-[1.05]"
          style={{ maskImage: fadeBottom, WebkitMaskImage: fadeBottom }}
          draggable={false}
        />
      </div>
    </div>
  );
}

/**
 * Mascote em frente ao cenário real: telhado com placas solares ao fundo e o inversor
 * GoodWe ao lado, atrás do boneco. Sem animação: tudo aparece junto.
 * Some em telas muito baixas para manter tudo em uma tela.
 */
export function MascotScene({ src, alt, width, height }: MascotSceneProps) {
  const ready = useImagesReady([fundo, inversor, src]);

  return (
    <div
      className={cn(
        "relative mt-[2svh] flex min-h-0 flex-1 justify-center [@media(max-height:620px)]:hidden lg:mt-0 lg:items-end lg:justify-center lg:pr-[26%] xl:pr-[12%]",
        !ready && "invisible",
      )}
    >
      {/* Celular e tablet: a foto fica atrás do boneco, se fundindo no preto acima */}
      <img
        src={fundo}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[12%] h-[88%] w-full select-none object-cover object-[42%_center] saturate-[1.05] lg:hidden"
        style={{ maskImage: fadeTop, WebkitMaskImage: fadeTop }}
        draggable={false}
      />

      <div
        className="relative h-full max-w-full -translate-x-[14%] lg:h-[88svh] lg:translate-x-0"
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        {/* Inversor GoodWe, à direita, parcialmente atrás do boneco */}
        <img
          src={inversor}
          alt=""
          aria-hidden="true"
          width={640}
          height={507}
          className="absolute bottom-[3%] right-[-42%] w-[66%] select-none drop-shadow-[0_14px_18px_rgba(0,0,0,0.55)] lg:right-[-34%] lg:w-[58%]"
          draggable={false}
        />

        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="relative h-full w-full select-none object-contain object-bottom drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          draggable={false}
        />
      </div>
    </div>
  );
}
