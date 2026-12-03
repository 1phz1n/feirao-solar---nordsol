import type { ReactNode } from "react";

import { Logo } from "./Logo";

/** Moldura comum a todas as etapas e à confirmação. */
export function FormShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-ink-wash">
      <header className="border-b border-ink-line bg-white">
        <div className="container flex h-16 items-center justify-center lg:h-[72px]">
          <Logo className="h-8 lg:h-9" />
        </div>
      </header>

      <main className="flex flex-1 justify-center px-3 py-5 sm:px-6 sm:py-12">
        <div className="w-full max-w-[500px] self-start rounded-[2px] border border-ink-line border-t-sun border-t-[3px] bg-white px-5 pb-6 pt-6 shadow-card sm:px-9 sm:pb-9 sm:pt-8">
          {children}
        </div>
      </main>
    </div>
  );
}
