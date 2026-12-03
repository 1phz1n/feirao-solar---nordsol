import { STEPS } from "@/lib/form";
import { cn } from "@/lib/utils";

type StepProgressProps = {
  /** 0, 1 ou 2. Use 3 quando todas as etapas estiverem concluídas. */
  current: number;
};

const PERCENT = [33, 66, 100, 100];

export function StepProgress({ current }: StepProgressProps) {
  const percent = PERCENT[current] ?? 100;

  return (
    <div>
      <div
        className="h-1 w-full overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label={`Progresso do cadastro: ${percent}%`}
      >
        <div className="h-full rounded-full bg-gradient-to-r from-sun to-[#f2843f] transition-[width] duration-500 ease-out" style={{ width: `${percent}%` }} />
      </div>

      <ol className="mt-2.5 grid grid-cols-3">
        {STEPS.map((label, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li
              key={label}
              aria-current={active ? "step" : undefined}
              className={cn(
                "text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors sm:text-xs",
                i === 0 && "text-left",
                i === 1 && "text-center",
                i === 2 && "text-right",
                active && "text-sun",
                done && "text-white",
                !active && !done && "text-white/35",
              )}
            >
              {label}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
