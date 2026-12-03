# Feirão Online NordSol — Landing page

Site estático (HTML + CSS + JavaScript), sem backend e sem etapa de build.

## Telas
| Endereço | Tela |
|---|---|
| `#/` | Apresentação do Feirão (botão **QUERO PARTICIPAR**) |
| `#/cadastro` | Formulário único: fatura, projeto e contato |
| `#/acesso-vip` | Cadastro realizado + botão **LIBERAR MEU ACESSO AO GRUPO VIP** |

- A tela do Grupo VIP só abre depois do cadastro concluído.
- O cadastro fica salvo no navegador do visitante (`localStorage`): ao atualizar a página ele continua na tela de acesso.
- Se o visitante atualizar no meio do preenchimento, os campos já digitados são mantidos.

## Configuração — `js/config.js`
```js
VIP_GROUP_URL: "https://chat.whatsapp.com/SEU-CODIGO-DE-CONVITE", // link do grupo
WEBHOOK_URL: "",   // URL do Webhook do n8n (opcional)
```

### Receber os cadastros (n8n / CRM)
Sem `WEBHOOK_URL`, os dados ficam apenas no navegador de quem preencheu.
Para receber cada cadastro, crie no n8n um nó **Webhook** (método POST) e cole a URL em `WEBHOOK_URL`.
Cada envio traz:

```json
{
  "evento": "lead.criado",
  "lead": {
    "id": "…", "campanha": "Feirão Online NordSol",
    "fatura": "R$500 - R$999", "telhado": "Laje",
    "nome": "Maria da Silva", "telefone": "83999887766", "telefone_e164": "+5583999887766",
    "uf": "PB", "cidade": "João Pessoa",
    "data_cadastro": "2026-12-03T19:11:09.526Z", "data_cadastro_local": "03/12/2026 às 19:11",
    "origem": { "utm_source": "…" }, "pagina": "…", "dispositivo": "…"
  }
}
```
Com o webhook configurado, a tela do grupo só é liberada se o envio der certo; se falhar, o visitante vê uma mensagem para tentar de novo.

## Publicar
Envie a pasta inteira (`index.html`, `css/`, `js/`, `assets/`) para qualquer hospedagem estática:
Netlify, Vercel, GitHub Pages, Hostinger etc.

## Imagens
- `assets/logo-nordsol.png`: logo oficial (site nordsol.com.br).
- `assets/hero.jpg`, `assets/rooftop.jpg`: fotos do Unsplash (licença Unsplash, uso comercial livre).
  Para usar fotos próprias, substitua os arquivos mantendo os nomes.
