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

  // --- Lançados em 2026-12-22 (aprovados pelo dono; custo/fornecedor fora daqui) ---
  {
    id: 13,
    nome: "Luminária G Speaker com Som Bluetooth e Carregador por Indução",
    categoria: "Setup",
    preco: 79.9,
    descricao:
      "Caixa de som Bluetooth, carregador por indução de 15 W e luz LED RGB em um só aparelho. Perfeita para o setup e para a cabeceira. Cor enviada conforme o estoque (preto ou branco).",
    variacoes: ["Preto ou branco (conforme estoque)"],
    foto: "https://www.utimix.com/wp-content/uploads/2023/08/oferta-luminaria-g-speaker-caixa-de-som-carregador-por-inducao.jpg",
    icone: "luminaria",
    prazo: "5 a 10 dias úteis",
    destaque: true,
  },
  {
    id: 14,
    nome: "Mini Game Portátil Sup Game Box Plus 400 Jogos",
    categoria: "Periféricos",
    preco: 49.9,
    descricao:
      "Console portátil com 400 jogos clássicos, tela LCD de 3 polegadas e cabo AV para ligar na TV. Nostalgia pura no bolso.",
    variacoes: ["Preto"],
    foto: "https://www.utimix.com/wp-content/uploads/2020/11/mini-game-portatil-sup-game-box-plus-com-400-jogos-800x800.jpg",
    icone: "controle",
    prazo: "5 a 10 dias úteis",
    destaque: true,
  },
  {
    id: 15,
    nome: "Kit Gravação 4 em 1 com LED, Microfone e Controle Bluetooth",
    categoria: "Áudio",
    preco: 39.9,
    descricao:
      "Tripé de mesa, mini LED, microfone de lapela, suporte para celular e controle remoto Bluetooth. Ideal para vídeos, lives e TikTok. Pilhas AAA não inclusas.",
    variacoes: ["Preto"],
    foto: "https://www.utimix.com/wp-content/uploads/2025/01/kit-gravacao-4-em-1-com-controle-remoto-suporte-celular-led-e-microfone-400x400.jpg",
    icone: "fone",
    prazo: "5 a 10 dias úteis",
  },
  {
    id: 16,
    nome: "Projetor de Estrelas Star Master 360º",
    categoria: "Setup",
    preco: 36.9,
    descricao:
      "Projeta um céu estrelado no teto e nas paredes, com rotação de 360 graus. Funciona via USB ou pilhas AAA (não inclusas). Cor enviada conforme o estoque.",
    variacoes: ["Cor sortida (conforme estoque)"],
    foto: "https://http2.mlstatic.com/D_NQ_NP_757305-MLB76435979297_052024-O.webp",
    icone: "luminaria",
    prazo: "5 a 10 dias úteis",
  },
  {
    id: 17,
    nome: "Abajur Cristal RGB Touch 16 Cores Recarregável",
    categoria: "Setup",
    preco: 31.9,
    descricao:
      "Luminária de cristal sem fio com toque para trocar entre 16 cores RGB e bateria recarregável. Visual premium para mesa de cabeceira e setup.",
    variacoes: ["Cristal RGB"],
    foto: "https://www.utimix.com/wp-content/uploads/2026/02/abajur-luminaria-touch-sem-fio-cristal-rgb-16-cores-400x400.png",
    icone: "luminaria",
    prazo: "5 a 10 dias úteis",
  },
  {
    id: 18,
    nome: "Fita LED RGB 2 Metros USB com Controle Remoto",
    categoria: "Setup",
    preco: 20.9,
    descricao:
      "Fita LED RGB autoadesiva de 2 metros, alimentação USB e controle remoto para trocar cor e efeito. O toque final do setup.",
    variacoes: ["2 metros"],
    foto: "https://cdn.allware.com/images/cee3d0ae-4750-4af2-8579-367ad6b3cc1b",
    icone: "luminaria",
    prazo: "5 a 10 dias úteis",
  },
  {
    id: 19,
    nome: "Microfone Karaokê Bluetooth com LED RGB e Alto-Falante",
    categoria: "Áudio",
    preco: 44.9,
    descricao:
      "Microfone sem fio Bluetooth com alto-falante de 5 W, LED RGB, 4 efeitos de voz e entradas USB/SD. Cor enviada conforme o estoque.",
    variacoes: ["Cor conforme estoque"],
    foto: "https://www.utimix.com/wp-content/uploads/2023/03/oferta-microfone-musical-karaoke-infantil-sem-fio-com-bluetooth-e-alto-falante-400x400.jpg",
    icone: "fone",
    prazo: "5 a 10 dias úteis",
  },
  {
    id: 20,
    nome: "Power Bank MagSafe Magnético 5.000 mAh para iPhone",
    categoria: "Eletrônicos",
    preco: 44.9,
    descricao:
      "Bateria magnética sem fio de 5.000 mAh para iPhone (encaixe magnético nos modelos 12 em diante; no 11, use capa MagSafe). Cabo não incluso.",
    variacoes: ["Branco"],
    foto: "https://www.utimix.com/wp-content/uploads/2023/05/carregador-magsafe-por-inducao-sem-fio-compativel-com-iphone-400x400.jpg",
    icone: "powerbank",
    prazo: "5 a 10 dias úteis",
  },
];
