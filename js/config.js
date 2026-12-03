/* =================================================================
   CONFIGURAÇÃO DO FEIRÃO ONLINE NORDSOL
   Este é o ÚNICO arquivo que você precisa editar.
   ================================================================= */
window.FEIRAO_CONFIG = {
  // Link de convite do Grupo VIP no WhatsApp.
  VIP_GROUP_URL: "https://chat.whatsapp.com/SEU-CODIGO-DE-CONVITE",

  // Integração futura (n8n, CRM, automações).
  // Cole aqui a URL do Webhook do n8n (nó "Webhook", método POST).
  // Cada cadastro concluído será enviado em JSON para essa URL.
  // Enquanto estiver vazio, os dados ficam salvos apenas no navegador do visitante.
  WEBHOOK_URL: "",

  // Nome da campanha enviado junto com cada cadastro.
  CAMPANHA: "Feirão Online NordSol",
};
