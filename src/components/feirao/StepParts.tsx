import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ctaClass } from "./CampaignLayout";

export function StepTitle({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h1 id={id} className="mb-5 mt-7 text-center text-xl font-extrabold uppercase tracking-[0.02em] text-white sm:mt-8 sm:text-[22px]">
      {children}
    </h1>
  );
}

export function FieldError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-[13px] text-destructive animate-in fade-in-0 duration-200">
      {message}
    </p>
  );
}

export function LgpdNotice() {
  return (
    <p className="mt-6 border-t border-white/10 pt-4 text-[13px] leading-relaxed text-white/55">
      Seus dados estão protegidos pela{" "}
      <strong className="font-semibold text-white/90">Lei Geral de Proteção de Dados (LGPD)</strong>. Utilizamos suas
      informações exclusivamente para o atendimento da sua solicitação.
    </p>
  );
}

type StepActionsProps = {
  onBack: () => void;
  nextLabel: string;
  /** Quando falso, o botão fica esmaecido; o clique ainda mostra o que falta preencher. */
  ready: boolean;
  nextType?: "button" | "submit";
  onNext?: () => void;
};

const actionBase = "h-12 rounded-xl text-sm font-bold uppercase tracking-[0.06em] transition-colors";

export function StepActions({ onBack, nextLabel, ready, nextType = "button", onNext }: StepActionsProps) {
  return (
    <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3">
      <Button
        type="button"
        variant="outline"
        onClick={onBack}
        className={cn(actionBase, "border-white/20 bg-transparent text-white hover:border-white/40 hover:bg-white/5 hover:text-white")}
      >
        Voltar
      </Button>
      <Button
        type={nextType}
        onClick={onNext}
        className={cn(actionBase, ready ? ctaClass : "bg-white/10 text-white/45 hover:bg-white/10")}
      >
        {nextLabel}
      </Button>
    </div>
  );
}
