# Feirão Online NordSol

Landing page + cadastro em três etapas para a campanha Feirão Online NordSol.
React, TypeScript, Vite, Tailwind CSS e shadcn/ui (estrutura padrão Lovable).
Funciona inteiramente no navegador: sem backend, sem banco de dados, sem serviços externos.

## Rodar
```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # gera a pasta dist/ para publicação
```

## Configurar o link do Grupo VIP
Edite **`src/config.ts`**:
```ts
export const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/SEU-CODIGO-DE-CONVITE";
```

## Fluxo
1. Landing page → **QUERO PARTICIPAR**
2. Etapa 1 · Fatura (33%) → Etapa 2 · Projeto (66%) → Etapa 3 · Contato (100%)
3. Confirmação → **LIBERAR MEU ACESSO AO GRUPO VIP** (abre o WhatsApp)

As respostas ficam em `useState` (`src/pages/Index.tsx`); VOLTAR não apaga nada.
A confirmação representa apenas a conclusão local do formulário: nenhum dado é enviado.

## Estrutura
```
src/
  config.ts                  link do Grupo VIP
  lib/form.ts                opções, UFs, máscara de telefone e validações
  pages/Index.tsx            estado e navegação entre as telas
  components/feirao/         Landing, FormShell, StepProgress, OptionGroup,
                             ContactFields, StepParts (título, LGPD, botões), SuccessScreen
  components/ui/             shadcn/ui: button, input, label, select
  assets/                    logo oficial e foto da landing
```

## Identidade visual
Mesma base do site nordsolabc.netlify.app:
- Fonte **Barlow** (300 a 800).
- Grafite `#2f2e33` (fundos escuros e textos), laranja `#e46523` (destaques e botões),
  cinza claro `#f0f0f0` (fundo das etapas), bordas `#e2e2e2`.
- Cantos retos (2px) e textura diagonal no fundo escuro.
- As cores ficam em `tailwind.config.ts` (`ink`, `sun`) e `src/index.css`.

## Imagens
- `src/assets/logo-nordsol.png`: logo oficial NordSol.
- `src/assets/mascote-nordsol.webp`: mascote da campanha com fundo transparente.
