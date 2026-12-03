/* MER interativo (requisito 1) e painel de detalhes. */
{
const {req,esc}=window.Ap;
const M=window.Modelo;
if(M){
 const sv=document.getElementById("merSvg");
 const temaPag={ent:"var(--verde-c)",entBorda:"var(--verde-m)",rx:16,entTxt:"var(--verde)",entFonte:"600 21px Fraunces, Georgia, serif",entCaixa:false,
  los:"var(--rosa-c)",losBorda:"var(--rosa)",losTxt:"var(--rosa)",losFonte:"800 17px Nunito, sans-serif",
  linha:"var(--verde-m)",fundo:"var(--papel)",atBorda:"var(--lilas)",atTxt:"var(--ink)",atFs:17,atFonte:"Nunito, sans-serif",pk:"var(--ouro)",estrela:true,
  card:"var(--lilas)",cardFonte:"600 22px Fraunces, Georgia, serif",passo:24,dw:140,dh:74,eh:62};
 const est=(x,y,r,o)=>`<path d="M${x} ${y-r}L${x+r*.28} ${y-r*.28}L${x+r} ${y}L${x+r*.28} ${y+r*.28}L${x} ${y+r}L${x-r*.28} ${y+r*.28}L${x-r} ${y}L${x-r*.28} ${y-r*.28}Z" fill="var(--ouro)" opacity="${o}"/>`;
 const enfeite=[[740,640,14,.35],[1330,660,10,.3],[1560,700,16,.28],[640,250,9,.3],[1300,250,12,.3],[30,850,11,.25],[860,1040,9,.25],[1250,1060,13,.25],[380,580,8,.3]].map(a=>est(...a)).join("");
 sv.innerHTML=`<g aria-hidden="true">${enfeite}</g>`+M.mer(0,0,temaPag);
 
 const nomeE=k=>M.T[k].t;
 const vizinhos=id=>{const on=new Set([id]);for(const r of M.R){if(r.id===id){on.add(r.a);on.add(r.b)}else if(r.a===id||r.b===id){on.add(r.id);on.add(r.a===id?r.b:r.a)}}return on};
 let sel="item_diario";
 const foco=(id,dim=true)=>{const on=vizinhos(id);sv.classList.toggle("foco",dim);sv.querySelectorAll(".ent,.rel").forEach(g=>{g.classList.toggle("on",on.has(g.dataset.id));g.classList.toggle("sel",g.dataset.id===sel)})};
 const rotulo={PK:["PK","t5"],AI:["AUTO_INCREMENT","t4"],NN:["NOT NULL","t1"],UQ:["UNIQUE","t3"]};
 const tags=f=>f.split(" ").filter(Boolean).map(x=>{if(rotulo[x])return `<span class="tag ${rotulo[x][1]}">${rotulo[x][0]}</span>`;const[k,v]=x.split(":");if(k==="FK")return `<span class="tag t2">FK → ${esc(v)}</span>`;if(k==="DEF")return `<span class="tag t4">DEFAULT ${esc(v)}</span>`;if(k==="CK")return `<span class="tag t3">CHECK ${v==="1-5"?"1 a 5":"IN (4 valores)"}</span>`;return ""}).join("");
 const tabela=k=>`<div class="scroll mt"><table class="cols"><thead><tr><th>Coluna</th><th>Tipo</th><th>Restrições</th></tr></thead><tbody>${M.T[k].c.map(c=>`<tr><td data-l="Coluna"><code>${esc(c[0])}</code></td><td data-l="Tipo">${esc(c[1])}</td><td data-l="Restrições">${tags(c[2])}</td></tr>`).join("")}</tbody></table></div>`;
 const card=r=>`${r.ca}:${r.cb}`;
 const nm={r6:"obra_genero",r7:"usuario_conquista"};
 const painel=document.getElementById("merPainel");
 function mostra(id){
  sel=id;foco(id,false);
  if(M.T[id]&&M.E[id]){
   const rs=M.R.filter(r=>r.a===id||r.b===id);
   painel.innerHTML=`<span class="painel-tipo t1">Entidade</span><h3>${esc(nomeE(id))}</h3><p class="mt">${esc(M.T[id].d)}</p><p class="pede" style="font-size:14px">Tabela <code>${esc(id)}</code> no SQL:</p>${tabela(id)}<p class="mt" style="margin-bottom:0"><b>Relacionamentos</b></p><div class="lig">${rs.map(r=>`<button type="button" data-v="${r.id}">${esc(r.n)} ${esc(nomeE(r.a===id?r.b:r.a))} · ${card(r)}</button>`).join("")}</div>`;
  }else{
   const r=M.R.find(x=>x.id===id);
   const part=(k,t)=>`<li><b>${esc(nomeE(k))}</b>: ${t?"total, toda linha participa":"parcial, pode existir sem o relacionamento"}</li>`;
   painel.innerHTML=`<span class="painel-tipo t5">Relacionamento</span><h3>${esc(nomeE(r.a))} ${esc(r.n)} ${esc(nomeE(r.b))}</h3><p class="mt"><span class="tag ${/M/.test(r.cb)?"t2":r.ca===r.cb?"t4":"t1"}">${card(r)}</span> ${esc(r.f)}</p><ul style="padding-left:20px;margin:8px 0 12px">${part(r.a,r.ta)}${part(r.b,r.tb)}</ul>${r.at?`<p>Atributo do relacionamento: <code>${esc(r.at)}</code></p>`:""}<p><b>No modelo relacional:</b> ${r.s}</p>${nm[id]?tabela(nm[id]):""}<div class="lig">${[r.a,r.b].map(k=>`<button type="button" data-v="${k}">${esc(nomeE(k))}</button>`).join("")}</div>`;
  }
 }
 painel.addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(b)mostra(b.dataset.v)});
 sv.addEventListener("mouseover",e=>{const g=e.target.closest(".ent,.rel");if(g)foco(g.dataset.id)});
 sv.addEventListener("mouseleave",()=>foco(sel,false));
 sv.addEventListener("click",e=>{const g=e.target.closest(".ent,.rel");if(g)mostra(g.dataset.id)});
 sv.addEventListener("keydown",e=>{const g=e.target.closest(".ent,.rel");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();mostra(g.dataset.id)}});
 document.querySelector("#merRels tbody").innerHTML=M.R.map(r=>`<tr data-v="${r.id}"><td data-l="Relacionamento">${esc(nomeE(r.a))} <b>${esc(r.n)}</b> ${esc(nomeE(r.b))}</td><td data-l="Card."><span class="tag ${/M/.test(r.cb)?"t2":r.ca===r.cb?"t4":"t1"}">${card(r)}</span></td><td data-l="Participação">${[[r.a,r.ta],[r.b,r.tb]].map(([k,t])=>`${esc(nomeE(k))} ${t?"total":"parcial"}`).join(", ")}</td></tr>`).join("");
 document.querySelector("#merRels tbody").addEventListener("click",e=>{const t=e.target.closest("tr[data-v]");if(t){mostra(t.dataset.v);{const r=document.getElementById("merScroll").getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)window.scrollTo({top:r.top+scrollY-140,behavior:"smooth"})}}});
 const zb=document.getElementById("zoomMer"),sc=document.getElementById("merScroll");
 zb.addEventListener("click",()=>{const g=sc.classList.toggle("grande");zb.textContent=g?"Reduzir":"Ampliar"});
 mostra(sel);
}
}
