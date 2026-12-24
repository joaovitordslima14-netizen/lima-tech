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
    foto: "https://img.terabyteshop.com.br/produto/g/teclado-gamer-superframe-ribbon-rgb-switch-red-75-abnt2-hot-swap-com-fio-blackgrey_196237.jpg",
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
    foto: "https://boletando.com/wp-content/uploads/2026/02/mouse-gamer-redragon-neva-pro-wireless-preto-ultraleve-54g-paw3395-26000-dpi-preto-1771118075822-866x1024.webp",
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
    foto: "https://down-br.img.susercontent.com/file/d6652858cfc7a46a1b2d1124017188a2",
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
    foto: "https://m.media-amazon.com/images/I/614v80hWGzL._AC_UL960_FMwebp_QL65_.jpg",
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
    foto: "https://down-br.img.susercontent.com/file/sg-11134201-7rdyq-lzail9uf6do7b3",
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
    foto: "https://http2.mlstatic.com/D_Q_NP_2X_722911-MLB47428694761_092021-E-suporte-de-notebook-articulado-aluminio-dobravel-ergonomico.webp",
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
    foto: "https://http2.mlstatic.com/D_NQ_NP_932563-MLA105176868561_012026-O.webp",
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
    foto: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-lvkmx6n4077318",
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
    foto: "https://images.kabum.com.br/produtos/fotos/sync_mirakl/874421/xlarge/Carregador-Turbo-65w-Gan-Ec-21-Power-Preto-Intelbras_1787860425.jpg",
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
    foto: "https://down-br.img.susercontent.com/file/sg-11134201-7rbmg-llxhwvs6hd7ndc",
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
    foto: "https://down-br.img.susercontent.com/file/sg-11134201-7rdyu-lzzhb1zstpwi91",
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
    foto: "https://http2.mlstatic.com/D_Q_NP_2X_834457-MLA94920235584_102025-V.jpeg",
    icone: "powerbank",
    prazo: "5 a 10 dias úteis",
  },

  // --- Lançados em 2026-12-22 via marketplace (aprovados pelo dono; custo/link fora daqui) ---
  {
    id: 13,
    nome: "Luminária G Speaker com Relógio, Som Bluetooth e Carregador por Indução",
    categoria: "Setup",
    preco: 64.9,
    descricao:
      "Relógio, caixa de som Bluetooth, luz LED RGB e carregador por indução em um só aparelho. Perfeita para a cabeceira e para o setup.",
    variacoes: ["Branco"],
    foto: "https://mms.img.susercontent.com/sg-11134201-7rdyx-mdq5d0cm8riibc",
    icone: "luminaria",
    prazo: "5 a 12 dias úteis",
    destaque: true,
  },
  {
    id: 14,
    nome: "Kit Tripé Estabilizador 5 em 1 com Microfone e Controle Bluetooth",
    categoria: "Áudio",
    preco: 39.9,
    descricao:
      "Tripé estabilizador com microfone de lapela, suporte para celular e controle remoto Bluetooth. Ideal para vídeos, lives e TikTok.",
    variacoes: ["Preto"],
    foto: "https://mms.img.susercontent.com/br-11134207-820lm-mnoe43va0ydc68",
    icone: "fone",
    prazo: "5 a 12 dias úteis",
  },
  {
    id: 15,
    nome: "Mini Projetor Astronauta Galáxia com Controle",
    categoria: "Setup",
    preco: 59.9,
    descricao:
      "Projeta estrelas e nebulosa no teto e nas paredes, com controle remoto para trocar cor e efeito. O clássico viral do quarto gamer.",
    variacoes: ["Astronauta"],
    foto: "https://mms.img.susercontent.com/br-11134207-820m3-mnvinr4d5e6988",
    icone: "luminaria",
    prazo: "5 a 12 dias úteis",
    destaque: true,
  },
  {
    id: 16,
    nome: "Abajur Cristal RGB 16 Cores Touch Recarregável com Controle",
    categoria: "Setup",
    preco: 44.9,
    descricao:
      "Luminária de cristal sem fio com toque e controle para trocar entre 16 cores RGB, bateria recarregável. Visual premium para mesa e setup.",
    variacoes: ["Cristal RGB"],
    foto: "https://mms.img.susercontent.com/br-11134207-820lc-mu3ji4x5e0owbf",
    icone: "luminaria",
    prazo: "5 a 12 dias úteis",
  },
  {
    id: 17,
    nome: "Fita LED RGB 5 Metros USB com Controle Remoto",
    categoria: "Setup",
    preco: 32.9,
    descricao:
      "Fita LED RGB de 5 metros, alimentação USB e controle remoto para trocar cor e efeito. O toque final do setup.",
    variacoes: ["5 metros"],
    foto: "https://down-br.img.susercontent.com/file/br-11134207-820lt-mvg2tonvxrera0@resize_w250_nl.webp",
    icone: "luminaria",
    prazo: "5 a 12 dias úteis",
  },
  {
    id: 18,
    nome: "Microfone Karaokê Bluetooth WS-858 com LED e Efeito de Voz",
    categoria: "Áudio",
    preco: 42.9,
    descricao:
      "Microfone sem fio Bluetooth com alto-falante, LED e efeitos de voz. Cor enviada conforme o estoque.",
    variacoes: ["Cor conforme estoque"],
    foto: "https://down-br.img.susercontent.com/file/sg-11134201-823rr-moqkjr4lglxeb3@resize_w250_nl.webp",
    icone: "fone",
    prazo: "5 a 12 dias úteis",
  },
  {
    id: 19,
    nome: "Cooler Celular Gamer RGB 5.500 RPM USB",
    categoria: "Periféricos",
    preco: 49.9,
    descricao:
      "Ventoinha de resfriamento para celular com LED RGB e 5.500 RPM, alimentação USB. Jogue sem o aparelho esquentar na mão.",
    variacoes: ["RGB"],
    foto: "https://mms.img.susercontent.com/br-11134207-820lj-moy76vhfft37f0",
    icone: "hub",
    prazo: "5 a 12 dias úteis",
    destaque: true,
  },
  {
    id: 20,
    nome: "Power Bank MagSafe Magnético 5.000 mAh para iPhone",
    categoria: "Eletrônicos",
    preco: 49.9,
    descricao:
      "Bateria magnética sem fio de 5.000 mAh para iPhone (encaixe magnético nos modelos 12 em diante; no 11, use capa MagSafe).",
    variacoes: ["Branco"],
    foto: "https://mms.img.susercontent.com/br-11134207-7r98o-m1mul9h55uwa1d",
    icone: "powerbank",
    prazo: "5 a 12 dias úteis",
  },

  // --- Lançados em 2026-12-24 via marketplace (aprovados pelo dono; custo/link fora daqui) ---
  {
    id: 21,
    nome: "Placa de Captura HDMI USB 4K/1080p",
    categoria: "Eletrônicos",
    preco: 44.9,
    descricao:
      "Capture vídeo de console, câmera ou notebook pelo USB para lives, gravações e reuniões. Entrada HDMI com suporte a sinal 4K e captura em 1080p.",
    variacoes: ["Padrão"],
    foto: "https://down-br.img.susercontent.com/file/br-11134201-7r98o-m4b26jry8c7gce.webp",
    icone: "hub",
    prazo: "5 a 12 dias úteis",
  },
  {
    id: 22,
    nome: "Microfone Condensador USB/P2 com Tripé",
    categoria: "Áudio",
    preco: 69.9,
    descricao:
      "Microfone condensador com tripé de mesa para lives, podcast, gravações e reuniões no PC. Conexão USB/P2, pronto para usar no setup.",
    variacoes: ["Padrão"],
    foto: "https://down-br.img.susercontent.com/file/sg-11134201-7ra0k-mcnm7faj8h9w4b.webp",
    icone: "fone",
    prazo: "5 a 12 dias úteis",
    destaque: true,
  },
  {
    id: 23,
    nome: "Webcam Full HD 1080p com Microfone",
    categoria: "Periféricos",
    preco: 47.9,
    descricao:
      "Webcam Full HD 1080p com microfone embutido para PC e notebook. Ideal para reuniões, aulas, lives e chamadas de vídeo.",
    variacoes: ["Padrão"],
    foto: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m2n9g0x1g8z5b0.webp",
    icone: "notebook",
    prazo: "5 a 12 dias úteis",
  },
  {
    id: 24,
    nome: "Relógio Despertador Digital de Mesa LED Colorido",
    categoria: "Setup",
    preco: 47.9,
    descricao:
      "Relógio digital de mesa preto com display LED colorido, perfeito para setup e cabeceira. Pilhas AAA não inclusas.",
    variacoes: ["Preto"],
    foto: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m4y1c3d4m0a1f3.webp",
    icone: "luminaria",
    prazo: "5 a 12 dias úteis",
  },
  {
    id: 25,
    nome: "Adaptador USB-C para HDMI 4K",
    categoria: "Eletrônicos",
    preco: 49.9,
    descricao:
      "Ligue celular, tablet ou notebook com USB-C na TV ou monitor via HDMI, com suporte a imagem 4K. Ótimo para filmes, apresentações e jogos na tela grande.",
    variacoes: ["Padrão"],
    foto: "https://down-br.img.susercontent.com/file/sg-11134201-824h5-md2sz9e1y1dbe2.webp",
    icone: "hub",
    prazo: "5 a 12 dias úteis",
  },
  {
    id: 26,
    nome: "Mini Aspirador de Mesa USB Recarregável",
    categoria: "Setup",
    preco: 52.9,
    descricao:
      "Mini aspirador recarregável via USB para limpar mesa, teclado e cantinhos do setup sem fio e sem sujeira.",
    variacoes: ["Padrão"],
    foto: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-lx6j3c6v3r8v2b.webp",
    icone: "hub",
    prazo: "5 a 12 dias úteis",
  },
  {
    id: 27,
    nome: "Apoio de Pulso Ergonômico para Teclado",
    categoria: "Periféricos",
    preco: 37.9,
    descricao:
      "Apoio de pulso em espuma de 46,5 × 10,5 cm para digitar e jogar com mais conforto, reduzindo a pressão nos pulsos durante o uso do teclado.",
    variacoes: ["Padrão"],
    foto: "https://img-edg.joomcdn.net/dca29525621646028f2c43d5504fea6bf83d755a_original.jpeg",
    icone: "teclado",
    prazo: "5 a 12 dias úteis",
  },
];
