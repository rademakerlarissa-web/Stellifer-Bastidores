/* Dados e utilidades compartilhados pelos outros scripts. */
{
const req=[
 ["MER","Modelagem conceitual","MER interativo · 1:N Diário→Item · N:M Obra↔Gênero e Usuário↔Conquista"],
 ["Relacional","Modelo relacional","DER com 11 tabelas, PK e FK, de sql/Stellifer_db1.sql"],
 ["3FN","Normalização","obra separada de item_diario; tipo e gênero em tabelas próprias"],
 ["Álgebra","Álgebra relacional","favoritas, concluídas e usuários com anotações"],
 ["DDL","DDL","CREATE TABLE, CHECK, UNIQUE e ALTER TABLE"],
 ["DML","DML","INSERT de tipos, UPDATE/DELETE nas rotas, SELECTs de teste"],
 ["View","Visão","vw_obras_usuario"],
 ["Função","Função e procedure","fn_contar_anotacoes e sp_registrar_conquista"],
 ["Gatilho","Gatilho","trg_auditoria_conquista → auditoria_conquista"],
 ["Índice","Índice","idx_item_diario_status_nota com EXPLAIN"],
 ["Transação","Transação","edição de obra com COMMIT e ROLLBACK"],
 ["Conexão","Conexão","mysql2, parâmetros ? e usuarioRepository"]];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
window.Ap={req,esc};
}
