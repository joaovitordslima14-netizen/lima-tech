// ============================================================
// LIMA Tech — Catálogo de produtos (arquivo editável pelo dono)
// ============================================================
// COMO EDITAR:
// - Para mudar preço/nome/descrição: altere os campos abaixo e salve.
// - "preco" é o preço cheio em reais (ex.: 149.90). O preço no Pix
//   (5% off) é calculado automaticamente pelo site.
// - "variacoes": lista de opções que o cliente escolhe (cor/modelo).
// - "foto": caminho de uma imagem (ex.: "assets/img/teclado.jpg").
//   Se deixar vazio (""), o site mostra uma ilustração gerada.
// - "icone": desenho usado quando não há foto
//   (teclado, mouse, headset, mousepad, suporte, luminaria,
//    hub, carregador, fone, controle, powerbank, notebook).
// - "prazo": prazo estimado de entrega mostrado ao cliente.
// - Para adicionar produto: copie um bloco { ... }, cole no fim
//   da lista, troque o "id" por um número novo e ajuste os dados.
// - Para tirar um produto do ar: apague o bloco dele.
//
// IMPORTANTE: NÃO coloque aqui custo nem link do fornecedor.
// Este arquivo vai para o repositório PÚBLICO do GitHub.
// Custo/fornecedor ficam só no painel do app do Muse.
// ============================================================

window.LOJA = {
  nome: "LIMA Tech",
  whatsapp: "5551991591976", // DDI + DDD + número, só dígitos
  descontoPix: 0.05, // 5%
  // Frete estimado por região (R$) — ajuste conforme o fornecedor.
  fretePorRegiao: {
    Sul: 19.9,
    Sudeste: 24.9,
    "Centro-Oeste": 29.9,
    Nordeste: 34.9,
    Norte: 44.9,
  },
};

window.PRODUTOS = [
  {
    id: 1,
    nome: "Teclado Mecânico RGB 75% Hot-Swap",
    categoria: "Periféricos",
    preco: 229.9,
    descricao:
      "Layout 75% compacto, switches mecânicos hot-swap (troque sem soldar), keycaps PBT e iluminação RGB configurável. Cabo USB-C removível.",
    variacoes: ["Switch Red (linear)", "Switch Brown (tátil)", "Switch Blue (clicky)"],
    foto: "",
    icone: "teclado",
    prazo: "5 a 10 dias úteis",
    destaque: true,
  },
  {
    id: 2,
    nome: "Mouse Gamer 26.000 DPI Ultralight",
    categoria: "Periféricos",
    preco: 149.9,
    descricao:
      "Sensor óptico de 26.000 DPI, apenas 58 g, switches ópticos e polling de 1000 Hz. Ideal para FPS competitivo.",
    variacoes: ["Preto", "Branco"],
    foto: "",
    icone: "mouse",
    prazo: "5 a 10 dias úteis",
    destaque: true,
  },
  {
    id: 3,
    nome: "Headset Gamer 7.1 com Microfone Removível",
    categoria: "Áudio",
    preco: 199.9,
    descricao:
      "Drivers de 50 mm, som surround 7.1 virtual, microfone removível com cancelamento de ruído e almofadas de memory foam.",
    variacoes: ["Preto", "Preto/Ciano"],
    foto: "",
    icone: "headset",
    prazo: "5 a 10 dias úteis",
    destaque: true,
  },
  {
    id: 4,
    nome: "Mousepad Gamer XXL 900×400 mm",
    categoria: "Periféricos",
    preco: 79.9,
    descricao:
      "Superfície de tecido de alta precisão, base emborrachada antiderrapante e bordas costuradas. Cobre teclado e mouse.",
    variacoes: ["Preto liso", "Preto com logo"],
    foto: "",
    icone: "mousepad",
    prazo: "5 a 10 dias úteis",
  },
  {
    id: 5,
    nome: "Suporte de Headset com Hub USB e RGB",
    categoria: "Setup",
    preco: 119.9,
    descricao:
      "Base estável com iluminação RGB, 2 portas USB e saída de áudio. Organiza o setup e carrega o celular.",
    variacoes: ["Preto"],
    foto: "",
    icone: "suporte",
    prazo: "5 a 10 dias úteis",
  },
  {
    id: 6,
    nome: "Suporte Ergonômico para Notebook em Alumínio",
    categoria: "Setup",
    preco: 99.9,
    descricao:
      "Alumínio dobrável com 6 níveis de altura, compatível com notebooks de 10\" a 17\". Melhora a postura e a ventilação.",
    variacoes: ["Cinza espacial", "Prata"],
    foto: "",
    icone: "notebook",
    prazo: "5 a 10 dias úteis",
  },
  {
    id: 7,
    nome: "Luminária LED de Setup com Controle",
    categoria: "Setup",
    preco: 89.9,
    descricao:
      "Barra de luz LED com temperatura de cor ajustável (quente a fria), controle remoto e alimentação USB. Sem reflexo na tela.",
    variacoes: ["40 cm", "50 cm"],
    foto: "",
    icone: "luminaria",
    prazo: "5 a 10 dias úteis",
  },
  {
    id: 8,
    nome: "Hub USB-C 7 em 1 (HDMI 4K + Leitor SD)",
    categoria: "Eletrônicos",
    preco: 139.9,
    descricao:
      "HDMI 4K, 2× USB 3.0, leitor SD/microSD e carregamento PD de 100 W. Corpo em alumínio.",
    variacoes: ["Cinza espacial"],
    foto: "",
    icone: "hub",
    prazo: "5 a 10 dias úteis",
  },
  {
    id: 9,
    nome: "Carregador Turbo 65 W GaN (2× USB-C + USB-A)",
    categoria: "Eletrônicos",
    preco: 109.9,
    descricao:
      "Tecnologia GaN: pequeno, esquenta menos e carrega notebook, celular e fone ao mesmo tempo. Cabo USB-C incluso.",
    variacoes: ["Preto", "Branco"],
    foto: "",
    icone: "carregador",
    prazo: "5 a 10 dias úteis",
  },
  {
    id: 10,
    nome: "Fone Bluetooth TWS com Estojo de Carga",
    categoria: "Áudio",
    preco: 129.9,
    descricao:
      "Bluetooth 5.3, até 30 h de bateria com o estojo, microfone para chamadas e resistência a respingos (IPX5).",
    variacoes: ["Preto", "Branco"],
    foto: "",
    icone: "fone",
    prazo: "5 a 10 dias úteis",
  },
  {
    id: 11,
    nome: "Controle Sem Fio para PC e Celular",
    categoria: "Periféricos",
    preco: 179.9,
    descricao:
      "Conexão Bluetooth e dongle 2.4 GHz, gatilhos analógicos, vibração dupla e bateria recarregável via USB-C.",
    variacoes: ["Preto", "Branco", "Transparente"],
    foto: "",
    icone: "controle",
    prazo: "5 a 10 dias úteis",
  },
  {
    id: 12,
    nome: "Power Bank 20.000 mAh Carga Rápida 22,5 W",
    categoria: "Eletrônicos",
    preco: 119.9,
    descricao:
      "20.000 mAh com carga rápida de 22,5 W, display de bateria e duas saídas para carregar dois aparelhos.",
    variacoes: ["Preto"],
    foto: "",
    icone: "powerbank",
    prazo: "5 a 10 dias úteis",
  },
];
