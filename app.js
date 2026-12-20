/* ============================================================
   KITADI BUSINESS — app.js (fluxo de 2 passos)
   ============================================================
   CONFIGURAÇÃO OBRIGATÓRIA ANTES DE PUBLICAR
   ------------------------------------------------------------
   whatsappNumber: número oficial de recepção de pedidos,
   em formato internacional e SÓ DÍGITOS (sem +, espaços ou
   hífenes).

   Confirmado pela empresa: o canal que recebe os pedidos é
   o 923 690 461, em formato internacional 244923690461.
   ============================================================ */
const CONFIG = {
  whatsappNumber: "244923690461",
};

/* ---------------- Passos (2 no total) ---------------- */
const STEPS = [
  {
    key: "article",
    type: "options",
    title: "Que tipo de ouro pretende vender?",
    required: true,
    options: ["Barras", "Anéis", "Correntes", "Moedas", "Brincos", "Outro"],
  },
  {
    key: "contact",
    type: "contact",
    title: "Como o podemos contactar?",
    required: true,
  },
];

/* ---------------- Estado ---------------- */
let answers = {};
let currentStep = 0;

/* ---------------- Elementos ---------------- */
const el = {
  wizard: document.getElementById("wizard"),
  content: document.getElementById("step-content"),
  error: document.getElementById("form-error"),
  next: document.getElementById("next-button"),
  back: document.getElementById("back-button"),
  title: document.getElementById("step-title"),
  count: document.getElementById("step-count"),
  percent: document.getElementById("progress-percent"),
  fill: document.getElementById("progress-fill"),
  form: document.getElementById("lead-form"),
  year: document.getElementById("year"),
};

el.year.textContent = new Date().getFullYear();

/* ---------------- Arranque ---------------- */
function resetState() {
  answers = {};
  currentStep = 0;
  el.error.textContent = "";
}

function openWizard() {
  resetState();
  el.wizard.hidden = false;
  renderStep();
  el.wizard.scrollIntoView({ behavior: "smooth", block: "start" });
  focusFirstControl();
}

function closeWizard() {
  el.wizard.hidden = true;
  const trigger = document.getElementById("start-button");
  if (trigger) trigger.focus();
}

document.getElementById("start-button").addEventListener("click", openWizard);
document.getElementById("start-button-secondary").addEventListener("click", openWizard);
document.getElementById("close-wizard").addEventListener("click", closeWizard);

/* ---------------- Progresso ---------------- */
function setProgress(index) {
  const total = STEPS.length;
  const stepNumber = Math.min(index + 1, total);
  const percent = Math.round((stepNumber / total) * 100);
  el.count.textContent = `Passo ${stepNumber} de ${total}`;
  el.percent.textContent = `${percent}%`;
  el.fill.style.width = `${percent}%`;
}

/* ---------------- Render de cada passo ---------------- */
function renderStep() {
  const step = STEPS[currentStep];

  el.title.textContent = step.title;
  setProgress(currentStep);
  el.back.style.visibility = currentStep === 0 ? "hidden" : "visible";
  el.next.textContent =
    currentStep === STEPS.length - 1 ? "Continuar no WhatsApp" : "Continuar";
  el.error.textContent = "";

  if (step.type === "options") {
    el.content.innerHTML = `
      <fieldset aria-labelledby="step-title">
        <div class="option-list">
          ${step.options
            .map(
              (option) => `
            <label class="option">
              <input type="radio" name="${step.key}" value="${esc(option)}"
                ${answers[step.key] === option ? "checked" : ""}>
              <span>${esc(option)}</span>
            </label>`
            )
            .join("")}
        </div>
      </fieldset>`;
    return;
  }

  if (step.type === "contact") {
    el.content.innerHTML = `
      <label class="field-label" for="contact-name">O seu nome</label>
      <input class="campo" id="contact-name" type="text" autocomplete="name"
             placeholder="O seu nome completo" value="${esc(answers.name || "")}">

      <label class="field-label" for="contact-phone" style="margin-top:16px">O seu telefone</label>
      <input class="campo" id="contact-phone" type="tel" autocomplete="tel"
             inputmode="tel" placeholder="Ex.: 923 000 000"
             value="${esc(answers.phone || "")}">

      <label class="check-row" style="margin-top:20px">
        <input id="terms-check" type="checkbox" ${answers.terms ? "checked" : ""}>
        <span>Li e aceito os <a href="termos.html" target="_blank" rel="noopener">Termos e Condições</a>
        e a <a href="privacidade.html" target="_blank" rel="noopener">Política de Privacidade</a>,
        e autorizo a KITADI BUSINESS a contactar-me sobre esta solicitação.</span>
      </label>
      <p class="helper">Os seus dados são usados apenas para responder a este pedido. Não partilhamos a informação com terceiros.</p>`;
  }
}

