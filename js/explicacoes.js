/* Explicações ao passar o mouse no modelo relacional e na álgebra relacional. */
{
const {req,esc}=window.Ap;
/* modelo relacional: explicação por linha */
{
 const box=document.getElementById("esqRel");
 const EX={
  usuario:"Tabela da entidade Usuário. A chave primária id_usuario identifica cada conta. Não tem chave estrangeira: é a tabela de onde as outras partem. nome_usuario e email são UNIQUE.",
  diario:"Relacionamento 1:1 Usuário possui Diário. A chave estrangeira id_usuario fica no diário e é UNIQUE, por isso cada usuário tem no máximo um diário.",
  tipo:"Tabela da entidade Tipo (Filme, Livro, Anime, Mangá, Série, Dorama). Cada nome existe uma vez e as obras só apontam para ele.",
  obra:"Relacionamento N:1 Obra pertence a Tipo. A chave vai para o lado N: id_tipo fica na obra, é NOT NULL porque a participação da obra é total.",
  genero:"Tabela da entidade Gênero. Cada gênero é guardado uma vez só, como pede a normalização.",
  obra_genero:"Relacionamento N:M entre Obra e Gênero, que vira tabela própria. A chave primária é composta pelas duas chaves estrangeiras: o mesmo par obra + gênero não se repete.",
  item_diario:"Tabela central: a experiência de um usuário com uma obra. Recebe duas chaves estrangeiras, id_diario (1:N Diário contém Item) e id_obra (N:1 Item refere-se a Obra), ambas NOT NULL.",
  anotacao:"Relacionamento 1:N Item possui Anotação. A chave id_item fica na anotação e é NOT NULL: não existe anotação sem item.",
  conquista:"Tabela da entidade Conquista: nome, descrição e quanto XP ela dá. Não depende de nenhuma outra tabela.",
  usuario_conquista:"Relacionamento N:M Usuário desbloqueia Conquista, que vira tabela própria com chave primária composta. data_conquista é o atributo do relacionamento.",
  auditoria_conquista:"Tabela preenchida pelo gatilho. Tem chave primária própria (id_auditoria) e duas chaves estrangeiras, porque o mesmo par usuário + conquista pode aparecer mais de uma vez no histórico."
 };
 const dica=document.createElement("div");dica.className="dica";dica.setAttribute("role","status");box.appendChild(dica);
 let atual=null;
 const linhas=[...box.children].filter(d=>d.tagName==="DIV"&&!d.classList.contains("dica"));
 linhas.forEach(d=>{const k=d.textContent.split("(")[0].trim();if(EX[k]){d.dataset.x=EX[k];d.tabIndex=0}});
 const mostra=d=>{if(!d.dataset.x)return;if(atual)atual.classList.remove("ativa");atual=d;d.classList.add("ativa");dica.textContent=d.dataset.x;
  const rb=box.getBoundingClientRect(),rl=d.getBoundingClientRect();
  const cima=rb.bottom-rl.bottom<110&&rl.top-rb.top>120;
  dica.classList.toggle("cima",cima);dica.classList.toggle("baixo",!cima);
  if(cima){dica.style.top="";dica.style.bottom=(rb.bottom-rl.top+8)+"px"}else{dica.style.bottom="";dica.style.top=(rl.bottom-rb.top+8)+"px"}
  dica.classList.add("on")};
 const esconde=()=>{dica.classList.remove("on");if(atual){atual.classList.remove("ativa");atual=null}};
 box.addEventListener("mouseover",e=>{const d=e.target.closest("#esqRel > div");if(d&&d!==dica)mostra(d)});
 box.addEventListener("mouseleave",esconde);
 box.addEventListener("focusin",e=>{const d=e.target.closest("#esqRel > div");if(d)mostra(d)});
 box.addEventListener("focusout",esconde);
 box.addEventListener("click",e=>{const d=e.target.closest("#esqRel > div");if(d&&d!==atual)mostra(d)});
}

/* álgebra: explicação de cada parte das expressões */
document.querySelectorAll("#r4 .cartao").forEach(box=>{
 if(!box.querySelector(".ax"))return;
 const dica=document.createElement("div");dica.className="dica";dica.setAttribute("role","status");box.appendChild(dica);
 let atual=null;
 const mostra=el=>{if(atual)atual.classList.remove("ativa");atual=el;el.classList.add("ativa");dica.textContent=el.dataset.x;
  const rb=box.getBoundingClientRect(),rl=el.getBoundingClientRect();
  const cima=rb.bottom-rl.bottom<110&&rl.top-rb.top>120;
  dica.classList.toggle("cima",cima);dica.classList.toggle("baixo",!cima);
  if(cima){dica.style.top="";dica.style.bottom=(rb.bottom-rl.top+8)+"px"}else{dica.style.bottom="";dica.style.top=(rl.bottom-rb.top+8)+"px"}
  dica.classList.add("on")};
 const esconde=()=>{dica.classList.remove("on");if(atual){atual.classList.remove("ativa");atual=null}};
 box.addEventListener("mouseover",e=>{const el=e.target.closest(".ax");if(el)mostra(el);else if(atual&&!e.target.closest(".dica"))esconde()});
 box.addEventListener("mouseleave",esconde);
 box.addEventListener("focusin",e=>{const el=e.target.closest(".ax");if(el)mostra(el)});
 box.addEventListener("focusout",esconde);
 box.addEventListener("click",e=>{const el=e.target.closest(".ax");if(el&&el!==atual)mostra(el)});
});

/* árvore da álgebra ligada aos passos */
{
 const arv=document.querySelector(".arvore"),pas=document.getElementById("passosAlg");
 const acende=k=>{arv.classList.toggle("foco",!!k);arv.querySelectorAll(".no-a").forEach(g=>g.classList.toggle("on",g.dataset.k===k));pas.querySelectorAll("li").forEach(li=>li.classList.toggle("on",li.dataset.k===k))};
 for(const el of [arv,pas]){el.addEventListener("mouseover",e=>{const t=e.target.closest("[data-k]");acende(t?t.dataset.k:null)});el.addEventListener("mouseleave",()=>acende(null))}
 pas.addEventListener("focusin",e=>{const t=e.target.closest("[data-k]");if(t)acende(t.dataset.k)});pas.addEventListener("focusout",()=>acende(null));
}
}
