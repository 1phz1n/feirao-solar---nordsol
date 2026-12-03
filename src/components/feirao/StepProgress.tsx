import { Check } from "lucide-react";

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
        className="h-1.5 w-full overflow-hidden rounded-full bg-navy-50"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label={`Progresso do cadastro: ${percent}%`}
      >
        <div
          className="h-full rounded-full bg-navy-600 transition-[width] duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ol className="mt-3.5 grid grid-cols-3">
        {STEPS.map((label, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li
              key={label}
              aria-current={active ? "step" : undefined}
              className={cn(
                "flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] transition-colors sm:text-[13px]",
                i === 0 && "justify-start",
                i === 1 && "justify-center",
                i === 2 && "justify-end",
                active && "text-navy-900",
                done && "text-navy-600",
                !active && !done && "text-navy-300",
              )}
            >
              {done ? (
                <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
              ) : (
                <span
                  className={cn("h-1.5 w-1.5 rounded-full", active ? "bg-sun-500" : "bg-navy-200")}
                  aria-hidden="true"
                />
              )}
              {label}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
