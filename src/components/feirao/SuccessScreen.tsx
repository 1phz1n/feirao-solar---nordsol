import { Button } from "@/components/ui/button";
import { WHATSAPP_GROUP_URL } from "@/config";
import { StepProgress } from "./StepProgress";

export function SuccessScreen() {
  return (
    <section aria-labelledby="sucesso-titulo">
      <StepProgress current={3} />

      <div className="mt-8 text-center sm:mt-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sun">Feirão Online NordSol</p>

        <h1 id="sucesso-titulo" className="mt-2 text-2xl font-bold uppercase tracking-[0.03em] text-ink sm:text-[28px]">
          Cadastro concluído!
        </h1>

        <p className="mx-auto mt-3 max-w-[40ch] text-[15px] leading-relaxed text-ink-soft sm:text-base">
          Suas informações foram preenchidas com sucesso. Agora você está a um passo de acessar o Grupo VIP do
          Feirão Online NordSol.
        </p>

        <Button
          asChild
          className="mt-7 h-14 w-full rounded-[2px] bg-sun px-4 text-[15px] font-semibold uppercase tracking-[0.06em] text-white hover:bg-sun-dark"
        >
          <a href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer">
            Liberar meu acesso ao Grupo VIP
          </a>
        </Button>

        <p className="mx-auto mt-4 max-w-[38ch] text-[13px] leading-relaxed text-ink-mute">
          Entre no grupo para acompanhar as ofertas e condições especiais do Feirão.
        </p>
      </div>
    </section>
  );
}
