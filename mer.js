/* Modelo do Stellifer extraído de sql/Stellifer_db1.sql.
   Gera o MER (notação de Chen) e o DER (modelo lógico) como SVG. */
(function (G) {
const C = { ent: "#f7bcd8", entTxt: "#2b2330", losango: "#ffd95c", linha: "#aeb6c0", txt: "#3a3340", corpo: "#d987ef", cab: "#f7bcd8", nota: "#f8eadb", fonte: "Poppins, Nunito, 'Segoe UI', sans-serif" };

// Tabelas do SQL: [coluna, tipo, restrições]
const T = {
 usuario: { t: "Usuário", d: "Conta, perfil e progresso de cada pessoa.", c: [
  ["id_usuario", "INT", "PK AI"], ["nome", "VARCHAR(100)", "NN"], ["nome_usuario", "VARCHAR(50)", "NN UQ"], ["email", "VARCHAR(150)", "NN UQ"],
  ["senha", "VARCHAR(255)", "NN"], ["foto_perfil", "LONGTEXT", ""], ["xp", "INT", "NN DEF:0"], ["moedas", "INT", "NN DEF:0"], ["nivel", "INT", "NN DEF:1"]] },
 diario: { t: "Diário", d: "O diário pessoal de um usuário e suas preferências.", c: [
  ["id_diario", "INT", "PK AI"], ["nome", "VARCHAR(100)", "NN"], ["descricao", "TEXT", ""], ["tema", "VARCHAR(50)", ""], ["id_usuario", "INT", "NN UQ FK:usuario"]] },
 item_diario: { t: "Item do diário", d: "A experiência pessoal de um usuário com uma obra.", c: [
  ["id_item", "INT", "PK AI"], ["nota", "TINYINT", "CK:1-5"], ["status", "VARCHAR(30)", "NN DEF:em_andamento CK:lista"], ["data_inicio", "DATE", ""],
  ["data_conclusao", "DATE", ""], ["imagens", "LONGTEXT", ""], ["texto", "TEXT", ""], ["melhores_momentos", "TEXT", ""], ["citacoes", "TEXT", ""],
  ["favorito", "BOOLEAN", "DEF:FALSE"], ["data_adicionado", "DATETIME", "DEF:agora"], ["id_diario", "INT", "NN FK:diario"], ["id_obra", "INT", "NN FK:obra"]] },
 anotacao: { t: "Anotação", d: "Notas sobre um episódio ou capítulo de uma obra do diário.", c: [
  ["id_anotacao", "INT", "PK AI"], ["episodio_capitulo", "VARCHAR(60)", ""], ["nota", "TINYINT", "CK:1-5"], ["titulo", "VARCHAR(200)", ""],
  ["data", "DATETIME", ""], ["imagens", "LONGTEXT", ""], ["texto", "TEXT", ""], ["id_item", "INT", "NN FK:item_diario"]] },
 obra: { t: "Obra", d: "Os dados da obra: título, sinopse, capa, autor e tipo.", c: [
  ["id_obra", "INT", "PK AI"], ["titulo", "VARCHAR(200)", "NN"], ["sinopse", "TEXT", ""], ["capa", "LONGTEXT", ""], ["autor", "VARCHAR(200)", ""], ["id_tipo", "INT", "NN FK:tipo"]] },
 tipo: { t: "Tipo", d: "Filme, livro, anime, mangá, série ou dorama.", c: [["id_tipo", "INT", "PK AI"], ["nome", "VARCHAR(50)", "NN UQ"]] },
 genero: { t: "Gênero", d: "Cada gênero guardado uma única vez.", c: [["id_genero", "INT", "PK AI"], ["nome", "VARCHAR(50)", "NN UQ"]] },
 obra_genero: { t: "obra_genero", d: "Tabela da relação N:M entre obra e gênero.", c: [["id_obra", "INT", "PK FK:obra"], ["id_genero", "INT", "PK FK:genero"]] },
 conquista: { t: "Conquista", d: "As conquistas que podem ser desbloqueadas e o XP de cada uma.", c: [
  ["id_conquista", "INT", "PK AI"], ["nome", "VARCHAR(100)", "NN"], ["descricao", "TEXT", ""], ["xp", "INT", "NN"]] },
 usuario_conquista: { t: "usuario_conquista", d: "Tabela da relação N:M entre usuário e conquista.", c: [
  ["id_usuario", "INT", "PK FK:usuario"], ["id_conquista", "INT", "PK FK:conquista"], ["data_conquista", "DATETIME", ""]] },
 auditoria_conquista: { t: "Auditoria", d: "Registro automático de cada conquista desbloqueada, preenchido pelo gatilho.", c: [
  ["id_auditoria", "INT", "PK AI"], ["id_usuario", "INT", "NN FK:usuario"], ["id_conquista", "INT", "NN FK:conquista"], ["acao", "VARCHAR(20)", "NN"], ["data_registro", "DATETIME", "NN DEF:agora"]] }
};

// Entidades do MER: posição, lado dos atributos
const E = {
 usuario: [210, 450, "up"], diario: [590, 450, "up"], item_diario: [1060, 450, "up"], anotacao: [1500, 450, "up"],
 conquista: [210, 900, "down"], auditoria_conquista: [520, 900, "down"], genero: [700, 900, "down"], obra: [1060, 900, "down"], tipo: [1500, 900, "down"]
};
// Relacionamentos: a, b, nome, card a, card b, total a, total b, x, y
const R = [
 { id: "r1", a: "usuario", b: "diario", n: "possui", ca: "1", cb: "1", ta: 0, tb: 1, x: 424, y: 450,
   f: "Cada usuário tem um diário, e cada diário pertence a um único usuário.",
   s: "<code>diario.id_usuario</code> é chave estrangeira <code>NOT NULL UNIQUE</code>. O UNIQUE garante o 1:1. O diário é criado no primeiro registro, então o usuário pode existir sem ele." },
 { id: "r2", a: "diario", b: "item_diario", n: "contém", ca: "1", cb: "N", ta: 0, tb: 1, x: 805, y: 450,
   f: "Um diário contém vários itens; cada item está em exatamente um diário.",
   s: "A chave vai para o lado N: <code>item_diario.id_diario INT NOT NULL</code>." },
 { id: "r3", a: "item_diario", b: "anotacao", n: "possui", ca: "1", cb: "N", ta: 0, tb: 1, x: 1304, y: 450,
   f: "Um item pode ter várias anotações; toda anotação pertence a um item.",
   s: "<code>anotacao.id_item INT NOT NULL</code>. Por isso, ao remover um item, as anotações são apagadas antes." },
 { id: "r4", a: "item_diario", b: "obra", n: "refere-se a", ca: "N", cb: "1", ta: 1, tb: 0, x: 1060, y: 675,
   f: "Cada item fala de uma obra; a mesma obra pode estar em vários itens.",
   s: "<code>item_diario.id_obra INT NOT NULL</code>." },
 { id: "r5", a: "obra", b: "tipo", n: "pertence a", ca: "N", cb: "1", ta: 1, tb: 0, x: 1280, y: 900,
   f: "Toda obra tem um tipo; um tipo agrupa várias obras.",
   s: "<code>obra.id_tipo INT NOT NULL</code>." },
 { id: "r6", a: "genero", b: "obra", n: "classifica", ca: "N", cb: "M", ta: 0, tb: 0, x: 880, y: 900,
   f: "Uma obra pode ter vários gêneros, e um gênero aparece em várias obras.",
   s: "Vira a tabela <code>obra_genero(id_obra, id_genero)</code> com chave primária composta." },
 { id: "r7", a: "usuario", b: "conquista", n: "desbloqueia", ca: "N", cb: "M", ta: 0, tb: 0, x: 210, y: 675, at: "data_conquista",
   f: "Um usuário desbloqueia várias conquistas, e cada conquista pode ser de vários usuários.",
   s: "Vira a tabela <code>usuario_conquista(id_usuario, id_conquista, data_conquista)</code>. A data é atributo do relacionamento." },
 { id: "r8", a: "usuario", b: "auditoria_conquista", n: "gera", ca: "1", cb: "N", ta: 0, tb: 1, x: 520, y: 675,
   f: "Cada conquista desbloqueada por um usuário gera um registro de auditoria.",
   s: "<code>auditoria_conquista.id_usuario INT NOT NULL</code>, preenchido pelo gatilho <code>trg_auditoria_conquista</code>." },
 { id: "r9", a: "auditoria_conquista", b: "conquista", n: "registra", ca: "N", cb: "1", ta: 1, tb: 0, x: 365, y: 900,
   f: "Cada registro de auditoria aponta uma conquista; a mesma conquista pode aparecer em vários registros.",
   s: "<code>auditoria_conquista.id_conquista INT NOT NULL</code>." }
];

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const atributos = k => T[k].c.filter(c => !/FK:/.test(c[2]));
const BASE = { ent: C.ent, entBorda: "none", rx: 0, entTxt: C.entTxt, entFonte: `600 13px ${C.fonte}`, entCaixa: true,
 los: C.losango, losBorda: "none", losTxt: C.entTxt, losFonte: `400 13.5px ${C.fonte}`,
 linha: C.linha, fundo: "#fff", atBorda: C.linha, atTxt: C.txt, atFs: 12.5, atFonte: C.fonte, pk: C.linha, estrela: false,
 card: C.txt, cardFonte: `500 15px ${C.fonte}`, passo: 18, dw: 120, dh: 64, eh: 56 };
let K = BASE;
const larg = k => Math.max(150, atributos(k).length * K.passo + 30);
let DW = 120, DH = 64, EH = 56;

function borda(cx, cy, hw, hh, px, py, diam) {
 const dx = px - cx, dy = py - cy;
 const t = diam ? 1 / (Math.abs(dx) / hw + Math.abs(dy) / hh) : Math.min(hw / Math.abs(dx || 1e-9), hh / Math.abs(dy || 1e-9));
 return [cx + dx * t, cy + dy * t];
}

function mer(ox = 0, oy = 0, tema) {
 K = Object.assign({}, BASE, tema || {}); DW = K.dw; DH = K.dh; EH = K.eh;
 let linhas = "", rels = "", ents = "";
 for (const r of R) {
  let g = "";
  for (const [k, card, tot] of [[r.a, r.ca, r.ta], [r.b, r.cb, r.tb]]) {
   const [ex, ey] = E[k], hw = larg(k) / 2;
   const p = borda(ex, ey, hw, EH / 2, r.x, r.y), q = borda(r.x, r.y, DW / 2, DH / 2, ex, ey, true);
   const L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-u[1], u[0]];
   if (tot) g += `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${K.linha}" stroke-width="7.5"/><line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${K.fundo}" stroke-width="2.8"/>`;
   else g += `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${K.linha}" stroke-width="2.2"/>`;
   const hz = Math.abs(u[0]) > Math.abs(u[1]);
   const k2 = hz ? 18 : 20, dg = hz && Math.abs(u[1]) > .3, lx = p[0] + u[0] * k2 + (hz ? (dg ? 20 : 0) : 13), ly = p[1] + u[1] * k2 + (hz ? (dg ? 16 : -9) : 5);
   g += `<text x="${lx}" y="${ly}" text-anchor="${hz ? "middle" : "start"}" style="font:${K.cardFonte}" fill="${K.card}">${card}</text>`;
  }
  if (r.at) g += `<line x1="${r.x - DW / 2}" y1="${r.y}" x2="${r.x - DW / 2 - 40}" y2="${r.y}" stroke="${K.linha}" stroke-width="2"/><circle cx="${r.x - DW / 2 - 44}" cy="${r.y}" r="${K.atFs * .36}" fill="${K.fundo}" stroke="${K.atBorda}" stroke-width="2"/><text x="${r.x - DW / 2 - 54}" y="${r.y + K.atFs * .38}" text-anchor="end" font-size="${K.atFs}" font-family="${K.atFonte}" fill="${K.atTxt}">${r.at}</text>`;
  const hy = DH / 2, hx = DW / 2;
  g += `<path d="M${r.x} ${r.y - hy}Q${r.x + 4} ${r.y - hy + 3} ${r.x + hx} ${r.y}Q${r.x + 4} ${r.y + hy - 3} ${r.x} ${r.y + hy}Q${r.x - 4} ${r.y + hy - 3} ${r.x - hx} ${r.y}Q${r.x - 4} ${r.y - hy + 3} ${r.x} ${r.y - hy}Z" fill="${K.los}" stroke="${K.losBorda}" stroke-width="2" stroke-linejoin="round" class="forma"/><text x="${r.x}" y="${r.y + 5}" text-anchor="middle" style="font:${K.losFonte}" fill="${K.losTxt}">${esc(r.n)}</text>`;
  rels += `<g class="rel" data-id="${r.id}" tabindex="0" role="button" aria-label="${esc(T[r.a].t + " " + r.n + " " + T[r.b].t)}">${g}</g>`;
 }
 for (const k in E) {
  const [x, y, lado] = E[k], w = larg(k), at = atributos(k), passo = K.passo, x0 = x - (at.length - 1) * passo / 2;
  const fs = K.atFs, rr = fs * .36;
  const marca = (cx, cy, pk) => pk && K.estrela ? `<path d="M${cx} ${cy - 8}L${cx + 2.2} ${cy - 2.2}L${cx + 8} ${cy}L${cx + 2.2} ${cy + 2.2}L${cx} ${cy + 8}L${cx - 2.2} ${cy + 2.2}L${cx - 8} ${cy}L${cx - 2.2} ${cy - 2.2}Z" fill="${K.pk}"/>` : `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${pk ? K.pk : K.fundo}" stroke="${pk ? K.pk : K.atBorda}" stroke-width="1.8"/>`;
  let g = "";
  at.forEach((a, i) => {
   const ax = x0 + i * passo, pk = /PK/.test(a[2]);
   if (lado === "up") {
    const y1 = y - EH / 2, y2 = y1 - 32;
    g += `<line x1="${ax}" y1="${y1}" x2="${ax}" y2="${y2 + rr}" stroke="${K.linha}" stroke-width="1.6"/>${marca(ax, y2, pk)}<text transform="translate(${ax + fs * .36} ${y2 - 11}) rotate(-90)" font-size="${fs}" font-family="${K.atFonte}" fill="${K.atTxt}"${pk ? ' text-decoration="underline" font-weight="700"' : ""}>${a[0]}</text>`;
   } else {
    const y1 = y + EH / 2, y2 = y1 + 32;
    g += `<line x1="${ax}" y1="${y1}" x2="${ax}" y2="${y2 - rr}" stroke="${K.linha}" stroke-width="1.6"/>${marca(ax, y2, pk)}<text transform="translate(${ax - fs * .36} ${y2 + 11}) rotate(90)" font-size="${fs}" font-family="${K.atFonte}" fill="${K.atTxt}"${pk ? ' text-decoration="underline" font-weight="700"' : ""}>${a[0]}</text>`;
   }
  });
  const nomeEnt = K.entCaixa ? (k === "auditoria_conquista" ? "AUDITORIA" : k.toUpperCase()) : T[k].t;
  g += `<rect x="${x - w / 2}" y="${y - EH / 2}" width="${w}" height="${EH}" rx="${K.rx}" fill="${K.ent}" stroke="${K.entBorda}" stroke-width="2" class="forma"/><text x="${x}" y="${y + 6}" text-anchor="middle" style="font:${K.entFonte}"${K.entCaixa ? ' letter-spacing=".04em"' : ""} fill="${K.entTxt}">${esc(nomeEnt)}</text>`;
  ents += `<g class="ent" data-id="${k}" tabindex="0" role="button" aria-label="${esc(T[k].t)}">${g}</g>`;
 }
 return `<g transform="translate(${ox} ${oy})" font-family="${C.fonte}">${linhas}${rels}${ents}</g>`;
}

// DER: cartões de tabela no estilo da imagem original
const DG = {
 usuario: [0, 0], diario: [1, 0], item_diario: [2, 0], anotacao: [3, 0],
 usuario_conquista: [0, 1], conquista: [1, 1], obra: [2, 1], obra_genero: [3, 1], genero: [4, 1],
 auditoria_conquista: [1, 2], tipo: [2, 2]
};
const LIG = [["diario", "usuario", "1", "1"], ["item_diario", "diario", "N", "1"], ["anotacao", "item_diario", "N", "1"], ["usuario_conquista", "usuario", "N", "1"],
 ["usuario_conquista", "conquista", "N", "1"], ["item_diario", "obra", "N", "1"], ["obra_genero", "obra", "N", "1"], ["obra_genero", "genero", "N", "1"],
 ["obra", "tipo", "N", "1"], ["auditoria_conquista", "conquista", "N", "1"], ["auditoria_conquista", "usuario", "N", "1"]];
const CW = 300, RH = 26, HH = 38, COLX = c => 60 + c * 370, ROWY = [0, 460, 760];
const caixa = k => { const [c, r] = DG[k]; return { x: COLX(c), y: ROWY[r], w: CW, h: HH + T[k].c.length * RH + 16 }; };

function der(ox = 0, oy = 0) {
 let ls = "", cs = "";
 const rot = (x, y, s, anc = "middle") => `<text x="${x}" y="${y}" text-anchor="${anc}" font-size="15" font-weight="500" fill="${C.txt}">${s}</text>`;
 for (const [f, p, cf, cp] of LIG) {
  const A = caixa(f), B = caixa(p);
  let pts;
  if (f === "auditoria_conquista" && p === "usuario") pts = [[A.x, A.y + 90], [22, A.y + 90], [22, B.y + 60], [B.x, B.y + 60]];
  else if (A.y === B.y) { const y = A.y + 60; pts = A.x > B.x ? [[A.x, y], [B.x + B.w, y]] : [[A.x + A.w, y], [B.x, y]]; }
  else { const x = A.x + A.w / 2; pts = A.y > B.y ? [[x, A.y], [x, B.y + B.h]] : [[x, A.y + A.h], [x, B.y]]; }
  ls += `<polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="${C.linha}" stroke-width="2"/>`;
  const [a0, a1] = [pts[0], pts[1]], [b0, b1] = [pts[pts.length - 1], pts[pts.length - 2]];
  const lab = (p0, p1, s) => { const dx = Math.sign(p1[0] - p0[0]), dy = Math.sign(p1[1] - p0[1]); return dy === 0 ? rot(p0[0] + dx * 16, p0[1] - 8, s) : rot(p0[0] + 12, p0[1] + dy * 20 + 5, s, "start"); };
  ls += lab(a0, a1, cf) + lab(b0, b1, cp);
 }
 for (const k in DG) {
  const b = caixa(k);
  let g = `<rect x="${b.x}" y="${b.y}" width="${CW}" height="${HH}" fill="${C.cab}"/><text x="${b.x + CW / 2}" y="${b.y + 24}" text-anchor="middle" font-size="12.5" letter-spacing=".06em" fill="${C.entTxt}">${k.toUpperCase()}</text>`;
  g += `<rect x="${b.x}" y="${b.y + HH + 6}" width="${CW}" height="${b.h - HH - 6}" fill="${C.corpo}"/>`;
  T[k].c.forEach((c, i) => {
   const y = b.y + HH + 6 + 22 + i * RH, pk = /PK/.test(c[2]), fk = /FK:/.test(c[2]);
   let tag = "";
   if (pk) tag += `<rect x="${b.x + 12}" y="${y - 13}" width="26" height="17" rx="8" fill="#fff6c9"/><text x="${b.x + 25}" y="${y}" text-anchor="middle" font-size="10" font-weight="600" fill="#6b5a12">PK</text>`;
   if (fk) tag += `<rect x="${b.x + (pk ? 42 : 12)}" y="${y - 13}" width="26" height="17" rx="8" fill="#fbe0ee"/><text x="${b.x + (pk ? 55 : 25)}" y="${y}" text-anchor="middle" font-size="10" font-weight="600" fill="#8a2e5c">FK</text>`;
   const nx = b.x + (pk && fk ? 74 : pk || fk ? 46 : 22);
   g += tag + (pk || fk ? "" : `<circle cx="${b.x + 14}" cy="${y - 4}" r="2.2" fill="${C.entTxt}"/>`);
   g += `<text x="${nx}" y="${y}" font-size="13" fill="${C.entTxt}"${pk ? ' text-decoration="underline"' : ""}>${c[0]}</text><text x="${b.x + CW - 12}" y="${y}" text-anchor="end" font-size="11" fill="#4a2c58">${c[1]}${/NN/.test(c[2]) && !pk ? " · NN" : ""}${/UQ/.test(c[2]) ? " · UQ" : ""}</text>`;
  });
  cs += `<g class="tab" data-id="${k}">${g}</g>`;
 }
 const nx = COLX(4), ny = 0;
 const nota = `<rect x="${nx}" y="${ny}" width="${CW}" height="250" fill="${C.nota}"/>
  <text x="${nx + 20}" y="${ny + 36}" font-size="14" font-weight="600" fill="${C.entTxt}">Como ler</text>
  ${[["PK", "chave primária", "#fff6c9", "#6b5a12"], ["FK", "chave estrangeira", "#fbe0ee", "#8a2e5c"]].map((l, i) => `<rect x="${nx + 20}" y="${ny + 56 + i * 30}" width="26" height="17" rx="8" fill="${l[2]}"/><text x="${nx + 33}" y="${ny + 69 + i * 30}" text-anchor="middle" font-size="10" font-weight="600" fill="${l[3]}">${l[0]}</text><text x="${nx + 56}" y="${ny + 70 + i * 30}" font-size="13" fill="${C.entTxt}">${l[1]}</text>`).join("")}
  <text x="${nx + 20}" y="${ny + 140}" font-size="13" fill="${C.entTxt}">NN = NOT NULL · UQ = UNIQUE</text>
  <text x="${nx + 20}" y="${ny + 172}" font-size="13" font-weight="600" fill="${C.entTxt}">* Toda relação N:M tem</text>
  <text x="${nx + 20}" y="${ny + 192}" font-size="13" font-weight="600" fill="${C.entTxt}">tabela própria: obra_genero</text>
  <text x="${nx + 20}" y="${ny + 212}" font-size="13" font-weight="600" fill="${C.entTxt}">e usuario_conquista</text>`;
 return `<g transform="translate(${ox} ${oy})" font-family="${C.fonte}">${ls}${cs}${nota}</g>`;
}

G.Modelo = { T, E, R, mer, der, esc, cores: C };
})(window);
