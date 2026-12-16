const servicoLabels = {
  testagem_rapida: "Testagem rápida",
  prep: "PREP",
  pep: "PEP (pós-exposição)",
  preservativos: "Preservativos",
  palestras_oficinas: "Palestras e oficinas",
  acolhimento_sigiloso: "Acolhimento sigiloso"
};

const locais = [
  {
    id: "crt-dst-aids-sp",
    nome: "Centro de Referência e Treinamento DST/AIDS-SP",
    tipo_unidade: "Referência Estadual / Oficinas",
    bairro: "Vila Mariana",
    cidade: "São Paulo",
    servicos: ["testagem_rapida", "prep", "pep", "palestras_oficinas", "acolhimento_sigiloso"],
    horarios: "Seg a Sex • Consulte agenda das oficinas (ex.: Cuidado de Si)",
    observacoes_acolhimento: "Promove oficinas educativas, rodas de conversa e orientação em saúde sexual e prevenção com foco em acolhimento e juventudes.",
    link_mapa: "https://maps.google.com/?q=Rua+Santa+Cruz,+81,+Sao+Paulo"
  },
  {
    id: "centros-cidadania-lgbti",
    nome: "Centros de Referência e Cidadania LGBTI+ (Rede SP)",
    tipo_unidade: "Espaço de Cidadania e Palestras",
    bairro: "Centro / Sul / Leste / Norte / Oeste",
    cidade: "São Paulo",
    servicos: ["palestras_oficinas", "acolhimento_sigiloso", "preservativos"],
    horarios: "Seg a Sex, horário comercial (varia por unidade)",
    observacoes_acolhimento: "Realizam palestras, ações educativas, mediação e orientação sobre prevenção, direitos e saúde sem preconceitos.",
    link_mapa: "https://maps.google.com/?q=Rua+Major+Sertorio,+292,+Sao+Paulo"
  },
  {
    id: "coletivo-feminista-saude",
    nome: "Coletivo Feminista Sexualidade e Saúde",
    tipo_unidade: "Organização / Oficinas e Saúde",
    bairro: "Pinheiros",
    cidade: "São Paulo",
    servicos: ["palestras_oficinas", "acolhimento_sigiloso", "preservativos"],
    horarios: "Conforme programação de oficinas e atendimentos",
    observacoes_acolhimento: "Desenvolve oficinas, cursos e rodas sobre direitos sexuais e reprodutivos, prevenção e cuidado sem estigma.",
    link_mapa: "https://maps.google.com/?q=Rua+Bartolomeu+Zunega,+44,+Sao+Paulo"
  },
  {
    id: "sesc-prevencao-sem-tabu",
    nome: "Unidades Sesc SP — Ações e Palestras de Prevenção",
    tipo_unidade: "Espaço Cultural e Educativo",
    bairro: "Unidades na capital e região",
    cidade: "São Paulo",
    servicos: ["palestras_oficinas", "acolhimento_sigiloso"],
    horarios: "Datas e horários conforme programação cultural vigente",
    observacoes_acolhimento: "Recebe bate-papos, oficinas e atividades abertas de prevenção e diálogo sem tabu em parceria com coletivos e saúde.",
    link_mapa: "https://maps.google.com/?q=Sesc+Sao+Paulo"
  },
  {
    id: "cta-sae-exemplo",
    nome: "Centro de Testagem e Aconselhamento (CTA / SAE)",
    tipo_unidade: "Rede Pública / Testagem e Prevenção",
    bairro: "Jabaquara / Zona Sul",
    cidade: "São Paulo",
    servicos: ["testagem_rapida", "prep", "pep", "preservativos", "acolhimento_sigiloso"],
    horarios: "Seg a Sex, 07h às 19h (confirme na unidade)",
    observacoes_acolhimento: "Atendimento sigiloso para testagem, PrEP, PEP e orientação sobre prevenção combinada.",
    link_mapa: "https://maps.google.com/?q=Rua+dos+Comerciarios,+236,+Sao+Paulo"
  }
];

