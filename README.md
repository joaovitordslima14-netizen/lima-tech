# LIMA Tech — loja estática (GitHub Pages)

Vitrine de eletrônicos e gamer em HTML/CSS/JS puro, sem backend.
O cliente monta a sacola, preenche o endereço e o pedido chega no
WhatsApp da loja **(51) 99159-1976** já formatado. Pagamento via Pix
manual, confirmado na conversa. Sem gateway, sem custo mensal.

> O painel completo do dono (custo, link do fornecedor, margem,
> pedidos) continua no app do Muse. **Nunca** coloque custo nem link
> de fornecedor neste repositório: ele é público.

## Estrutura

```
index.html              página da loja
assets/css/styles.css   visual (tema dark grafite + acento ciano)
assets/js/produtos.js   catálogo editável + configurações da loja
assets/js/app.js        busca, filtro, sacola, checkout, WhatsApp
```

## Como editar produtos

Abra `assets/js/produtos.js` — o topo do arquivo explica tudo em
pt-BR. Resumo:

- **Preço**: campo `preco` (preço cheio). O preço no Pix (−5%) é
  calculado sozinho. Para mudar o desconto, ajuste `descontoPix`.
- **Foto**: campo `foto` com o caminho da imagem
  (ex.: `assets/img/teclado.jpg`). Vazio = ilustração gerada.
- **Variações**: campo `variacoes` (cor/modelo que o cliente escolhe).
- **Frete**: tabela `fretePorRegiao` (estimativa por região do CEP).
- **WhatsApp da loja**: campo `whatsapp` (só dígitos, com DDI 55).

⚠️ Os 12 produtos atuais são exemplos com **preços estimados**.
Antes da primeira venda, confirme fornecedor, custo real, estoque e
garantia de cada item e ajuste os preços. Não venda contra custo não
confirmado.

## Como publicar no GitHub Pages

1. Crie o repositório (ex.: `lima-tech`) e suba estes arquivos na
   branch `main`.
2. No GitHub: **Settings → Pages → Build and deployment →
   Deploy from a branch → `main` / (root)** → Save.
3. Em 1–2 minutos a loja fica em
   `https://joaovitordslima14-netizen.github.io/lima-tech/`.

Os caminhos são relativos, então funciona nesse subpath sem ajuste.

## Testar localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Limitações da versão estática

- Sem painel do dono, sem monitoramento automático de preço/estoque
  do fornecedor e sem registro de pedidos — isso fica no app do Muse.
- Frete é estimativa por região (sem integração com Correios/Melhor
  Envio); confirme o valor real na conversa antes de fechar o pedido.
- Estoque não é controlado: confira a disponibilidade no fornecedor
  ao receber cada pedido, antes de confirmar o pagamento.
