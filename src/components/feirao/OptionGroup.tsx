import { useRef, type KeyboardEvent } from "react";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

type OptionGroupProps = {
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  labelledBy: string;
  describedBy?: string;
  invalid?: boolean;
};

/** Faixas de valor quebram apenas entre os dois valores: "R$500 -" / "R$999". */
function OptionLabel({ text }: { text: string }) {
  const parts = text.split(" - ");
  if (parts.length !== 2) return <span>{text}</span>;
  return (
    <span>
      <span className="whitespace-nowrap">{parts[0]} -</span> <span className="whitespace-nowrap">{parts[1]}</span>
    </span>
  );
}

/** Grupo de escolha única em botões grandes, duas colunas. */
export function OptionGroup({ options, value, onChange, labelledBy, describedBy, invalid }: OptionGroupProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const selectedIndex = options.indexOf(value);

  // Navegação por setas, como um grupo de rádio nativo
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const delta = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!delta) return;
    e.preventDefault();
    const next = (i + delta + options.length) % options.length;
    onChange(options[next]);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      aria-invalid={invalid || undefined}
      className="grid grid-cols-2 gap-3 sm:gap-4"
    >
      {options.map((option, i) => {
        const selected = option === value;
        return (
          <button
            key={option}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected || (selectedIndex === -1 && i === 0) ? 0 : -1}
            onClick={() => onChange(option)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "relative flex min-h-[76px] items-center justify-center rounded-xl border bg-white px-7 py-3 text-center text-[16px] font-semibold leading-snug text-navy-800 transition-[background-color,border-color,box-shadow,transform] duration-150 sm:min-h-[84px] sm:text-lg",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-600 focus-visible:ring-offset-2",
              "active:scale-[0.985]",
              selected
                ? "border-sun-600 bg-sun-50 text-navy-900 shadow-[inset_0_0_0_1px_hsl(var(--primary))]"
                : invalid
                  ? "border-destructive/50 hover:border-destructive"
                  : "border-input hover:border-navy-300 hover:bg-navy-50/40",
            )}
          >
            <OptionLabel text={option} />
            <span
              aria-hidden="true"
              className={cn(
                "absolute right-2.5 top-2.5 flex h-[18px] w-[18px] items-center justify-center rounded-full border transition-colors",
                selected ? "border-sun-600 bg-sun-500 text-white" : "border-navy-100 bg-white",
              )}
            >
              {selected && <Check className="h-3 w-3 stroke-[3.5]" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}