const topicos = [
  {
    categoria: "Palestras e Rodas",
    titulo: "Por que participar de palestras e oficinas de prevenção?",
    resumo: "Espaços coletivos ou de acolhimento ajudam a tirar dúvidas reais sobre métodos preventivos, consentimento e saúde sexual sem vergonha e sem julgamento.",
    quando_procurar_ajuda: "Quando você quer entender melhor os métodos antes de escolher ou prefere conversar em um ambiente educativo acolhedor.",
    tags: ["palestras", "oficinas", "prevencao"]
  },
  {
    categoria: "Prevenção",
    titulo: "Prevenção combinada: escolhendo o que faz sentido agora",
    resumo: "Combinar preservativos, testagem periódica, vacinas, PrEP e PEP permite adaptar a proteção ao seu momento e às suas práticas.",
    quando_procurar_ajuda: "Em caso de dúvida sobre prevenção contínua ou após situações em que você quer reforçar a proteção.",
    tags: ["prep", "pep", "preservativos"]
  },
  {
    categoria: "Urgência",
    titulo: "PEP: o que fazer após uma possível exposição",
    resumo: "A Profilaxia Pós-Exposição é um tratamento preventivo usado após exposição de risco. Quanto antes começar, maior a eficácia.",
    quando_procurar_ajuda: "O mais rápido possível após a exposição (idealmente nas primeiras horas e até 72 horas).",
    tags: ["pep", "urgencia"]
  }
];

const guideConfigs = {
  urgencia: {
    service: "pep",
    text: "<strong>Urgência / exposição recente:</strong> procure avaliação o quanto antes (idealmente até 72h). Filtramos locais com atendimento/orientação PEP."
  },
  testagem: {
    service: "testagem_rapida",
    text: "<strong>Testagem rápida e sigilo:</strong> filtramos locais de testagem e prevenção. Lembre-se de considerar a janela imunológica caso a exposição seja recente."
  },
  palestras: {
    service: "palestras_oficinas",
    text: "<strong>Palestras, oficinas e rodas de conversa:</strong> filtramos espaços com atividades educativas e diálogo aberto sobre saúde sexual e prevenção."
  },
  prevencao: {
    service: "prep",
    text: "<strong>Prevenção contínua:</strong> filtramos locais ligados a PrEP e prevenção combinada para você conhecer as opções com calma."
  }
};

let selectedService = null;
let selectedGuide = null;

function setSafeExitVisibility(isSafeExit) {
  document.getElementById("mainHero").hidden = isSafeExit;
  document.getElementById("mainTabs").hidden = isSafeExit;
  document.getElementById("mainDisclaimer").hidden = isSafeExit;
}

function hideAllPanelsAndTabs() {
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
}

function goToHome() {
  setSafeExitVisibility(false);
  selectedService = null;
  selectedGuide = null;
  document.getElementById("searchLocais").value = "";
  document.getElementById("searchInfo").value = "";
  document.querySelectorAll(".guide-btn").forEach((btn) => btn.classList.remove("active"));
  const feedbackEl = document.getElementById("guideFeedback");
  feedbackEl.hidden = true;
  feedbackEl.innerHTML = "";

  renderServiceChips();
  renderLocais();
  renderInformacoes();

  hideAllPanelsAndTabs();
  document.querySelector('.tab-btn[data-tab="locais"]').classList.add("active");
  document.getElementById("panel-locais").classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function triggerQuickExit() {
  closeModal();
  setSafeExitVisibility(true);
  hideAllPanelsAndTabs();
  document.getElementById("panel-saida-rapida").classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" });
}

document.getElementById("quickExitBtn").addEventListener("click", triggerQuickExit);
document.getElementById("backHomeBtn").addEventListener("click", goToHome);

document.querySelectorAll(".guide-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.guide;
    const config = guideConfigs[key];
    if (!config) return;

    const isSame = selectedGuide === key;
    document.querySelectorAll(".guide-btn").forEach((b) => b.classList.remove("active"));
    const feedbackEl = document.getElementById("guideFeedback");

    if (isSame) {
      selectedGuide = null;
      selectedService = null;
      feedbackEl.hidden = true;
      feedbackEl.innerHTML = "";
    } else {
      selectedGuide = key;
      selectedService = config.service;
      btn.classList.add("active");
      feedbackEl.hidden = false;
      feedbackEl.innerHTML = config.text;
    }

    hideAllPanelsAndTabs();
    document.querySelector('.tab-btn[data-tab="locais"]').classList.add("active");
    document.getElementById("panel-locais").classList.add("active");

    renderServiceChips();
    renderLocais();
  });
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    setSafeExitVisibility(false);
    hideAllPanelsAndTabs();
    btn.classList.add("active");
    document.getElementById(`panel-${btn.dataset.tab}`).classList.add("active");
  });
});

