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
3. Liberação do Grupo VIP, com o mascote comemorando → **LIBERAR MEU ACESSO AO GRUPO VIP** (abre o WhatsApp)

As respostas ficam em `useState` (`src/pages/Index.tsx`); VOLTAR não apaga nada.
A confirmação representa apenas a conclusão local do formulário: nenhum dado é enviado.

## Estrutura
```
src/
  config.ts                  link do Grupo VIP
  lib/form.ts                opções, UFs, máscara de telefone e validações
  pages/Index.tsx            estado e navegação entre as telas
  components/feirao/         CampaignLayout (fundo, logo e botão padrão), Landing, FormShell, StepProgress, OptionGroup,
                             ContactFields, StepParts (título, LGPD, botões), SuccessScreen
  components/ui/             shadcn/ui: button, input, label, select
  assets/                    logo oficial e foto da landing
```

## Identidade visual
- Fonte **Barlow** (a mesma do site nordsolabc.netlify.app).
- Fundo azul-marinho profundo em todas as telas (o mesmo da logo da campanha), com cantos de luz laranja e azul
  (`src/assets/canto-luz.svg`); textos em branco, laranja `#e46523` nos destaques e botões; formulário em cartão azul escuro.
- Título da abertura: arte "Feirão Online NordSol" (`titulo-feirao.webp`), com o fundo removido para se fundir na página.
- Logo NordSol Feirão Online (`logo-feirao-online.png`), branca com fundo transparente, sempre no canto superior esquerdo.
- A abertura ocupa exatamente uma tela (`100svh`), sem rolagem; os tamanhos se ajustam à altura do aparelho
  e o mascote ocupa o espaço que sobra (some apenas em telas muito baixas).
- Logo sempre no canto superior esquerdo.
- Cores em `tailwind.config.ts` (`ink`, `navy`, `sun`) e `src/index.css`.

## Imagens
- `src/assets/logo-nordsol.png`: logo oficial NordSol.
- `src/assets/mascote-nordsol.webp`: mascote apontando (abertura), fundo transparente.
- `src/assets/mascote-feliz.webp`: mascote comemorando (liberação do Grupo VIP), fundo transparente.
- `src/assets/fundo-solar.webp`: foto de telhado de telha com placas solares (enviada pelo cliente), ao fundo do mascote, se fundindo no preto com degradê suave.
- `src/assets/inversor-goodwe.webp`: foto oficial do inversor GoodWe XS G3 (site da GoodWe), fundo transparente.
- Títulos principais na fonte Exo 2 (Black Italic), mais quadrada; o restante em Barlow.
- O cenário (foto + inversor) fica em `src/components/feirao/MascotScene.tsx`, usado na abertura e na tela do Grupo VIP.
