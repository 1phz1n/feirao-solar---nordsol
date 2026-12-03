import mascote from "@/assets/mascote-nordsol.webp";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";

type LandingProps = { onStart: () => void };

export function Landing({ onStart }: LandingProps) {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b border-ink-line bg-white">
        <div className="container flex h-16 items-center justify-center lg:h-[72px] lg:justify-start">
          <Logo className="h-8 lg:h-9" />
        </div>
      </header>

      <main className="bg-stripes relative flex flex-1 overflow-hidden border-b-4 border-sun">
        <div className="container flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-10">
          {/* Texto e chamada */}
          <section className="pt-10 animate-in fade-in-0 slide-in-from-bottom-2 duration-500 sm:pt-14 lg:self-center lg:py-20">
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-sun">
              Lançamento oficial de ofertas
            </p>

            <h1 className="mt-3 text-[64px] font-extrabold uppercase leading-[0.88] tracking-[-0.02em] sm:text-[88px] lg:text-[112px]">
              <span className="block text-white">Feirão</span>
              <span className="block text-sun">Online</span>
            </h1>

            <p className="mt-6 max-w-[22ch] text-[22px] font-semibold leading-tight text-white sm:text-[26px] lg:text-[30px]">
              Sua próxima grande economia começa aqui.
            </p>

            <p className="mt-3 max-w-[44ch] text-base font-light leading-relaxed text-white/75 lg:text-lg">
              Preencha suas informações e garanta seu acesso exclusivo ao Grupo VIP do Feirão Online NordSol.
            </p>

            <Button
              onClick={onStart}
              className="mt-8 h-14 w-full rounded-[2px] bg-sun px-10 text-base font-semibold uppercase tracking-[0.08em] text-white hover:bg-sun-dark sm:w-auto"
            >
              Quero participar
            </Button>

            <p className="mt-3 text-center text-sm font-light text-white/60 sm:text-left">
              Entrada gratuita e sem compromisso.
            </p>
          </section>

          {/* Mascote NordSol */}
          <div className="mt-8 flex justify-center lg:mt-0 lg:items-end lg:justify-end">
            <img
              src={mascote}
              alt="Consultor NordSol apontando para você"
              width={1024}
              height={1533}
              className="-mb-px w-[82%] max-w-[340px] select-none animate-in fade-in-0 slide-in-from-bottom-4 duration-700 sm:max-w-[400px] lg:w-full lg:max-w-[500px]"
              draggable={false}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
