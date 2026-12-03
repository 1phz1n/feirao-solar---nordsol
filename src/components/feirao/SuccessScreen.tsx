import mascoteFeliz from "@/assets/mascote-feliz.webp";
import { Button } from "@/components/ui/button";
import { WHATSAPP_GROUP_URL } from "@/config";
import { cn } from "@/lib/utils";
import { CampaignLayout, ctaClass } from "./CampaignLayout";
import { Swoosh } from "./Landing";
import { MascotScene, SolarBackdrop } from "./MascotScene";

/** Liberação do Grupo VIP: mesma composição da abertura, cabe em uma tela. */
export function SuccessScreen() {
  return (
    <CampaignLayout fit="screen" backdrop={<SolarBackdrop mascot={mascoteFeliz} />}>
      <main className="relative z-10 flex min-h-0 flex-1 flex-col lg:mx-auto lg:grid lg:w-full lg:max-w-6xl lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-6 lg:px-12">
        <section
          aria-labelledby="sucesso-titulo"
          className="flex shrink-0 flex-col items-center px-5 pt-[3svh] text-center animate-in fade-in-0 slide-in-from-bottom-2 duration-500 sm:px-8 lg:justify-center lg:pb-[6svh] lg:pt-0"
        >
          <h1 id="sucesso-titulo" className="font-display font-black uppercase italic leading-[0.95] tracking-[-0.01em]">
            <span className="block text-[min(13vw,6.6svh)] text-white lg:text-[min(6.4vw,9.5svh)]">Cadastro</span>
            <span className="text-sun-gradient block text-[min(13vw,6.6svh)] lg:text-[min(6.4vw,9.5svh)]">
              concluído!
            </span>
          </h1>

          <Swoosh className="mt-[1svh] w-[min(58vw,32svh)] lg:w-[min(24vw,36svh)]" />

          <p className="mt-[2svh] max-w-[32ch] text-[min(4.6vw,2.4svh)] leading-[1.4] text-white/80 lg:max-w-[38ch] lg:text-[min(1.6vw,2.6svh)]">
            Suas informações foram preenchidas com sucesso. Agora você está a{" "}
            <mark className="whitespace-nowrap rounded-md bg-sun/20 px-1.5 font-bold text-white">um passo</mark> de
            acessar o <strong className="font-bold text-white">Grupo VIP</strong> do Feirão Online NordSol.
          </p>

          <Button
            asChild
            className={cn(
              ctaClass,
              "mt-[2.8svh] h-[min(60px,7.4svh)] w-full max-w-[420px] px-4 text-[min(4.4vw,2.4svh)] sm:text-[17px]",
            )}
          >
            <a href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer">
              Liberar meu acesso ao Grupo VIP
            </a>
          </Button>

          <p className="mt-[1.6svh] max-w-[36ch] text-[min(3.6vw,1.9svh)] leading-snug text-white/55 lg:text-sm">
            Entre no grupo para acompanhar as ofertas e condições especiais do Feirão.
          </p>
        </section>

        <MascotScene
          src={mascoteFeliz}
          alt="Consultor NordSol comemorando seu cadastro"
          width={1023}
          height={1523}
        />
      </main>
    </CampaignLayout>
  );
}
