import inversor from "@/assets/inversor-goodwe.webp";
import placas from "@/assets/placas-solares.webp";
import { cn } from "@/lib/utils";

type MascotSceneProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  imgClassName?: string;
};

/**
 * Mascote com cenário real ao fundo: foto de placas solares em arco
 * e o inversor GoodWe ao lado, ambos atrás do boneco.
 * Some em telas muito baixas para manter tudo em uma tela.
 */
export function MascotScene({ src, alt, width, height, imgClassName }: MascotSceneProps) {
  return (
    <div className="relative mt-[2svh] flex min-h-0 flex-1 justify-center [@media(max-height:620px)]:hidden lg:mt-0 lg:items-end lg:justify-end">
      <div className="relative h-full max-w-full -translate-x-[14%] lg:h-[88svh] lg:translate-x-0" style={{ aspectRatio: `${width} / ${height}` }}>
        {/* Placas solares: janela em arco atrás do tronco */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 top-[14%] w-[112%] -translate-x-1/2 overflow-hidden rounded-t-full border-[3px] border-b-0 border-white shadow-[0_20px_50px_-20px_rgba(20,41,75,0.45)] animate-in fade-in-0 duration-700"
        >
          <img src={placas} alt="" className="h-full w-full select-none object-cover object-center" draggable={false} />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-transparent" />
        </div>

        {/* Inversor GoodWe, à direita, parcialmente atrás do boneco */}
        <img
          src={inversor}
          alt=""
          aria-hidden="true"
          width={640}
          height={507}
          className="absolute bottom-[3%] right-[-42%] w-[66%] lg:right-[-38%] lg:w-[62%] select-none drop-shadow-[0_14px_18px_rgba(20,41,75,0.35)] animate-in fade-in-0 slide-in-from-right-4 duration-700"
          draggable={false}
        />

        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={cn(
            "relative h-full w-full select-none object-contain object-bottom animate-in fade-in-0 slide-in-from-bottom-4 duration-700",
            imgClassName,
          )}
          draggable={false}
        />
      </div>
    </div>
  );
}
