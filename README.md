# ✦ Stellifer · Bastidores

> Página interativa usada na apresentação do **Projeto de Banco de Dados** do Stellifer.

[🌐 Abrir a apresentação](https://rademakerlarissa-web.github.io/Stellifer/apresentacao/) • [✦ Abrir o Stellifer](https://rademakerlarissa-web.github.io/Stellifer/) • [💻 Repositório](https://github.com/rademakerlarissa-web/Stellifer)

**Aluna:** Larissa Rademaker Gabriel
**Professora:** Wilcilene Maria Kowal

Esta página mostra o que acontece por trás da tela do Stellifer: o modelo de dados, as tabelas, o SQL e o caminho de cada dado entre o navegador e o MySQL. Ela cobre os 12 itens mínimos do projeto, e cada item traz um quadro **"No site"** que liga as ações do usuário ao que acontece no banco.

---

## 📋 Os 12 itens mínimos

| # | Item | Onde aparece no projeto |
|---|------|-------------------------|
| 1 | Modelagem conceitual (MER) | MER interativo com entidades, atributos, cardinalidades e participação. 1:N: Diário contém Item. N:M: Obra ↔ Gênero e Usuário ↔ Conquista |
| 2 | Modelo relacional | DER com as 11 tabelas, chaves primárias e estrangeiras (`sql/Stellifer_db1.sql`) |
| 3 | Normalização | Obra separada do item do diário; tipo e gênero em tabelas próprias |
| 4 | Álgebra relacional | Obras favoritas, obras concluídas e usuários com anotações |
| 5 | DDL | `CREATE TABLE` com `PRIMARY KEY`, `FOREIGN KEY`, `NOT NULL`, `UNIQUE`, `CHECK` e `ALTER TABLE` |
| 6 | DML | `INSERT` dos tipos, `UPDATE` e `DELETE` nas rotas, `SELECT` com `JOIN`, subconsulta e `GROUP BY`/`HAVING` |
| 7 | Visão | `vw_obras_usuario` |
| 8 | Função e procedure | `fn_contar_anotacoes` e `sp_registrar_conquista` |
| 9 | Gatilho | `trg_auditoria_conquista`, que grava em `auditoria_conquista` |
| 10 | Índice | `idx_item_diario_status_nota` e outros, com `EXPLAIN` |
| 11 | Transação | Edição de uma obra com `COMMIT` e `ROLLBACK` (`rotas/stellifer.js`) |
| 12 | Conexão aplicação-BD | Driver `mysql2`, consultas com `?` e padrão Repository (`repositories/usuarioRepository.js`) |

---

## ✨ O que dá para fazer na página

- **Conheça o Stellifer:** um tour pelas páginas do site (Início, Meu Diário, página da obra, anotações, conquistas e perfil), com as tabelas que cada uma usa e um botão para abrir a página.
- **Mostrar no Stellifer:** cada item traz atalhos para a parte do site onde aquele recurso aparece em funcionamento.
- **Por trás da tela:** as etapas Navegador → Express → Repository → mysql2 → MySQL acendem uma por vez, a cada 10 segundos, quando a seção aparece na tela. Clicar numa etapa vai direto a ela.
- **MER interativo:** passar o mouse destaca os relacionamentos de uma entidade. Clicar mostra a tabela correspondente no SQL, com tipos e restrições, ou explica a cardinalidade e a participação de um relacionamento.
- **Explicação linha a linha:** nos códigos, no modelo relacional e nas expressões de álgebra relacional, passar o mouse (ou tocar, no celular) mostra o que cada linha ou parte faz.
- **Álgebra relacional:** os passos σ, ⋈ e π acendem junto com a árvore da consulta.
- **Gatilho:** simula o desbloqueio de uma conquista e mostra a linha criada na auditoria.
- **Transação:** botões de `START TRANSACTION`, `UPDATE`, `COMMIT` e `ROLLBACK` mostram o valor gravado no banco e o que a conexão enxerga.
- **SQL injection:** um campo de login mostra, ao vivo, a diferença entre colar o texto na consulta e usar uma consulta parametrizada.

A página acompanha o tema claro ou escuro do sistema e funciona no celular, com os tópicos num menu lateral.

---

## 🗂️ Estrutura

```text
apresentacao/
│
├── index.html              estrutura da página (só HTML)
├── README.md
│
├── css/
│   └── estilo.css          cores, temas claro e escuro, layout e animações
│
├── js/
│   ├── mer.js              modelo do banco (tabelas, entidades e relacionamentos) e desenho do MER
│   ├── explica.js          textos das explicações de cada linha de código
│   ├── base.js             lista dos 12 requisitos e funções compartilhadas
│   ├── inicio.js           tópicos da lateral, constelação e resumo
│   ├── mer-interativo.js   MER interativo e painel de detalhes
│   ├── codigo.js           realce dos códigos, botão Copiar e balões por linha
│   ├── bastidores.js       etapas de "Por trás da tela" acendendo a cada 10 s
│   ├── explicacoes.js      balões do modelo relacional e da álgebra relacional
│   ├── demos.js            simulações do gatilho, da transação e do SQL injection
│   └── navegacao.js        menu lateral, rolagem até as seções e imagem ampliada
│
└── img/
    ├── der.png             DER (modelo lógico)
    ├── mer-der.png         imagem completa com DER e MER
    ├── tela-*.jpg          telas do Stellifer usadas no tour
    ├── fundo.jpg           ilustração do topo (tema claro)
    └── ceu.jpg             céu estrelado (tema escuro)
```

A página é estática: não precisa do servidor Node nem do MySQL para abrir. Já os atalhos para o Stellifer só mostram dados com o servidor Node (`node server.js`) e o MySQL ligados, porque o site busca tudo na API em `localhost:3000`. As fontes Fraunces, Nunito e Poppins são carregadas do Google Fonts.

---

## ▶️ Como abrir

**Pelo GitHub Pages:** com o Pages ativo no repositório, a página fica em
`https://rademakerlarissa-web.github.io/Stellifer/apresentacao/`

**No computador:** abra `apresentacao/index.html` no navegador. Se as imagens não carregarem ao abrir o arquivo direto, use um servidor local na pasta do projeto, por exemplo a extensão **Live Server** do VS Code.

---

## 📝 Observações

- O MER e o modelo relacional foram feitos a partir de `sql/Stellifer_db1.sql`.
- A view, a função e a procedure existem no banco e são demonstradas no MySQL (`sql/02_testes_apresentacao.sql`). No site, as rotas do Node fazem o mesmo papel: a junção do diário, a contagem de anotações e o registro das conquistas.
- O gatilho de auditoria funciona direto pelo site: toda conquista desbloqueada é um `INSERT` em `usuario_conquista`.
- A coluna `moedas` da tabela `usuario` ainda não é usada no site. Na página ela aparece só para demonstrar a transação.
