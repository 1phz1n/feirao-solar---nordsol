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

## Imagens
- `src/assets/logo-nordsol.png`: logo oficial NordSol.
- `src/assets/hero-solar.jpg`: foto do Unsplash (licença Unsplash, uso comercial livre).
  Para usar uma foto própria, substitua o arquivo mantendo o nome.
