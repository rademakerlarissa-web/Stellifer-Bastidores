/* Explicação linha a linha dos códigos da apresentação.
   explicaLinha(texto, contexto) devolve uma frase curta ou "". */
(function (G) {
const TIPOS = {
 INT: "número inteiro",
 TINYINT: "inteiro pequeno (até 127), suficiente para estrelas de 1 a 5",
 TEXT: "texto longo, até 65 mil caracteres",
 LONGTEXT: "texto muito longo, até 4 GB: guarda imagens convertidas em base64",
 DATE: "só a data",
 DATETIME: "data e hora",
 BOOLEAN: "verdadeiro ou falso (no MySQL vira TINYINT(1), 0 ou 1)"
};
const tipo = t => { const m = /^VARCHAR\((\d+)\)/.exec(t); return m ? `texto de até ${m[1]} caracteres` : TIPOS[t] || t; };

// Linhas com explicação própria (texto sem espaços nas pontas)
const EXATA = {
 "('Filme'), ('Livro'), ('Anime'), ('Mangá'), ('Série'), ('Dorama');": "Os seis tipos iniciais. Cada par de parênteses vira uma linha da tabela tipo.",
 "BEGIN": "Começa o bloco de comandos da rotina. Tudo até o END roda junto.",
 "END": "Fecha o bloco de comandos da rotina.",
 "END IF;": "Fecha o IF: se a conquista já existia, nada acima foi executado.",
 ") THEN": "Fim da condição. O que vem depois do THEN só roda se ela for verdadeira.",
 "IF NOT EXISTS (": "Só continua se a subconsulta abaixo não achar nenhuma linha, ou seja, se o usuário ainda não tem essa conquista.",
 "SELECT 1 FROM usuario_conquista": "Procura o par usuário + conquista. O 1 é só um marcador: interessa saber se existe alguma linha.",
 "RETURNS INT": "A função devolve um número inteiro.",
 "DETERMINISTIC": "Com os mesmos dados, a mesma entrada sempre dá o mesmo resultado.",
 "READS SQL DATA": "Avisa o MySQL que a função só lê dados, não altera nada.",
 "RETURN (": "O valor devolvido é o resultado da consulta entre parênteses.",
 "FOR EACH ROW": "O gatilho roda uma vez para cada linha inserida.",
 "AFTER INSERT ON usuario_conquista": "Dispara logo depois de cada INSERT na tabela usuario_conquista.",
 "(NEW.id_usuario, NEW.id_conquista, 'INSERT');": "NEW é a linha que acabou de ser inserida: o gatilho copia o usuário e a conquista dela para a auditoria.",
 "START TRANSACTION;": "Abre a transação: daqui em diante, nada é gravado de vez até o COMMIT.",
 "COMMIT;": "Confirma a transação: as mudanças passam a valer para todos e ficam gravadas.",
 "ROLLBACK;": "Desfaz tudo o que foi feito desde o START TRANSACTION.",
 "EXPLAIN": "Não executa a consulta: mostra o plano do MySQL (índice usado, tipo de leitura e linhas estimadas).",
 "try {": "Tenta executar o bloco. Se qualquer comando der erro, o código pula para o catch.",
 "} catch (erroTransacao) {": "Chega aqui se algum comando da transação falhou.",
 "} finally {": "Roda sempre, com sucesso ou com erro.",
 "throw erroTransacao;": "Repassa o erro para a rota responder ao navegador que não deu certo.",
 "conexaoTransacao.release();": "Devolve a conexão ao pool para ser usada por outro pedido.",
 "require('dotenv').config();": "Carrega as variáveis do arquivo .env, onde ficam usuário e senha do banco.",
 "const db = mysql.createPool({": "Cria um pool: um conjunto de conexões abertas que os pedidos reaproveitam.",
 "host: process.env.DB_HOST,": "Endereço do servidor MySQL, lido do .env.",
 "user: process.env.DB_USER,": "Usuário do MySQL, lido do .env.",
 "password: process.env.DB_PASSWORD,": "Senha do MySQL, lida do .env: não aparece no código nem no GitHub.",
 "database: process.env.DB_NAME,": "Nome do banco: stellifer_db1.",
 "connectionLimit: 10": "No máximo 10 conexões ao mesmo tempo.",
 "});": "Fecha a configuração.",
 "const usuarioRepository = criarUsuarioRepository(db);": "Cria o repositório de usuários entregando o pool a ele.",
 "const usuario = await usuarioRepository": "A rota de login pede o usuário ao repositório, sem escrever SQL.",
 ".encontrarPorIdentificacao(identificacao);": "Busca pelo e-mail ou nome de usuário digitado no login.",
 "module.exports = function criarUsuarioRepository(conexao) {": "Exporta uma função que recebe a conexão e devolve o repositório: o padrão Repository.",
 "const db = conexao.promise();": "Usa a versão com Promise do driver, para poder escrever await.",
 "return {": "O repositório é um objeto com um método para cada operação de usuário.",
 "async encontrarDuplicado(nomeUsuario, email) { /* ... */ },": "Verifica se o nome de usuário ou o e-mail já existem antes do cadastro.",
 "async criar({ nome, nomeUsuario, email, senha }) {": "Método que cadastra um usuário. A senha já chega criptografada pelo bcrypt.",
 "const [resultado] = await db.execute(": "Executa o INSERT e guarda o resultado.",
 "return resultado.insertId;": "Devolve o id que o AUTO_INCREMENT gerou para o novo usuário.",
 "async encontrarPorIdentificacao(identificacao) {": "Método usado no login: procura por e-mail ou nome de usuário.",
 "const [usuarios] = await db.execute(": "Executa a consulta. O resultado vem como uma lista de linhas.",
 "return usuarios[0] || null;": "Devolve a primeira linha ou null se ninguém foi encontrado.",
 "[nome, nomeUsuario, email, senha]": "Os valores dos quatro ?, na mesma ordem. O driver envia separados do SQL.",
 "[identificacao, identificacao]": "O mesmo texto vai para os dois ?: um compara com email e o outro com nome_usuario.",
 "[idObra]);": "O valor que ocupa o ? da linha de cima.",
 "};": "Fecha a função do repositório.",
 ")": "Fecha a lista de parâmetros.",
 "},": "Fecha o método.",
 "}": "Fecha o bloco.",
 ");": "Fecha o comando.",
 "[identificacao]": "O valor vai separado: o banco o trata só como dado, nunca como comando.",
 "db.execute(": "Envia o SQL com ? e, separados, os valores.",
 "\"SELECT * FROM usuario WHERE email = ?\",": "O SQL tem um ? no lugar do valor. A estrutura da consulta não muda, digite o que digitar.",
 "\"SELECT * FROM usuario WHERE email = '\" + identificacao + \"'\"": "Perigo: o texto digitado é colado dentro do SQL. Uma aspa no texto muda o comando.",
 "SELECT * FROM usuario WHERE email = '' OR '1'='1'": "Resultado da colagem: o WHERE virou \"email vazio OU 1 igual a 1\", que é sempre verdadeiro, e todos os usuários voltam."
};

function explicaLinha(l, ctx) {
 const t0 = l.trim();
 if (!t0) return "";
 const t = /^(--|\/\/)/.test(t0) ? t0 : t0.replace(/\s+(--|\/\/).*$/, "");
 if (EXATA[t]) return EXATA[t];
 if (/^(--|\/\/)/.test(t)) return "Comentário: o banco ignora. Serve para explicar o código.";
 let m;
 // DDL
 if ((m = /^CREATE TABLE (\w+)/.exec(t))) return `Cria a tabela ${m[1]}. Cada linha abaixo define uma coluna ou uma regra.`;
 if ((m = /^(\w+) (INT|TINYINT|TEXT|LONGTEXT|DATE|DATETIME|BOOLEAN|VARCHAR\(\d+\))(.*?),?$/.exec(t)) && !/^(SELECT|RETURNS)$/.test(m[1])) {
  const r = m[3]; const p = [];
  if (/PRIMARY KEY/.test(r)) p.push("é a chave primária");
  if (/AUTO_INCREMENT/.test(r)) p.push("o número é gerado sozinho");
  if (/NOT NULL/.test(r)) p.push("é obrigatória");
  if (/\bNULL\b/.test(r) && !/NOT NULL/.test(r)) p.push("pode ficar vazia");
  if (/UNIQUE/.test(r)) p.push("não pode se repetir");
  const d = /DEFAULT ([^,]+)/.exec(r); if (d) p.push(`começa com ${d[1].replace("CURRENT_TIMESTAMP", "a data e hora atuais")}`);
  if (/^p_/.test(m[1])) return `Parâmetro ${m[1]}: ${tipo(m[2])}.`;
  return `Coluna ${m[1]}: ${tipo(m[2])}${p.length ? "; " + p.join(", ") : ""}.`;
 }
 if ((m = /^IN (p_\w+) (\w+)/.exec(t))) return `Parâmetro de entrada ${m[1]} (${tipo(m[2])}), recebido no CALL.`;
 if (/^CHECK \(nota/.test(t)) return "Regra CHECK: a nota fica vazia ou vale de 1 a 5. Qualquer outro valor é recusado pelo MySQL.";
 if (/CHECK \(status IN/.test(t)) return "Regra CHECK: o status só aceita os quatro valores que a aplicação usa.";
 if ((m = /^FOREIGN KEY \((\w+)\) REFERENCES (\w+)\((\w+)\)/.exec(t))) return `Chave estrangeira: ${m[1]} só aceita um valor que exista em ${m[2]}.${m[3]}.`;
 if ((m = /^ALTER TABLE (\w+) MODIFY (\w+) (.+);/.exec(t))) return `ALTER TABLE muda a coluna ${m[2]} de ${m[1]} sem apagar a tabela: agora ${tipo(m[3].split(" ")[0])}${/NOT NULL/.test(m[3]) ? ", obrigatória" : ""}${/DEFAULT (\S+)/.test(m[3]) ? ", padrão " + /DEFAULT (\S+)/.exec(m[3])[1] : ""}.`;
 if ((m = /^ALTER TABLE (\w+)$/.exec(t))) return `Altera a estrutura da tabela ${m[1]}, que já existe e tem dados.`;
 if ((m = /^ADD CONSTRAINT (\w+)/.exec(t))) return `Adiciona uma regra com nome (${m[1]}), para poder encontrá-la ou removê-la depois.`;
 if ((m = /^CREATE INDEX (\w+)/.exec(t))) return `Cria o índice ${m[1]}: uma estrutura ordenada que o MySQL consulta antes de ler a tabela.`;
 if ((m = /^ON (\w+) \(([^)]+)\)/.exec(t))) return `O índice fica na tabela ${m[1]}, ordenado por ${m[2]}.`;
 if ((m = /^CREATE OR REPLACE VIEW (\w+)/.exec(t))) return `Cria a view ${m[1]} ou substitui a versão antiga. A view guarda a consulta, não os dados.`;
 if ((m = /^CREATE FUNCTION (\w+)\((\w+)/.exec(t))) return `Cria a função ${m[1]}, que recebe ${m[2]}.`;
 if ((m = /^CREATE PROCEDURE (\w+)/.exec(t))) return `Cria a procedure ${m[1]}, chamada com CALL.`;
 if ((m = /^CREATE TRIGGER (\w+)/.exec(t))) return `Cria o gatilho ${m[1]}: código que o MySQL roda sozinho quando algo acontece.`;
 if ((m = /^CALL (\w+)/.exec(t))) return `Executa a procedure ${m[1]} com os valores entre parênteses.`;
 if (/^SET @/.test(t)) return "Cria uma variável de sessão (@) para guardar um valor e usá-lo nos próximos comandos.";
 // DML e consultas
 if (/^SELECT \*/.test(t)) return "Pede todas as colunas.";
 if ((m = /^SELECT (.+?),?$/.exec(t))) {
  if (/COUNT\(\*\)/.test(t)) return "Mostra o status e conta quantas linhas há em cada grupo (COUNT).";
  if (/fn_contar_anotacoes/.test(t)) return "Para cada item, chama a função e mostra quantas anotações ele tem.";
  if (/^SELECT DISTINCT/.test(t)) return "Mostra o id do usuário sem repetir (DISTINCT).";
  return `Escolhe o que aparece no resultado: ${m[1].replace(/,$/, "")}.`;
 }
 if ((m = /^FROM (\w+)(?: (\w+))?(?: IGNORE INDEX \((\w+)\))?/.exec(t))) {
  if (m[3]) return `Lê ${m[1]} proibindo o índice ${m[3]}, só nesta consulta, para comparar com a versão com índice.`;
  return `Lê a tabela ${m[1]}${m[2] ? `, apelidada de ${m[2]}` : ""}.`;
 }
 if ((m = /^JOIN (\w+) (\w+) ON (.+?);?$/.exec(t))) return `Junta com ${m[1]} (apelido ${m[2]}): combina cada linha com a que tiver ${m[3]}.`;
 if ((m = /^JOIN (\w+) (\w+)/.exec(t))) return `Junta com a tabela ${m[1]}, apelidada de ${m[2]}.`;
 if (/^WHERE id_obra IN \($/.test(t)) return "Fica só com as obras cujo id aparece na lista que a subconsulta abaixo devolve.";
 if ((m = /^WHERE (.+?);?$/.exec(t))) return `Filtra: ficam só as linhas em que ${m[1]}.` + (/\?/.test(t) ? " O ? recebe o valor da aplicação." : "");
 if ((m = /^AND (.+?);?$/.exec(t))) return `E também ${m[1]}.`;
 if ((m = /^ORDER BY (.+?);?$/.exec(t))) return `Ordena por ${m[1]}${/DESC/.test(t) ? " (DESC: do maior, ou mais recente, para o menor)" : " em ordem crescente"}.`;
 if ((m = /^GROUP BY (\w+)/.exec(t))) return `Agrupa as linhas pelo ${m[1]}: cada valor diferente vira uma linha do resultado.`;
 if (/^HAVING/.test(t)) return "Filtra os grupos depois de contar. O WHERE filtra linhas; o HAVING filtra grupos.";
 if (/^LIMIT 1/.test(t)) return "Para na primeira linha encontrada.";
 if ((m = /^INSERT INTO (\w+)(?: \(([^)]*)\))?/.exec(t))) return `Insere uma nova linha em ${m[1]}${m[2] ? ", preenchendo " + m[2] : ""}.`;
 if (/^\(\w+(, \w+)*\)$/.test(t)) return "As colunas que vão receber valores.";
 if (/^VALUES/.test(t)) return /\?/.test(t) ? "Os valores entram pelos ?, na mesma ordem das colunas." : "Os valores da nova linha, na mesma ordem das colunas.";
 if (/^\(p_id_usuario/.test(t)) return "Os parâmetros recebidos e a data e hora do momento.";
 if ((m = /^UPDATE (\w+)(?: (\w+))?/.exec(t))) return `Altera linhas existentes de ${m[1]}${/SET/.test(t) ? ": " + t.split("SET")[1].replace(/WHERE.*/, "").trim() : ""}.` + (/WHERE/.test(t) ? " Só no usuário do WHERE." : "");
 if ((m = /^SET (.+?);?$/.exec(t))) return `Define o novo valor: ${m[1]}.` + (/COALESCE/.test(t) ? " COALESCE troca NULL por 0 antes de somar." : "");
 if ((m = /^DELETE FROM (\w+)/.exec(t))) return `Apaga linhas de ${m[1]}, só as que o WHERE indicar.`;
 if ((m = /^([a-z]\.)?\w+( AS \w+)?,?$/.exec(t)) && ctx === "SELECT") return /AS/.test(t) ? `Mais uma coluna; AS renomeia no resultado para "${t.split("AS ")[1].replace(",", "")}".` : `Mais uma coluna no resultado: ${t.replace(",", "")}.`;
 // JS
 if (/getConnection\(\)/.test(t)) return "Pega uma conexão só para esta operação: a transação inteira precisa acontecer na mesma conexão.";
 if (/beginTransaction\(\)/.test(t)) return "Equivale a START TRANSACTION: a partir daqui, nada é gravado de vez.";
 if (/\.commit\(\)/.test(t)) return "Tudo deu certo: COMMIT grava as três alterações juntas.";
 if (/\.rollback\(\)/.test(t)) return "Deu erro: ROLLBACK desfaz tudo o que a transação já tinha feito.";
 if (/\.execute\($/.test(t)) return "Envia um comando SQL. Os ? recebem os valores da lista que vem logo depois.";
 if (/^"(UPDATE|DELETE|SELECT|INSERT)/.test(t) || /^`(UPDATE|DELETE|SELECT|INSERT)/.test(t)) return "O comando SQL, com ? no lugar de cada valor vindo do formulário.";
 if (/^\[.+\]\)?;?$/.test(t)) return "Os valores que ocupam os ?, na mesma ordem, enviados separados do SQL.";
 if (/^\/\/ \.\.\./.test(t)) return "";
 return "";
}

// contexto: palavra principal do comando em andamento
function contexto(l, ant) {
 const t = l.trim();
 if (/^SELECT\b/.test(t)) return /,\s*$/.test(t) || t === "SELECT" ? "SELECT" : "";
 if (/^(FROM|WHERE|JOIN|INSERT|UPDATE|DELETE|CREATE|VALUES)\b/.test(t)) return "";
 return ant;
}

G.Explica = { explicaLinha, contexto };
})(window);
