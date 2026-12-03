/* Demonstrações interativas: gatilho, transação e SQL injection. */
{
const {req,esc}=window.Ap;
/* gatilho */
{
 const nos=[...document.querySelectorAll("#r9 .fluxo .no")],tab=document.getElementById("trgTab"),msg=document.getElementById("trgMsg");
 const calma=matchMedia("(prefers-reduced-motion: reduce)").matches;
 let id=0,ocupado=false;const tem=new Set();const confs=[3,5,7,2,8,4];let prox=0;
 const anda=async passos=>{for(const i of passos){nos.forEach((n,j)=>n.classList.toggle("ativo",j===i));if(!calma)await new Promise(r=>setTimeout(r,650))}};
 async function roda(repetir){
  if(ocupado)return;ocupado=true;
  const c=repetir&&prox>0?confs[(prox-1)%confs.length]:confs[prox++%confs.length];
  nos[0].querySelector("p").innerHTML=`<code>sp_registrar_conquista(1, ${c})</code>`;
  if(tem.has(c)){await anda([0]);msg.textContent=`O usuário 1 já tem a conquista ${c}: o IF NOT EXISTS barra o INSERT, o gatilho não dispara e nada vai para a auditoria.`;}
  else{
   await anda([0,1,2,3]);tem.add(c);id++;
   if(id===1)tab.innerHTML="";
   tab.insertAdjacentHTML("beforeend",`<tr><td>${id}</td><td>1</td><td>${c}</td><td>INSERT</td></tr>`);
   msg.textContent=`Conquista ${c} inserida em usuario_conquista. O gatilho gravou sozinho a linha ${id} da auditoria e a procedure somou o XP.`;
  }
  setTimeout(()=>nos.forEach(n=>n.classList.remove("ativo")),calma?0:900);ocupado=false;
 }
 document.getElementById("trgRodar").addEventListener("click",()=>roda(false));
 document.getElementById("trgRepetir").addEventListener("click",()=>{if(prox===0){msg.textContent="Desbloqueie uma conquista primeiro.";return}roda(true)});
}

/* transação */
{
 let banco=50,ve=50,aberta=false;
 const $=id=>document.getElementById(id),log=$("txLog");
 const ev=(cmd,txt)=>{log.insertAdjacentHTML("afterbegin",`<li><b>${esc(cmd)}</b><span>${esc(txt)}</span></li>`)};
 const pinta=()=>{$("txBanco").textContent=banco;$("txVe").textContent=ve;$("vVe").classList.toggle("mudou",ve!==banco);
  $("txEstado").textContent=aberta?"transação aberta":"sem transação aberta";$("txEstado").className="estado "+(aberta?"t5":"t1");
  $("txStart").disabled=aberta;$("txCommit").disabled=!aberta;$("txRollback").disabled=!aberta};
 $("txStart").onclick=()=>{aberta=true;ev("START TRANSACTION;","Abriu. As próximas mudanças ficam pendentes.");pinta()};
 const up=d=>{ve+=d;if(aberta)ev(`UPDATE usuario SET moedas = moedas ${d>0?"+":"−"} 10 WHERE id_usuario = 1;`,`Pendente: só esta conexão vê ${ve}. Outras ainda veem ${banco} (isolamento).`);else{banco=ve;ev(`UPDATE usuario SET moedas = moedas ${d>0?"+":"−"} 10 WHERE id_usuario = 1;`,"Sem transação aberta: o MySQL confirma sozinho (autocommit).")}pinta()};
 $("txMais").onclick=()=>up(10);$("txMenos").onclick=()=>up(-10);
 $("txCommit").onclick=()=>{banco=ve;aberta=false;ev("COMMIT;",`Confirmado: ${banco} moedas gravadas para todos (durabilidade).`);pinta()};
 $("txRollback").onclick=()=>{ve=banco;aberta=false;ev("ROLLBACK;",`Desfeito: tudo volta para ${banco} (atomicidade).`);pinta()};
 ev("—","Comece por START TRANSACTION, faça UPDATEs e termine com COMMIT ou ROLLBACK.");pinta();
}

/* injeção */
{
 const inp=document.getElementById("injEntrada"),$=id=>document.getElementById(id);
 const atualiza=()=>{
  const v=inp.value;
  $("injRuim").innerHTML=`SELECT * FROM usuario WHERE email = '<mark>${esc(v)}</mark>'`;
  $("injBom").innerHTML=`SELECT * FROM usuario WHERE email = <mark class="ok">?</mark><br><span style="color:var(--suave)">valor enviado à parte:</span> ${esc(JSON.stringify(v))}`;
  let r;
  if(!v.includes("'"))r="Sem aspas no texto: a consulta continua igual. O perigo aparece quando alguém digita uma aspa.";
  else if(/drop\s+table/i.test(v))r="A aspa fecha o texto e o resto vira um segundo comando: apagaria a tabela de usuários.";
  else if(/or\s*'?\s*1\s*'?\s*=\s*'?\s*1/i.test(v))r="A aspa fecha o texto e o OR '1'='1' torna o WHERE sempre verdadeiro: voltariam todos os usuários.";
  else r="A aspa quebra o texto: o comando muda ou dá erro de sintaxe.";
  $("injRuimV").textContent=r;$("injRuimV").style.color="var(--rosa)";
  $("injBomV").textContent="O banco procura um e-mail igual a esse texto, letra por letra. Nada nele é lido como comando.";$("injBomV").style.color="var(--verde)";
 };
 inp.addEventListener("input",atualiza);
 document.querySelectorAll("#r12 .acoes button[data-v]").forEach(bt=>bt.addEventListener("click",()=>{inp.value=bt.dataset.v;atualiza()}));
 atualiza();
}
}
