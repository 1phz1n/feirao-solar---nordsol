import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

/** Botão principal da campanha (mesmo acabamento em todas as telas). */
export const ctaClass =
  "rounded-xl bg-gradient-to-b from-[#f2843f] to-sun font-bold uppercase tracking-[0.04em] text-white shadow-[0_10px_24px_-10px_rgba(228,101,35,0.75)] transition-colors hover:from-sun hover:to-sun-dark";

type CampaignLayoutProps = {
  children: ReactNode;
  /** "screen": ocupa exatamente uma tela, sem rolagem. "page": cresce com o conteúdo. */
  fit?: "screen" | "page";
  className?: string;
  /** Camada de fundo (foto), atrás dos arcos e do conteúdo. */
  backdrop?: ReactNode;
};

/** Fundo claro com arcos, logo sempre no canto superior esquerdo. */
export function CampaignLayout({ children, fit = "page", className, backdrop }: CampaignLayoutProps) {
  return (
    <div
      className={cn(
        "landing-bg relative flex flex-col overflow-hidden",
        fit === "screen" ? "h-svh min-h-[460px]" : "min-h-svh",
        className,
      )}
    >
      {backdrop}
      <header className="relative z-10 shrink-0 px-5 pt-4 sm:px-8 sm:pt-6 lg:px-12">
        <Logo className="h-9 sm:h-10 lg:h-12" />
      </header>
      {children}
    </div>
  );
}
