import { ArrowRight, ShieldCheck } from "lucide-react";

import heroImage from "@/assets/hero-solar.jpg";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";

type LandingProps = { onStart: () => void };

export function Landing({ onStart }: LandingProps) {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="container flex h-20 items-center justify-center lg:h-24 lg:justify-start">
        <Logo className="h-9 lg:h-11" />
      </header>

      <main className="container flex flex-1 flex-col pb-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16 lg:pb-14">
        {/* Fotografia */}
        <div className="relative -mx-5 overflow-hidden sm:mx-0 sm:rounded-[20px] lg:order-2 lg:h-[calc(100svh-9.5rem)] lg:max-h-[760px] lg:min-h-[560px]">
          <img
            src={heroImage}
            alt="Instalação de painéis solares no telhado de uma residência"
            className="h-[42svh] min-h-[260px] w-full object-cover object-[28%_45%] sm:h-[440px] lg:h-full"
            width={1800}
            height={1350}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-900/35 to-transparent" />
        </div>

        {/* Conteúdo */}
        <section className="relative -mt-7 flex flex-col items-start animate-in fade-in-0 slide-in-from-bottom-3 duration-500 lg:order-1 lg:mt-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-sun-200 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-sun-700 shadow-soft sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-sun-500" aria-hidden="true" />
            Lançamento oficial de ofertas
          </span>

          <h1 className="font-condensed mt-5 font-black uppercase leading-[0.84] tracking-[-0.01em]">
            <span className="block text-[clamp(80px,25vw,132px)] text-navy-900 lg:text-[clamp(112px,10.5vw,168px)]">
              Feirão
            </span>
            <span className="block text-[clamp(80px,25vw,132px)] text-sun-500 lg:text-[clamp(112px,10.5vw,168px)]">
              Online
            </span>
          </h1>

          <p className="mt-6 max-w-[20ch] text-[26px] font-semibold leading-[1.15] tracking-[-0.015em] text-navy-900 sm:text-3xl lg:text-[34px]">
            Sua próxima grande economia começa aqui.
          </p>

          <p className="mt-4 max-w-[40ch] text-base leading-relaxed text-muted-foreground lg:text-[17px]">
            Preencha suas informações e garanta seu acesso exclusivo ao Grupo VIP do Feirão Online NordSol.
          </p>

          <Button
            onClick={onStart}
            className="group mt-8 h-16 w-full rounded-xl bg-sun-500 px-9 text-[17px] font-bold uppercase tracking-[0.06em] text-white shadow-[0_12px_28px_-14px_rgba(247,123,16,0.9)] transition-all hover:bg-sun-600 active:translate-y-px sm:w-auto sm:min-w-[320px] [&_svg]:size-5"
          >
            Quero participar
            <ArrowRight className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </Button>

          <p className="mt-4 flex w-full items-center justify-center gap-2 text-sm text-muted-foreground sm:w-auto sm:justify-start">
            <ShieldCheck className="h-4 w-4 text-navy-500" aria-hidden="true" />
            Entrada gratuita e sem compromisso.
          </p>
        </section>
      </main>
    </div>
  );
}
