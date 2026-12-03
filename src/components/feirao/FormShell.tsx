import type { ReactNode } from "react";

import { Logo } from "./Logo";

/** Moldura comum a todas as etapas e à confirmação. */
export function FormShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b bg-white">
        <div className="container flex h-16 items-center justify-center sm:h-20">
          <Logo className="h-8 sm:h-9" />
        </div>
      </header>

      <main className="flex flex-1 justify-center px-3 py-5 sm:px-6 sm:py-14">
        <div className="w-full max-w-[580px] rounded-2xl border bg-card px-5 pb-7 pt-7 shadow-lift sm:px-11 sm:pb-11 sm:pt-10">
          {children}
        </div>
      </main>
    </div>
  );
}
