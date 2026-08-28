# Livro-Caixa 📒

Um sistema de controle financeiro pessoal feito em React. Comecei a partir de um
projeto simples de entradas/saídas e fui evoluindo até chegar num painel completo,
com login por nome, gráficos e visual próprio (nada de dashboard genérico com
degradê azul 😄).

## O que dá pra fazer

- **Entrar com o seu nome** — cada pessoa que usa o app no mesmo navegador tem o
  próprio histórico. Se você já usou antes, basta digitar o mesmo nome de novo
  que os seus lançamentos voltam.
- **Trocar de usuário com um clique** — a tela de login mostra as contas já
  usadas neste navegador, então dá pra reentrar como outra pessoa sem
  precisar redigitar o nome.
- **Registrar entradas e saídas**, com descrição, valor e categoria.
- **Ver o saldo em tempo real**, com um "selo" que muda de cor dependendo se você
  está no azul ou no vermelho.
- **Acompanhar gráficos**: um comparativo de entradas x saídas e um gráfico de
  barras mostrando para onde o dinheiro está indo por categoria.
- **Apagar lançamentos** direto na tabela.
- Tudo fica salvo no `localStorage` do navegador — não tem backend, não tem
  banco de dados, é só abrir e usar.

## Stack

- React 18 + Vite (JSX)
- Tailwind CSS para o visual
- Recharts para os gráficos
- React Icons

Sem Redux, sem styled-components, sem framework de estado complicado — o projeto
é pequeno o suficiente para viver bem só com Context API e hooks.

## Rodando localmente

```bash
# instala as dependências
npm install

# sobe o projeto em modo desenvolvimento (http://localhost:3000)
npm run dev

# gera a build de produção na pasta /dist
npm run build

# serve a build de produção localmente, para conferir antes do deploy
npm run preview
```

## Estrutura do projeto

```
index.html                 # ponto de entrada do Vite
src/
├── main.jsx                # bootstrap do React (equivalente ao antigo index.js)
├── App.jsx
├── components/
│   ├── LoginScreen/         # tela de entrada/cadastro e troca rápida de conta
│   ├── Header/               # cabeçalho com o nome do usuário + Trocar/Sair
│   ├── SummaryCards/         # cartões de entradas, saídas e saldo
│   ├── TransactionForm/      # formulário de novo lançamento
│   ├── TransactionTable/     # tabela com o histórico
│   ├── Charts/                # gráfico de pizza e de barras
│   └── Footer/
├── context/
│   └── AuthContext.jsx       # controla quem está logado (login, logout, trocar)
├── hooks/
│   └── useTransactions.js    # lê/salva os lançamentos do usuário atual
└── utils/
    └── format.js              # formatação de moeda, data e slug do nome
```

### Sair x Trocar de usuário

No cabeçalho, ao lado do botão **Sair** (que pede confirmação antes de encerrar
a sessão), agora tem o botão **Trocar de usuário**. Os dois voltam para a tela
de login, mas a troca foi pensada para ser rápida: a tela de login lista as
contas salvas neste navegador como cartões clicáveis, então trocar de conta
vira um único clique em vez de digitar o nome de novo.

Cada usuário tem sua própria chave no `localStorage`
(`livro-caixa:lancamentos:<slug-do-nome>`), então os dados de uma pessoa nunca
se misturam com os de outra no mesmo navegador.

## Ideias para o futuro

- Editar um lançamento já criado (hoje só dá pra excluir e cadastrar de novo)
- Filtro por mês/período
- Exportar o histórico em CSV
- Modo escuro

## Sobre o design

Em vez do clássico dashboard fintech com cards flutuantes e gradiente azul,
puxei a identidade visual para o lado de um livro-caixa mesmo: papel, linhas
de caderno, tipografia serifada nos títulos e números alinhados em mono —
como se fosse um registro financeiro de verdade, só que digital.

---

Feito para estudo e uso pessoal. Sinta-se à vontade para dar fork, adaptar
e usar como quiser.
