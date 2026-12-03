/* =========================================================
   CONFIGURAÇÃO — edite aqui
   ========================================================= */
const CONFIG = {
  // Link de convite do seu grupo VIP no WhatsApp
  VIP_GROUP_URL: "https://chat.whatsapp.com/SEU-LINK-AQUI",

  // (Opcional) URL para receber os leads via POST JSON
  // Ex.: webhook do Make/Zapier/n8n, Google Apps Script, RD Station etc.
  // Deixe vazio ("") para não enviar a lugar nenhum.
  WEBHOOK_URL: "",
};

const UFS = ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"];

/* ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const hero = $("#hero");
const formSection = $("#formulario");
const successSection = $("#sucesso");
const form = $("#leadForm");
const submitBtn = $("#submitBtn");
const progressBar = $("#progressBar");
const ufSelect = form.elements.uf;
const phone = form.elements.telefone;

$("#year").textContent = new Date().getFullYear();

// Preenche UFs
UFS.forEach((uf) => ufSelect.add(new Option(uf, uf)));
ufSelect.classList.add("placeholder");
ufSelect.addEventListener("change", () =>
  ufSelect.classList.toggle("placeholder", !ufSelect.value)
);

// Mantém UTMs (útil para tráfego pago)
const params = new URLSearchParams(location.search);
const utm = {};
["utm_source","utm_medium","utm_campaign","utm_content","utm_term","fbclid","gclid"].forEach((k) => {
  if (params.get(k)) utm[k] = params.get(k);
});

/* ---------- Navegação ---------- */
function show(section) {
  [hero, formSection, successSection].forEach((s) => (s.hidden = s !== section));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

$("#openForm").addEventListener("click", () => {
  show(formSection);
  track("InitiateCheckout");
});
$("#backBtn").addEventListener("click", () => show(hero));

/* ---------- Máscara de telefone ---------- */
phone.addEventListener("input", () => {
  let d = phone.value.replace(/\D/g, "").slice(0, 11);
  let out = d;
  if (d.length > 0) out = "(" + d.slice(0, 2);
  if (d.length >= 3) out += ") " + d.slice(2, 3);
  if (d.length >= 4) out += " " + d.slice(3, 7);
  if (d.length >= 8) out += "-" + d.slice(7, 11);
  phone.value = out;
});

/* ---------- Validação ---------- */
const checks = {
  fatura: () => !!form.elements.fatura.value,
  telhado: () => !!form.elements.telhado.value,
  nome: () => form.elements.nome.value.trim().split(/\s+/).filter(Boolean).length >= 2,
  telefone: () => /^[1-9]{2}9\d{8}$/.test(phone.value.replace(/\D/g, "")),
  local: () => !!ufSelect.value && form.elements.cidade.value.trim().length >= 2,
};

function updateState() {
  const okFatura = checks.fatura();
  const okProjeto = checks.telhado();
  const okContato = checks.nome() && checks.telefone() && checks.local();

  const done = [okFatura, okProjeto, okContato];
  const count = done.filter(Boolean).length;
  progressBar.style.width = (count / 3) * 100 + "%";
  $$(".steps span").forEach((el, i) => el.classList.toggle("done", done[i]));

  submitBtn.disabled = count < 3;
  return count === 3;
}

function showError(key, show) {
  $(`[data-err="${key}"]`).classList.toggle("show", show);
}

form.addEventListener("input", (e) => {
  updateState();
  // limpa erros ao corrigir
  Object.keys(checks).forEach((k) => {
    if (checks[k]()) showError(k, false);
  });
  if (e.target.classList.contains("field")) e.target.classList.remove("invalid");
});
form.addEventListener("change", (e) => {
  updateState();
  // ao escolher opção, rola suavemente para o próximo bloco
  if (e.target.type === "radio") {
    const block = e.target.closest(".block");
    const next = block.nextElementSibling;
    if (next && next.classList.contains("block")) {
      setTimeout(() => next.scrollIntoView({ behavior: "smooth", block: "start" }), 180);
    }
  }
});

// validação ao sair dos campos
["nome", "telefone", "cidade"].forEach((name) => {
  form.elements[name].addEventListener("blur", () => {
    const key = name === "cidade" ? "local" : name;
    const ok = checks[key]();
    if (form.elements[name].value) {
      showError(key, !ok);
      form.elements[name].classList.toggle("invalid", !ok);
    }
  });
});

/* ---------- Envio ---------- */
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  let firstBad = null;
  Object.keys(checks).forEach((k) => {
    const ok = checks[k]();
    showError(k, !ok);
    if (!ok && !firstBad) firstBad = $(`[data-err="${k}"]`);
  });
  if (!updateState()) {
    firstBad?.closest(".block")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const lead = {
    fatura: form.elements.fatura.value,
    telhado: form.elements.telhado.value,
    nome: form.elements.nome.value.trim(),
    telefone: phone.value.replace(/\D/g, ""),
    uf: ufSelect.value,
    cidade: form.elements.cidade.value.trim(),
    origem: "Feirão Online NordSol",
    data: new Date().toISOString(),
    pagina: location.href,
    ...utm,
  };

  submitBtn.disabled = true;
  submitBtn.classList.add("loading");

  if (CONFIG.WEBHOOK_URL) {
    try {
      await fetch(CONFIG.WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" }, // evita preflight CORS
        body: JSON.stringify(lead),
      });
    } catch (err) {
      console.warn("Falha ao enviar lead:", err);
    }
  }

  try { localStorage.setItem("nordsol_lead", JSON.stringify(lead)); } catch {}

  track("Lead");

  submitBtn.classList.remove("loading");
  $("#leadName").textContent = lead.nome.split(" ")[0];
  $("#vipLink").href = CONFIG.VIP_GROUP_URL;
  show(successSection);
});

/* ---------- Pixel (opcional) ---------- */
function track(event) {
  if (typeof window.fbq === "function") window.fbq("track", event);
  if (typeof window.gtag === "function") window.gtag("event", event);
}

updateState();
