import logo from "@/assets/logo-feirao-online.png";
import { cn } from "@/lib/utils";

/** Logo NordSol Feirão Online (branca, fundo transparente) — somente a altura é definida; a largura acompanha a proporção original. */
export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logo}
      alt="NordSol Feirão Online"
      width={1400}
      height={339}
      className={cn("h-9 w-auto select-none", className)}
      draggable={false}
    />
  );
}
