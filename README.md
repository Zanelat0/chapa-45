# Chapa 45

Página de promoções em React e TypeScript, integrada ao cardápio, ao cadastro e à sacola do [projeto original](https://github.com/JcGitRsSc/projeto_2-.1).

## Executar

Use Node.js 22.12+ ou Node.js 24 e execute na pasta do projeto:

```sh
npm ci
npm run dev
```

Abra o endereço local informado no terminal e escolha **Promoções** no menu. A página também está disponível em `/promocoes`.

## Demonstrar

1. Confira a imagem, os ingredientes, os preços e a validade em um card. O selo amarelo destaca descontos de pelo menos 20%.
2. Selecione **Combos** e busque um lanche pelo nome. Experimente uma busca sem resultados e clique em **Limpar filtros**.
3. Em uma aba sem cadastro, clique em **Aproveitar promoção**. Use dados fictícios para preencher o formulário de demonstração. O app volta para as promoções após o cadastro.
4. Aproveite a promoção novamente e confira a confirmação com o seu nome. Abra a sacola para ver o item com o preço promocional.

## Dados da atividade

As ofertas reutilizam os lanches do cardápio pelo ID. Cada combo inclui uma bebida do mesmo catálogo. Os descontos são calculados a partir dos valores em centavos e exibidos com até duas casas decimais. As ofertas de demonstração valem de **01/12/2026 a 31/03/2027**, inclusive. Para configurar outro período, edite `src/services/promocaoService.ts`.

A sessão de demonstração guarda o identificador e o nome em `sessionStorage`. Cadastro, login e pedidos são simulações locais. As fotos dos lanches foram reutilizadas dos links do Unsplash presentes no catálogo original.

## Verificação

```sh
npm run lint
npm run build
```
