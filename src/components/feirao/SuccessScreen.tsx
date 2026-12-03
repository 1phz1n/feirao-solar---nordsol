import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { WHATSAPP_GROUP_URL } from "@/config";
import { StepProgress } from "./StepProgress";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function SuccessScreen() {
  return (
    <section aria-labelledby="sucesso-titulo">
      <StepProgress current={3} />

      <div className="mt-10 flex flex-col items-center text-center sm:mt-12">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-100 animate-in zoom-in-75 fade-in-0 duration-300">
          <Check className="h-7 w-7 stroke-[2.5] text-emerald-600" aria-hidden="true" />
        </span>

        <h1
          id="sucesso-titulo"
          className="font-semicondensed mt-6 text-[28px] font-extrabold uppercase leading-tight tracking-[0.01em] text-navy-900 sm:text-[32px]"
        >
          Cadastro concluído!
        </h1>

        <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-muted-foreground sm:text-[17px]">
          Suas informações foram preenchidas com sucesso. Agora você está a um passo de acessar o Grupo VIP do
          Feirão Online NordSol.
        </p>

        <Button
          asChild
          className="mt-8 h-auto min-h-16 w-full whitespace-normal rounded-xl bg-sun-500 px-5 py-4 text-[16px] font-bold uppercase leading-tight tracking-[0.05em] text-white shadow-[0_12px_28px_-14px_rgba(247,123,16,0.9)] hover:bg-sun-600 sm:text-[17px] [&_svg]:size-[22px]"
        >
          <a href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            Liberar meu acesso ao Grupo VIP
          </a>
        </Button>

        <p className="mt-5 max-w-[40ch] text-sm leading-relaxed text-muted-foreground">
          Entre no grupo para acompanhar as ofertas e condições especiais do Feirão.
        </p>
      </div>
    </section>
  );
}
