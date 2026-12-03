import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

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

/** Fundo da campanha (azul-marinho com cantos de luz). */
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
      {/* respiro no topo (a logo da campanha fica no título da abertura) */}
      <div aria-hidden="true" className="h-4 shrink-0 sm:h-6" />
      {children}
    </div>
  );
}
