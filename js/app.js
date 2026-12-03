/* =================================================================
   FEIRÃO ONLINE NORDSOL — navegação, validação e envio
   ================================================================= */
(function () {
  "use strict";

  var CONFIG = window.FEIRAO_CONFIG || {};
  var STORAGE_LEAD = "nordsol_feirao_lead";      // cadastro concluído (persistente)
  var STORAGE_DRAFT = "nordsol_feirao_rascunho"; // rascunho enquanto preenche
  var STORAGE_TRACK = "nordsol_feirao_origem";   // UTMs da primeira visita

  var UFS = ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB",
             "PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"];

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  var store = {
    get: function (k, area) {
      try { return JSON.parse((area || localStorage).getItem(k)); } catch (e) { return null; }
    },
    set: function (k, v, area) {
      try { (area || localStorage).setItem(k, JSON.stringify(v)); } catch (e) {}
    },
    del: function (k, area) {
      try { (area || localStorage).removeItem(k); } catch (e) {}
    }
  };

  /* ---------------------------------------------------------------
     Origem do tráfego (UTMs) — guardada na primeira visita
     --------------------------------------------------------------- */
  (function captureTracking() {
    var params = new URLSearchParams(location.search);
    var keys = ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","fbclid","gclid"];
    var found = {};
    keys.forEach(function (k) { if (params.get(k)) found[k] = params.get(k).slice(0, 200); });
    if (Object.keys(found).length) store.set(STORAGE_TRACK, found);
  })();

  /* ---------------------------------------------------------------
     Navegação entre telas (hash routing)
     #/            → apresentação
     #/cadastro    → formulário
     #/acesso-vip  → liberação do grupo (somente após cadastro)
     --------------------------------------------------------------- */
  var ROUTES = { "": "inicio", "cadastro": "cadastro", "acesso-vip": "acesso-vip" };
  var current = null;

  function routeFromHash() {
    return location.hash.replace(/^#\/?/, "").split("?")[0];
  }

  function render() {
    var lead = store.get(STORAGE_LEAD);
    var route = routeFromHash();
    var screen = ROUTES[route] || "inicio";

    // Proteções do fluxo
    if (screen === "acesso-vip" && !lead) return go("cadastro", true);
    if (screen === "cadastro" && lead) return go("acesso-vip", true);

    if (screen === current) return;
    current = screen;

    $$(".screen").forEach(function (el) {
      var active = el.getAttribute("data-screen") === screen;
      el.hidden = !active;
      el.classList.remove("is-entering");
      if (active) {
        void el.offsetWidth; // reinicia a animação
        el.classList.add("is-entering");
        setTimeout(function () { el.classList.remove("is-entering"); }, 1500);
      }
    });

    window.scrollTo(0, 0);

    if (screen === "acesso-vip") fillSuccess(lead);
    if (screen === "cadastro") track("InitiateCheckout");

    var titles = {
      "inicio": "Feirão Online NordSol | Lançamento oficial de ofertas",
      "cadastro": "Garanta sua participação | Feirão Online NordSol",
      "acesso-vip": "Cadastro realizado | Feirão Online NordSol"
    };
    document.title = titles[screen];
  }

  function go(route, replace) {
    var hash = "#/" + route;
    if (replace) history.replaceState(null, "", hash);
    else location.hash = hash;
    render();
  }

  window.addEventListener("hashchange", render);

  // O botão do topo (logo) leva à apresentação
  $$("[data-cta]").forEach(function (a) {
    a.addEventListener("click", function () { track("ViewContent"); });
  });

  /* ---------------------------------------------------------------
     Formulário
     --------------------------------------------------------------- */
  var form = $("#leadForm");
  var submitBtn = $("#submitBtn");
  var alertBox = $("#formAlert");
  var phone = form.elements.telefone;
  var ufSelect = form.elements.uf;

  UFS.forEach(function (uf) { ufSelect.add(new Option(uf, uf)); });

  // Máscara: (83) 9 9999-9999
  function maskPhone(v) {
    var d = v.replace(/\D/g, "").slice(0, 11);
    if (!d) return "";
    var out = "(" + d.slice(0, 2);
    if (d.length >= 3) out += ") " + d.slice(2, 3);
    if (d.length >= 4) out += " " + d.slice(3, 7);
    if (d.length >= 8) out += "-" + d.slice(7, 11);
    return out;
  }
  phone.addEventListener("input", function () {
    var pos = phone.selectionStart, before = phone.value.length;
    phone.value = maskPhone(phone.value);
    var diff = phone.value.length - before;
    if (document.activeElement === phone && pos != null) {
      try { phone.setSelectionRange(pos + diff, pos + diff); } catch (e) {}
    }
  });

  // Nome: capitaliza ao sair do campo
  form.elements.nome.addEventListener("blur", function () {
    var keepLower = ["da","de","do","das","dos","e"];
    this.value = this.value.replace(/\s+/g, " ").trim().toLowerCase().replace(/(^|\s)(\S)/g, function (m, s, c) { return s + c.toUpperCase(); })
      .split(" ").map(function (w, i) { return i > 0 && keepLower.indexOf(w.toLowerCase()) > -1 ? w.toLowerCase() : w; }).join(" ");
  });

  var rules = {
    fatura: function (v) { return v ? "" : "Selecione o valor médio da sua conta de luz."; },
    telhado: function (v) { return v ? "" : "Selecione o tipo de telhado."; },
    nome: function (v) {
      v = v.replace(/\s+/g, " ").trim();
      if (!v) return "Informe seu nome completo.";
      if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' .-]+$/.test(v)) return "Use apenas letras no nome.";
      if (v.split(" ").filter(function (p) { return p.length >= 2; }).length < 2) return "Informe nome e sobrenome.";
      return "";
    },
    telefone: function (v) {
      var d = v.replace(/\D/g, "");
      if (!d) return "Informe seu WhatsApp com DDD.";
      if (d.length < 11) return "Número incompleto. Use DDD + 9 dígitos.";
      if (!/^[1-9][1-9]9\d{8}$/.test(d)) return "Informe um celular válido com DDD.";
      if (/^(\d)\1+$/.test(d.slice(3))) return "Informe um número de celular real.";
      return "";
    },
    uf: function (v) { return UFS.indexOf(v) > -1 ? "" : "Selecione o estado."; },
    cidade: function (v) {
      v = v.trim();
      if (!v) return "Informe sua cidade.";
      if (v.length < 2 || !/[A-Za-zÀ-ÿ]/.test(v)) return "Informe uma cidade válida.";
      return "";
    }
  };

  function fieldEl(name) { return $('[data-field="' + name + '"]', form); }

  function validateField(name, showOk) {
    var input = form.elements[name];
    var msg = rules[name](input.value || "");
    var wrap = fieldEl(name);
    var err = $("#" + name + "-error");
    wrap.classList.toggle("is-invalid", !!msg);
    wrap.classList.toggle("is-valid", !msg && !!showOk);
    err.textContent = msg;
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (msg) input.setAttribute("aria-describedby", name + "-error");
    else input.removeAttribute("aria-describedby");
    return !msg;
  }

  var touched = {};
  Object.keys(rules).forEach(function (name) {
    var input = form.elements[name];
    var isSelect = input.tagName === "SELECT";

    input.addEventListener(isSelect ? "change" : "blur", function () {
      touched[name] = true;
      validateField(name, true);
      if (isSelect) input.classList.toggle("is-empty", !input.value);
    });
    input.addEventListener("input", function () {
      // após o primeiro erro, valida enquanto digita (para o erro sumir ao corrigir)
      if (touched[name]) validateField(name, true);
      saveDraft();
    });
    if (isSelect) input.classList.add("is-empty");
  });

  /* Rascunho: se o visitante atualizar a página no meio do preenchimento */
  function saveDraft() {
    var d = {};
    Object.keys(rules).forEach(function (n) { d[n] = form.elements[n].value; });
    store.set(STORAGE_DRAFT, d, sessionStorage);
  }
  form.addEventListener("change", saveDraft);
  (function restoreDraft() {
    var d = store.get(STORAGE_DRAFT, sessionStorage);
    if (!d) return;
    Object.keys(rules).forEach(function (n) {
      if (d[n]) {
        form.elements[n].value = d[n];
        form.elements[n].classList.remove("is-empty");
      }
    });
  })();

  /* Envio */
  var sending = false;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (sending) return;
    alertBox.hidden = true;

    // Anti-spam: campo invisível preenchido = robô
    if (form.elements.empresa.value) return;

    var firstInvalid = null;
    Object.keys(rules).forEach(function (name) {
      touched[name] = true;
      if (!validateField(name, true) && !firstInvalid) firstInvalid = name;
    });

    if (firstInvalid) {
      var wrap = fieldEl(firstInvalid);
      wrap.classList.remove("shake"); void wrap.offsetWidth; wrap.classList.add("shake");
      wrap.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(function () { form.elements[firstInvalid].focus({ preventScroll: true }); }, 350);
      return;
    }

    var now = new Date();
    var lead = {
      id: makeId(),
      campanha: CONFIG.CAMPANHA || "Feirão Online NordSol",
      fatura: form.elements.fatura.value,
      telhado: form.elements.telhado.value,
      nome: form.elements.nome.value.replace(/\s+/g, " ").trim(),
      telefone: phone.value.replace(/\D/g, ""),
      telefone_e164: "+55" + phone.value.replace(/\D/g, ""),
      uf: form.elements.uf.value,
      cidade: form.elements.cidade.value.replace(/\s+/g, " ").trim(),
      data_cadastro: now.toISOString(),
      data_cadastro_local: formatDate(now),
      origem: store.get(STORAGE_TRACK) || {},
      pagina: location.origin + location.pathname,
      dispositivo: navigator.userAgent
    };

    setLoading(true);
    sendLead(lead).then(function () {
      store.set(STORAGE_LEAD, lead);
      store.del(STORAGE_DRAFT, sessionStorage);
      track("Lead");
      setLoading(false);
      go("acesso-vip");
    }).catch(function () {
      setLoading(false);
      alertBox.textContent = "Não foi possível concluir seu cadastro agora. Verifique sua conexão e tente novamente.";
      alertBox.hidden = false;
    });
  });

  function setLoading(on) {
    sending = on;
    submitBtn.disabled = on;
    submitBtn.classList.toggle("is-loading", on);
    submitBtn.setAttribute("aria-busy", on ? "true" : "false");
  }

  /* Integração (n8n / CRM): POST JSON para CONFIG.WEBHOOK_URL.
     Sem URL configurada, o cadastro é concluído apenas no navegador. */
  function sendLead(lead) {
    if (!CONFIG.WEBHOOK_URL) {
      if (window.console) console.info("[Feirão] WEBHOOK_URL vazio: cadastro salvo apenas no navegador.", lead);
      return new Promise(function (r) { setTimeout(r, 500); });
    }
    var ctrl = "AbortController" in window ? new AbortController() : null;
    var timer = ctrl && setTimeout(function () { ctrl.abort(); }, 12000);
    return fetch(CONFIG.WEBHOOK_URL, {
      method: "POST",
      // text/plain evita a verificação CORS prévia; o n8n interpreta o JSON normalmente
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify({ evento: "lead.criado", lead: lead }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      clearTimeout(timer);
      if (!res.ok) throw new Error("HTTP " + res.status);
    }, function (err) {
      clearTimeout(timer);
      throw err;
    });
  }

  /* ---------------------------------------------------------------
     Tela de sucesso
     --------------------------------------------------------------- */
  var vipLink = $("#vipLink");

  function fillSuccess(lead) {
    vipLink.href = CONFIG.VIP_GROUP_URL || "#";
    var first = (lead.nome || "").split(" ")[0];
    $("#confirmLine span").textContent =
      (first ? first + ", seu cadastro" : "Cadastro") + " foi concluído em " + (lead.data_cadastro_local || formatDate(new Date(lead.data_cadastro))) + ".";
  }

  vipLink.addEventListener("click", function (e) {
    // Garante que o link só funcione após o cadastro
    if (!store.get(STORAGE_LEAD)) { e.preventDefault(); go("cadastro"); return; }
    track("Contact");
  });

  $("#resetLead").addEventListener("click", function () {
    store.del(STORAGE_LEAD);
    form.reset();
    $$(".field", form).forEach(function (f) { f.classList.remove("is-valid", "is-invalid"); });
    $$("select", form).forEach(function (s) { s.classList.add("is-empty"); });
    touched = {};
    go("cadastro");
  });

  /* ---------------------------------------------------------------
     Utilidades
     --------------------------------------------------------------- */
  function formatDate(d) {
    var p = function (n) { return (n < 10 ? "0" : "") + n; };
    return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear() + " às " + p(d.getHours()) + ":" + p(d.getMinutes());
  }

  function makeId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return "l-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  // Pixel do Meta / Google Analytics, caso sejam instalados na página
  function track(ev) {
    try {
      if (typeof window.fbq === "function") window.fbq("track", ev);
      if (typeof window.gtag === "function") window.gtag("event", ev);
      if (window.dataLayer) window.dataLayer.push({ event: "feirao_" + ev.toLowerCase() });
    } catch (e) {}
  }

  render();
})();