function normalizeText(str) {
  return (str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function renderServiceChips() {
  const container = document.getElementById("serviceChips");
  container.innerHTML = "";

  Object.entries(servicoLabels).forEach(([key, label]) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `chip ${selectedService === key ? "active" : ""}`;
    chip.textContent = label;
    chip.addEventListener("click", () => {
      selectedService = selectedService === key ? null : key;
      renderServiceChips();
      renderLocais();
    });
    container.appendChild(chip);
  });
}

function openLocalModal(local) {
  document.getElementById("modalType").textContent = local.tipo_unidade;
  document.getElementById("modalTitle").textContent = local.nome;
  document.getElementById("modalLocation").textContent = `${local.bairro} • ${local.cidade}`;
  document.getElementById("modalHours").textContent = local.horarios;
  document.getElementById("modalObs").textContent = local.observacoes_acolhimento;
  document.getElementById("modalMapLink").href = local.link_mapa;

  document.getElementById("modalServices").innerHTML = local.servicos
    .map((s) => `<span class="tag">${servicoLabels[s] || s}</span>`)
    .join("");

  document.getElementById("localModal").hidden = false;
}

function closeModal() {
  document.getElementById("localModal").hidden = true;
}

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("localModal").addEventListener("click", (e) => {
  if (e.target.id === "localModal") closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const modal = document.getElementById("localModal");
    if (!modal.hidden) {
      closeModal();
      return;
    }
    const isSafeExitActive = document.getElementById("panel-saida-rapida").classList.contains("active");
    if (isSafeExitActive) {
      goToHome();
    } else {
      triggerQuickExit();
    }
  }
});

function renderLocais() {
  const query = normalizeText(document.getElementById("searchLocais").value);
  const grid = document.getElementById("locaisGrid");
  const countEl = document.getElementById("resultsCount");

  const filtered = locais.filter((local) => {
    const matchesService = !selectedService || local.servicos.includes(selectedService);
    const searchableText = normalizeText([
      local.nome,
      local.tipo_unidade,
      local.bairro,
      local.cidade,
      local.observacoes_acolhimento,
      ...local.servicos.map((s) => servicoLabels[s] || s)
    ].join(" "));
    return matchesService && (!query || searchableText.includes(query));
  });

  countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "local encontrado" : "locais encontrados"}`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        Nenhum local corresponde ao filtro atual. Tente limpar os filtros ou buscar por outro bairro ou atividade.
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (local) => `
      <article class="card" data-local-id="${local.id}">
        <div>
          <div class="card-top">
            <div>
              <h2 class="card-title">${local.nome}</h2>
              <p class="card-sub">${local.bairro} • ${local.cidade}</p>
            </div>
            <span class="badge">${local.tipo_unidade}</span>
          </div>
          <div class="tags" style="margin-top: 10px;">
            ${local.servicos.map((s) => `<span class="tag">${servicoLabels[s] || s}</span>`).join("")}
          </div>
          <div class="obs" style="margin-top: 10px;">
            ${local.observacoes_acolhimento}
          </div>
        </div>
        <div class="card-footer">
          <span>${local.horarios}</span>
          <span style="color: var(--primary); font-weight: 600;">Ver detalhes</span>
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => {
      const found = locais.find((item) => item.id === card.dataset.localId);
      if (found) openLocalModal(found);
    });
  });
}

function renderInformacoes() {
  const query = normalizeText(document.getElementById("searchInfo").value);
  const grid = document.getElementById("informacoesGrid");

  const filtered = topicos.filter((item) => {
    const text = normalizeText([
      item.categoria,
      item.titulo,
      item.resumo,
      item.quando_procurar_ajuda,
      ...(item.tags || [])
    ].join(" "));
    return !query || text.includes(query);
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        Nenhuma orientação encontrada para esse termo.
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
      <article class="card card-info-only">
        <div>
          <span class="badge">${item.categoria}</span>
          <h2 class="card-title" style="margin-top: 8px;">${item.titulo}</h2>
          <p class="card-sub" style="color: var(--text); font-size: 0.9rem; margin-top: 6px;">
            ${item.resumo}
          </p>
          <div class="info-detail">
            <strong>Quando procurar ajuda:</strong> ${item.quando_procurar_ajuda}
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

document.getElementById("searchLocais").addEventListener("input", renderLocais);
document.getElementById("searchInfo").addEventListener("input", renderInformacoes);
document.getElementById("clearFiltersBtn").addEventListener("click", () => {
  selectedService = null;
  selectedGuide = null;
  document.getElementById("searchLocais").value = "";
  document.querySelectorAll(".guide-btn").forEach((btn) => btn.classList.remove("active"));
  document.getElementById("guideFeedback").hidden = true;
  renderServiceChips();
  renderLocais();
});

renderServiceChips();
renderLocais();
renderInformacoes();