import { useRef, type KeyboardEvent } from "react";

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
      className="grid grid-cols-2 gap-2.5 sm:gap-3"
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
              "flex min-h-[52px] items-center justify-center rounded-xl border bg-white/[0.03] px-3 py-2.5 text-center text-[15px] font-semibold leading-snug text-white transition-[background-color,border-color,box-shadow] duration-150 sm:min-h-14 sm:text-base",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-[#04203d]",
              selected
                ? "border-sun bg-sun/15 shadow-[inset_0_0_0_1px_#e46523]"
                : invalid
                  ? "border-destructive/60 hover:border-destructive"
                  : "border-white/15 hover:border-white/35",
            )}
          >
            <OptionLabel text={option} />
          </button>
        );
      })}
    </div>
  );
}
