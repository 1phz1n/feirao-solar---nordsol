import mascote from "@/assets/mascote-nordsol.webp";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CampaignLayout, ctaClass } from "./CampaignLayout";

type LandingProps = { onStart: () => void };

/**
 * Primeira seção: tudo cabe em uma tela (100svh), sem rolagem.
 * Os tamanhos usam min(vw, svh) para encolher em telas mais baixas.
 */
export function Landing({ onStart }: LandingProps) {
  return (
    <CampaignLayout fit="screen">
      <main className="relative z-10 flex min-h-0 flex-1 flex-col lg:mx-auto lg:grid lg:w-full lg:max-w-6xl lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-6 lg:px-12">
        <section className="flex shrink-0 flex-col items-center px-5 pt-[2.5svh] text-center animate-in fade-in-0 slide-in-from-bottom-2 duration-500 sm:px-8 lg:justify-center lg:pb-[6svh] lg:pt-0">
          <h1 className="font-extrabold uppercase leading-[0.86] tracking-[-0.01em]">
            <span className="block text-[min(15vw,7.6svh)] text-navy lg:text-[min(7.5vw,11svh)]">Feirão</span>
            <span className="text-sun-gradient block text-[min(22vw,11svh)] lg:text-[min(11vw,16svh)]">Online</span>
          </h1>

          <h2 className="mt-[2.4svh] text-[min(8.6vw,4.3svh)] font-extrabold leading-[1.02] tracking-[-0.015em] text-navy lg:text-[min(3.6vw,5.6svh)]">
            Sua próxima
            <br />
            grande economia
            <br />
            <span className="text-sun">começa aqui.</span>
          </h2>

          <Swoosh className="mt-[0.6svh] w-[min(64vw,36svh)] lg:w-[min(26vw,40svh)]" />

          <p className="mt-[1.8svh] max-w-[30ch] text-[min(4.6vw,2.4svh)] leading-[1.38] text-navy/85 lg:max-w-[36ch] lg:text-[min(1.6vw,2.6svh)]">
            Preencha suas informações em apenas{" "}
            <mark className="whitespace-nowrap rounded-md bg-[#fde3c8] px-1.5 font-bold text-navy">1 minuto</mark> e
            garanta seu acesso ao <strong className="font-bold text-navy">Grupo VIP</strong> do Feirão Online NordSol.
          </p>

          <Button
            onClick={onStart}
            className={cn(ctaClass, "mt-[2.8svh] h-[min(60px,7.4svh)] w-full max-w-[420px] text-[min(5vw,2.6svh)] lg:text-lg")}
          >
            Quero participar
          </Button>
        </section>

        {/* Mascote: ocupa o espaço que sobra; some em telas muito baixas */}
        <div className="relative mt-[2svh] flex min-h-0 flex-1 justify-center [@media(max-height:620px)]:hidden lg:mt-0 lg:items-end lg:justify-end">
          <img
            src={mascote}
            alt="Consultor NordSol apontando para você"
            width={1024}
            height={1533}
            className="h-full w-auto max-w-full select-none object-contain object-bottom animate-in fade-in-0 slide-in-from-bottom-4 duration-700 lg:h-[88svh]"
            draggable={false}
          />
        </div>
      </main>
    </CampaignLayout>
  );
}

/** Traço laranja sob os títulos da campanha. */
export function Swoosh({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true" className={cn("h-[1.6svh] min-h-2", className)}>
      <path d="M3 14C80 4 200 0 297 7" fill="none" stroke="#e46523" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
