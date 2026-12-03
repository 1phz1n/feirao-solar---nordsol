import logo from "@/assets/logo-nordsol.png";
import { cn } from "@/lib/utils";

/** Logo oficial — somente a altura é definida; a largura acompanha a proporção original. */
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
