// LIMA Tech — vitrine estática: busca, filtro, sacola e checkout via WhatsApp.
(function () {
  "use strict";
  const LOJA = window.LOJA;
  const PRODUTOS = window.PRODUTOS;
  const $ = (s) => document.querySelector(s);
  const fmt = (v) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const precoPix = (p) => p * (1 - LOJA.descontoPix);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  // Ilustrações SVG locais (usadas quando o produto não tem foto).
  const ICONES = {
    teclado: '<rect x="4" y="26" width="72" height="28" rx="5"/><rect x="10" y="32" width="8" height="6"/><rect x="22" y="32" width="8" height="6"/><rect x="34" y="32" width="8" height="6"/><rect x="46" y="32" width="8" height="6"/><rect x="58" y="32" width="8" height="6"/><rect x="22" y="43" width="36" height="6"/>',
    mouse: '<rect x="26" y="12" width="28" height="56" rx="14"/><line x1="40" y1="12" x2="40" y2="30"/>',
    headset: '<path d="M16 52v-8a24 24 0 0 1 48 0v8"/><rect x="10" y="48" width="14" height="22" rx="5"/><rect x="56" y="48" width="14" height="22" rx="5"/><path d="M63 70v4a8 8 0 0 1-8 8H44"/>',
    mousepad: '<rect x="6" y="24" width="68" height="34" rx="5"/><rect x="46" y="32" width="18" height="18" rx="9"/>',
    suporte: '<path d="M24 34a16 16 0 0 1 32 0"/><rect x="18" y="30" width="10" height="16" rx="4"/><rect x="52" y="30" width="10" height="16" rx="4"/><line x1="40" y1="50" x2="40" y2="68"/><rect x="24" y="68" width="32" height="6" rx="3"/>',
    notebook: '<rect x="14" y="18" width="52" height="36" rx="4"/><path d="M8 66h64l-6-8H14z"/>',
    luminaria: '<rect x="12" y="20" width="56" height="10" rx="5"/><line x1="40" y1="30" x2="40" y2="62"/><rect x="26" y="62" width="28" height="6" rx="3"/><line x1="24" y1="40" x2="18" y2="48"/><line x1="40" y1="42" x2="40" y2="52"/><line x1="56" y1="40" x2="62" y2="48"/>',
    hub: '<rect x="10" y="34" width="60" height="16" rx="6"/><rect x="18" y="40" width="10" height="5"/><rect x="34" y="40" width="10" height="5"/><rect x="50" y="40" width="10" height="5"/>',
    carregador: '<rect x="26" y="24" width="28" height="34" rx="7"/><line x1="34" y1="24" x2="34" y2="14"/><line x1="46" y1="24" x2="46" y2="14"/><path d="M42 34l-7 10h6l-3 8 8-11h-6z"/>',
    fone: '<circle cx="28" cy="34" r="11"/><path d="M28 45v16a7 7 0 0 0 14 0"/><circle cx="58" cy="34" r="11"/><path d="M58 45v10"/>',
    controle: '<path d="M24 28h32a16 16 0 0 1 15 20l-3 10a8 8 0 0 1-13 4l-5-6H30l-5 6a8 8 0 0 1-13-4l-3-10a16 16 0 0 1 15-20z"/><line x1="26" y1="40" x2="26" y2="50"/><line x1="21" y1="45" x2="31" y2="45"/><circle cx="54" cy="40" r="2.6"/><circle cx="61" cy="47" r="2.6"/>',
    powerbank: '<rect x="24" y="12" width="32" height="56" rx="8"/><rect x="32" y="20" width="16" height="8" rx="2"/><path d="M42 38l-7 10h6l-3 8 8-11h-6z"/>',
  };
  function mediaHTML(p) {
    if (p.foto) return `<img src="${esc(p.foto)}" alt="${esc(p.nome)}" loading="lazy">`;
    const desenho = ICONES[p.icone] || ICONES.hub;
    return `<svg viewBox="0 0 80 84" fill="none" stroke="#0e7490" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${esc(p.nome)}">${desenho}</svg>`;
  }

  // ---------- Estado ----------
  let categoria = "Todos";
  let busca = "";
  let ordem = "relevancia";
  let sacola = [];
  try {
    sacola = JSON.parse(localStorage.getItem("lima-tech-sacola") || "[]");
    if (!Array.isArray(sacola)) sacola = [];
  } catch (_) {
    sacola = [];
  }
  const salvarSacola = () =>
    localStorage.setItem("lima-tech-sacola", JSON.stringify(sacola));

  // ---------- Vitrine ----------
  function categorias() {
    return ["Todos", ...new Set(PRODUTOS.map((p) => p.categoria))];
  }
  function renderCats() {
    $("#cats").innerHTML = categorias()
      .map(
        (c) =>
          `<button class="cat${c === categoria ? " active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`
      )
      .join("");
    document.querySelectorAll("[data-cat]").forEach((b) =>
      b.addEventListener("click", () => {
        categoria = b.dataset.cat;
        renderCats();
        renderGrid();
      })
    );
  }
  function listaFiltrada() {
    let lista = PRODUTOS.filter(
      (p) =>
        (categoria === "Todos" || p.categoria === categoria) &&
        (p.nome + " " + p.categoria + " " + p.descricao)
          .toLowerCase()
          .includes(busca.toLowerCase())
    );
    if (ordem === "menor") lista = [...lista].sort((a, b) => a.preco - b.preco);
    if (ordem === "maior") lista = [...lista].sort((a, b) => b.preco - a.preco);
    if (ordem === "relevancia")
      lista = [...lista].sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0));
    return lista;
  }
  function renderGrid() {
    const lista = listaFiltrada();
    $("#grid").innerHTML = lista.length
      ? lista
          .map(
            (p) => `
        <article class="card">
          <div class="card-media">${mediaHTML(p)}</div>
          <div class="card-body">
            <span class="card-cat">${esc(p.categoria)}</span>
            <h3 class="card-name">${esc(p.nome)}</h3>
            <span class="card-prazo">Entrega estimada: ${esc(p.prazo)}</span>
            <span class="price-old">${fmt(p.preco)}</span>
            <span class="price-pix">${fmt(precoPix(p.preco))} <small>no Pix −5%</small></span>
            <div class="card-actions">
              <button class="btn btn-ghost" data-ver="${p.id}">Detalhes</button>
              <button class="btn btn-primary" data-add="${p.id}">Adicionar</button>
            </div>
          </div>
        </article>`
          )
          .join("")
      : `<p class="empty">Nenhum produto encontrado. Tente outra busca ou categoria.</p>`;
    document.querySelectorAll("[data-ver]").forEach((b) =>
      b.addEventListener("click", () => abrirProduto(+b.dataset.ver))
    );
    document.querySelectorAll("[data-add]").forEach((b) =>
      b.addEventListener("click", () => {
        const p = PRODUTOS.find((x) => x.id === +b.dataset.add);
        adicionar(p, p.variacoes[0], 1);
      })
    );
  }

  // ---------- Modal do produto ----------
  let modalProduto = null;
  let modalVariacao = "";
  let modalQtd = 1;
  function abrirProduto(id) {
    modalProduto = PRODUTOS.find((p) => p.id === id);
    if (!modalProduto) return;
    modalVariacao = modalProduto.variacoes[0];
    modalQtd = 1;
    renderModal();
    $("#overlay").classList.add("open");
  }
  function renderModal() {
    const p = modalProduto;
    $("#modal").innerHTML = `
      <button class="modal-close" id="modal-close" aria-label="Fechar">✕</button>
      <div class="modal-media">${mediaHTML(p)}</div>
      <span class="card-cat">${esc(p.categoria)}</span>
      <h2>${esc(p.nome)}</h2>
      <p class="desc">${esc(p.descricao)}</p>
      <p class="desc">Entrega estimada: <strong>${esc(p.prazo)}</strong> após a confirmação do pagamento. Garantia e troca conforme a política da loja.</p>
      <p class="var-label">Variação</p>
      <div class="vars">${p.variacoes
        .map(
          (v) =>
            `<button class="var${v === modalVariacao ? " active" : ""}" data-var="${esc(v)}">${esc(v)}</button>`
        )
        .join("")}</div>
      <div class="qty">
        <button id="q-menos" aria-label="Diminuir quantidade">−</button>
        <span>${modalQtd}</span>
        <button id="q-mais" aria-label="Aumentar quantidade">+</button>
      </div>
      <span class="price-old">${fmt(p.preco)}</span><br>
      <span class="price-pix">${fmt(precoPix(p.preco))} <small>no Pix −5%</small></span>
      <div class="card-actions" style="margin-top:14px">
        <button class="btn btn-primary" id="modal-add">Adicionar à sacola</button>
      </div>`;
    $("#modal-close").addEventListener("click", fecharModal);
    document.querySelectorAll("[data-var]").forEach((b) =>
      b.addEventListener("click", () => {
        modalVariacao = b.dataset.var;
        renderModal();
      })
    );
    $("#q-menos").addEventListener("click", () => {
      modalQtd = Math.max(1, modalQtd - 1);
      renderModal();
    });
    $("#q-mais").addEventListener("click", () => {
      modalQtd = Math.min(99, modalQtd + 1);
      renderModal();
    });
    $("#modal-add").addEventListener("click", () => {
      adicionar(p, modalVariacao, modalQtd);
      fecharModal();
    });
  }
  function fecharModal() {
    $("#overlay").classList.remove("open");
  }
  $("#overlay").addEventListener("click", (e) => {
    if (e.target.id === "overlay") fecharModal();
  });

  // ---------- Sacola ----------
  function adicionar(p, variacao, qtd) {
    const item = sacola.find((i) => i.id === p.id && i.variacao === variacao);
    if (item) item.qtd += qtd;
    else sacola.push({ id: p.id, variacao, qtd });
    salvarSacola();
    renderSacola();
    toast(`${p.nome} adicionado à sacola`);
  }
  function itensDetalhados() {
    return sacola
      .map((i) => ({ ...i, produto: PRODUTOS.find((p) => p.id === i.id) }))
      .filter((i) => i.produto);
  }
  function subtotal() {
    return itensDetalhados().reduce((s, i) => s + i.produto.preco * i.qtd, 0);
  }

  // Frete estimado por região a partir do CEP (faixas oficiais dos Correios).
  function regiaoDoCep(cep) {
    const d = cep.replace(/\D/g, "");
    if (d.length !== 8) return null;
    const n = parseInt(d.slice(0, 5), 10);
    if (n >= 80000 && n <= 99999) return "Sul"; // PR, SC, RS
    if (n >= 1000 && n <= 39999) return "Sudeste"; // SP, RJ, ES, MG
    if (n >= 77000 && n <= 77999) return "Norte"; // TO
    if (n >= 70000 && n <= 79999) return "Centro-Oeste"; // DF, GO, MT, MS
    if (n >= 40000 && n <= 65999) return "Nordeste"; // BA..MA (aprox.)
    if (n >= 66000 && n <= 69999) return "Norte"; // PA, AP, AM, RR, AC, RO
    return null;
  }

  function renderSacola() {
    const itens = itensDetalhados();
    const qtdTotal = itens.reduce((s, i) => s + i.qtd, 0);
    $("#cart-count").textContent = qtdTotal;
    $("#cart-count").style.display = qtdTotal ? "flex" : "none";

    $("#cart-items").innerHTML = itens.length
      ? itens
          .map(
            (i, idx) => `
        <div class="cart-item">
          <div class="thumb">${mediaHTML(i.produto)}</div>
          <div style="flex:1;min-width:0">
            <h3>${esc(i.produto.nome)}</h3>
            <p class="meta">${esc(i.variacao)} · ${fmt(i.produto.preco)} un.</p>
            <div class="row">
              <button data-menos="${idx}" aria-label="Diminuir">−</button>
              <strong>${i.qtd}</strong>
              <button data-mais="${idx}" aria-label="Aumentar">+</button>
              <strong style="margin-left:6px">${fmt(i.produto.preco * i.qtd)}</strong>
              <button class="remove" data-remover="${idx}">Remover</button>
            </div>
          </div>
        </div>`
          )
          .join("")
      : `<p class="empty">Sua sacola está vazia.<br>Escolha um produto para começar.</p>`;

    document.querySelectorAll("[data-menos]").forEach((b) =>
      b.addEventListener("click", () => {
        const i = sacola[+b.dataset.menos];
        i.qtd -= 1;
        if (i.qtd <= 0) sacola.splice(+b.dataset.menos, 1);
        salvarSacola();
        renderSacola();
      })
    );
    document.querySelectorAll("[data-mais]").forEach((b) =>
      b.addEventListener("click", () => {
        sacola[+b.dataset.mais].qtd += 1;
        salvarSacola();
        renderSacola();
      })
    );
    document.querySelectorAll("[data-remover]").forEach((b) =>
      b.addEventListener("click", () => {
        sacola.splice(+b.dataset.remover, 1);
        salvarSacola();
        renderSacola();
      })
    );
    renderResumo();
  }

  function totais() {
    const sub = subtotal();
    const desconto = sub * LOJA.descontoPix;
    const cep = $("#cep").value;
    const regiao = regiaoDoCep(cep);
    const frete = regiao ? LOJA.fretePorRegiao[regiao] : null;
    const total = sub - desconto + (frete || 0);
    return { sub, desconto, regiao, frete, total };
  }
  function renderResumo() {
    const t = totais();
    const temItens = sacola.length > 0;
    $("#summary").innerHTML = `
      <div class="line"><span>Subtotal</span><span>${fmt(t.sub)}</span></div>
      <div class="line"><span>Desconto no Pix (5%)</span><span class="off">− ${fmt(t.desconto)}</span></div>
      <div class="line"><span>Frete estimado${t.regiao ? ` (${t.regiao})` : ""}</span>
        <span>${t.frete === null ? "informe o CEP" : fmt(t.frete)}</span></div>
      <div class="line total"><span>Total no Pix</span><span>${fmt(t.total)}</span></div>
      <button class="btn btn-whats" id="btn-pedido" ${temItens ? "" : "disabled"}>
        Enviar pedido pelo WhatsApp
      </button>
      <p class="note">Pagamento via Pix confirmado no WhatsApp. Frete é uma estimativa por região e pode ser ajustado na confirmação do pedido.</p>`;
    const btn = $("#btn-pedido");
    if (btn) btn.addEventListener("click", enviarPedido);
  }

  function enviarPedido() {
    const nome = $("#nome").value.trim();
    const whats = $("#whats").value.trim();
    const cep = $("#cep").value.trim();
    const endereco = $("#endereco").value.trim();
    const cidade = $("#cidade").value.trim();
    const uf = $("#uf").value.trim().toUpperCase();
    const t = totais();
    if (!nome || !whats || !endereco || !cidade || uf.length !== 2) {
      toast("Preencha nome, WhatsApp e endereço completo para continuar.");
      return;
    }
    if (t.frete === null) {
      toast("Confira o CEP: precisamos dele para estimar o frete.");
      $("#cep").focus();
      return;
    }
    const linhas = itensDetalhados().map(
      (i) =>
        `• ${i.qtd}× ${i.produto.nome} (${i.variacao}) — ${fmt(i.produto.preco * i.qtd)}`
    );
    const msg = [
      `Olá, ${LOJA.nome}! Quero fazer um pedido:`,
      "",
      ...linhas,
      "",
      `Subtotal: ${fmt(t.sub)}`,
      `Desconto Pix (5%): − ${fmt(t.desconto)}`,
      `Frete estimado (${t.regiao}): ${fmt(t.frete)}`,
      `*Total no Pix: ${fmt(t.total)}*`,
      "",
      `Nome: ${nome}`,
      `WhatsApp: ${whats}`,
      `Endereço: ${endereco} — ${cidade}/${uf} — CEP ${cep}`,
    ].join("\n");
    const url = `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener");
  }

  // ---------- Drawer / toast ----------
  function abrirSacola() {
    $("#drawer").classList.add("open");
    $("#scrim").classList.add("open");
  }
  function fecharSacola() {
    $("#drawer").classList.remove("open");
    $("#scrim").classList.remove("open");
  }
  let toastTimer;
  function toast(texto) {
    const el = $("#toast");
    el.textContent = texto;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // ---------- Ligação dos controles ----------
  $("#busca").addEventListener("input", (e) => {
    busca = e.target.value;
    renderGrid();
  });
  $("#ordem").addEventListener("change", (e) => {
    ordem = e.target.value;
    renderGrid();
  });
  $("#cart-btn").addEventListener("click", abrirSacola);
  $("#drawer-close").addEventListener("click", fecharSacola);
  $("#scrim").addEventListener("click", fecharSacola);
  $("#cep").addEventListener("input", renderResumo);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      fecharModal();
      fecharSacola();
    }
  });

  renderCats();
  renderGrid();
  renderSacola();
})();
