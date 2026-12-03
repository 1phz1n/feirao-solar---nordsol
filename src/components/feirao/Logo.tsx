import logo from "@/assets/logo-nordsol-escuro.png";
import { cn } from "@/lib/utils";

/** Logo oficial (versão para fundo escuro: "NORD" em branco) — somente a altura é definida; a largura acompanha a proporção original. */
export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logo}
      alt="NordSol Energia Inteligente"
      width={1127}
      height={289}
      className={cn("h-9 w-auto select-none", className)}
      draggable={false}
    />
  );
}
