# Feirão Online NordSol — Landing Page

Página estática (HTML + CSS + JS, sem build).

**Fluxo:** Hero → botão "OFERTA IMPERDÍVEL" → formulário único (Fatura + Projeto + Contato) → tela "Acesso liberado" com botão para o Grupo VIP no WhatsApp.

## Configuração
Edite o topo de `script.js`:

```js
const CONFIG = {
  VIP_GROUP_URL: "https://chat.whatsapp.com/SEU-LINK-AQUI", // link do grupo VIP
  WEBHOOK_URL: "", // opcional: URL que recebe os leads (POST JSON)
};
```

## Publicar
Basta subir os arquivos `index.html`, `style.css` e `script.js` em qualquer hospedagem estática
(GitHub Pages, Netlify, Vercel, Hostinger etc.).
