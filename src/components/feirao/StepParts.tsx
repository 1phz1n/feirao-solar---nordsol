import type { ReactNode } from "react";
import { AlertCircle, Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function StepTitle({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h1
      id={id}
      className="font-semicondensed mb-7 mt-9 text-center text-[22px] font-extrabold uppercase leading-tight tracking-[0.02em] text-navy-900 sm:mb-8 sm:mt-10 sm:text-[26px]"
    >
      {children}
    </h1>
  );
}

export function FieldError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 flex items-center gap-1.5 text-[13px] font-medium text-destructive animate-in fade-in-0 duration-200">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export function LgpdNotice() {
  return (
    <p className="mt-8 flex gap-3 text-[13px] leading-relaxed text-muted-foreground sm:text-sm">
      <Info className="mt-0.5 h-[18px] w-[18px] shrink-0 text-navy-400" aria-hidden="true" />
      <span>
        Seus dados estão protegidos pela{" "}
        <strong className="font-semibold text-navy-700">Lei Geral de Proteção de Dados (LGPD)</strong>. Utilizamos
        suas informações exclusivamente para o atendimento da sua solicitação.
      </span>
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

export function StepActions({ onBack, nextLabel, ready, nextType = "button", onNext }: StepActionsProps) {
  return (
    <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4">
      <Button
        type="button"
        variant="outline"
        onClick={onBack}
        className="h-14 rounded-xl border-navy-100 bg-white text-[15px] font-semibold uppercase tracking-[0.08em] text-navy-800 hover:border-navy-200 hover:bg-navy-50 hover:text-navy-900"
      >
        Voltar
      </Button>
      <Button
        type={nextType}
        onClick={onNext}
        className={cn(
          "h-14 rounded-xl text-[15px] font-semibold uppercase tracking-[0.08em] text-white transition-colors",
          ready
            ? "bg-sun-500 shadow-[0_10px_24px_-14px_rgba(247,123,16,0.9)] hover:bg-sun-600"
            : "bg-sun-200 hover:bg-sun-200",
        )}
      >
        {nextLabel}
      </Button>
    </div>
  );
}