/* ---------------- Captura de cada passo ---------------- */
function captureStep() {
  const step = STEPS[currentStep];

  if (step.type === "options") {
    const checked = el.content.querySelector(`input[name="${step.key}"]:checked`);
    if (!checked) return "Escolha uma opção para continuar.";
    answers[step.key] = checked.value;
    return "";
  }

  if (step.type === "contact") {
    const name = document.getElementById("contact-name").value.trim();
    const phone = document.getElementById("contact-phone").value.trim();
    const terms = document.getElementById("terms-check").checked;

    if (!name) return "Preencha o seu nome para continuar.";
    if (!phone) return "Preencha o seu telefone para continuar.";

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 7) return "Introduza um número de telefone válido.";
    if (digits.length > 15) return "O número de telefone parece demasiado longo.";

    if (!terms) {
      delete answers.terms;
      return "É necessário aceitar os termos e autorizar o contacto para continuar.";
    }

    answers.name = name;
    answers.phone = phone;
    answers.terms = true;
    return "";
  }

  return "";
}

/* ---------------- Mensagem WhatsApp ---------------- */
function mensagemWhatsApp() {
  return [
    "Olá, KITADI BUSINESS. Pretendo vender um artigo de ouro.",
    "",
    `Tipo de artigo: ${answers.article}`,
    `Nome: ${answers.name}`,
    `Telefone: ${answers.phone}`,
    "",
    "Gostaria de saber como funciona o processo de avaliação.",
  ].join("\n");
}

function blocoSemNumero(mensagem) {
  return `
    <div class="aviso-config">
      <p><strong>Contacto WhatsApp ainda não configurado.</strong>
      Copie a mensagem abaixo e envie-a para o WhatsApp oficial
      da KITADI BUSINESS (923 690 461).</p>
      <textarea id="msg-copia" readonly aria-label="Mensagem pronta a copiar">${esc(mensagem)}</textarea>
      <button class="btn btn-ghost" id="copy-msg" type="button">Copiar mensagem</button>
    </div>`;
}

function ligarBotaoCopiar() {
  const botao = document.getElementById("copy-msg");
  if (!botao) return;
  botao.addEventListener("click", async () => {
    const texto = document.getElementById("msg-copia").value;
    try {
      await navigator.clipboard.writeText(texto);
      botao.textContent = "Copiado";
    } catch {
      const area = document.getElementById("msg-copia");
      area.select();
      document.execCommand("copy");
      botao.textContent = "Copiado";
    }
    setTimeout(() => (botao.textContent = "Copiar mensagem"), 2200);
  });
}

/* ---------------- Navegação ---------------- */
el.next.addEventListener("click", () => {
  const erro = captureStep();
  if (erro) {
    el.error.textContent = erro;
    return;
  }

  if (currentStep < STEPS.length - 1) {
    currentStep += 1;
    renderStep();
    focusFirstControl();
    return;
  }

  /* Último passo: abrir WhatsApp */
  if (!CONFIG.whatsappNumber) {
    el.error.textContent =
      "O contacto WhatsApp oficial ainda não foi configurado. Use a mensagem acima para contactar a KITADI BUSINESS.";
    if (!document.getElementById("msg-copia")) {
      el.content.insertAdjacentHTML("beforeend", blocoSemNumero(mensagemWhatsApp()));
      ligarBotaoCopiar();
    }
    return;
  }
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(
    mensagemWhatsApp()
  )}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

el.back.addEventListener("click", () => {
  if (currentStep > 0) {
    currentStep -= 1;
    renderStep();
    focusFirstControl();
  }
});

/* Enter dentro do formulário avança em vez de submeter */
el.form.addEventListener("submit", (event) => {
  event.preventDefault();
  el.next.click();
});

/* ---------------- Acessibilidade: foco ---------------- */
function focusFirstControl() {
  const alvo =
    el.content.querySelector("input:not([type=hidden]):not(:disabled)") ||
    el.content.querySelector("textarea") ||
    el.next;
  if (alvo && typeof alvo.focus === "function") {
    alvo.focus({ preventScroll: true });
  }
}

/* ---------------- Utilitário ---------------- */
function esc(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char])
  );
}
