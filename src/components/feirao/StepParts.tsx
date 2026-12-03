import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ctaClass } from "./CampaignLayout";

export function StepTitle({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h1 id={id} className="mb-5 mt-7 text-center text-xl font-extrabold uppercase tracking-[0.02em] text-navy sm:mt-8 sm:text-[22px]">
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
    <p className="mt-6 border-t border-[#efe4da] pt-4 text-[13px] leading-relaxed text-navy/65">
      Seus dados estão protegidos pela{" "}
      <strong className="font-semibold text-navy">Lei Geral de Proteção de Dados (LGPD)</strong>. Utilizamos suas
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
        className={cn(actionBase, "border-[#e6ddd4] bg-white text-navy hover:border-navy/40 hover:bg-white hover:text-navy")}
      >
        Voltar
      </Button>
      <Button
        type={nextType}
        onClick={onNext}
        className={cn(actionBase, ready ? ctaClass : "bg-[#f4c3a3] text-white hover:bg-[#f4c3a3]")}
      >
        {nextLabel}
      </Button>
    </div>
  );
}
