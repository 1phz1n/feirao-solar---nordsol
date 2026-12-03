import type { ReactNode } from "react";

import { CampaignLayout } from "./CampaignLayout";

/** Moldura das etapas: mesmo fundo e logo da abertura, cartão branco centralizado. */
export function FormShell({ children }: { children: ReactNode }) {
  return (
    <CampaignLayout>
      <main className="relative z-10 flex flex-1 justify-center px-3 pb-8 pt-5 sm:px-6 sm:pt-8 lg:pt-4">
        <div className="w-full max-w-[500px] self-start rounded-2xl lg:mb-[6svh] lg:self-center border border-[#efe4da] bg-white px-5 pb-6 pt-6 shadow-[0_2px_4px_rgba(20,41,75,0.04),0_24px_48px_-24px_rgba(20,41,75,0.25)] sm:px-9 sm:pb-9 sm:pt-8">
          {children}
        </div>
      </main>
    </CampaignLayout>
  );
}
