/* Blocos de código: realce de sintaxe, botão Copiar e explicação de cada linha. */
{
const {req,esc}=window.Ap;
const KW=/\b(SELECT|FROM|WHERE|JOIN|ON|AND|OR|ORDER|BY|GROUP|HAVING|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|VIEW|OR|REPLACE|AS|INDEX|ALTER|MODIFY|ADD|CONSTRAINT|CHECK|PRIMARY|KEY|FOREIGN|REFERENCES|NOT|NULL|UNIQUE|DEFAULT|AUTO_INCREMENT|FUNCTION|PROCEDURE|TRIGGER|RETURNS|RETURN|DETERMINISTIC|READS|SQL|DATA|BEGIN|END|IF|THEN|EXISTS|IN|AFTER|FOR|EACH|ROW|NEW|START|TRANSACTION|COMMIT|ROLLBACK|CALL|EXPLAIN|IGNORE|DESC|LIMIT|BETWEEN|IS|DISTINCT|INT|VARCHAR|TINYINT|TEXT|LONGTEXT|DATE|DATETIME|BOOLEAN|FALSE|TRUE|const|await|async|try|catch|finally|throw|return|function|require|module|exports)\b/g;
const FN=/\b(COUNT|COALESCE|CURRENT_TIMESTAMP|fn_contar_anotacoes|sp_registrar_conquista|execute|beginTransaction|commit|rollback|release|createPool|getConnection|promise)\b/g;
function realcaLinha(l){
 let i=l.search(/--|\/\/(?!\S*:\/)/);let cod=i<0?l:l.slice(0,i),com=i<0?"":l.slice(i);
 let out="",re=/('[^']*'|"[^"]*"|`[^`]*`)/g,last=0,m;
 const pinta=x=>esc(x).replace(KW,'<span class="k">$1</span>').replace(FN,'<span class="f">$1</span>').replace(/(?<![&#\w])(\d+)\b/g,'<span class="n">$1</span>');
 while((m=re.exec(cod))){out+=pinta(cod.slice(last,m.index))+'<span class="s">'+esc(m[0])+'</span>';last=m.index+m[0].length}
 out+=pinta(cod.slice(last));
 return out+(com?'<span class="c">'+esc(com)+'</span>':"");
}
const X=window.Explica;
document.querySelectorAll(".codigo").forEach(b=>{
 const pre=b.querySelector("pre");const txt=pre.textContent;
 let ctx="";const linhas=txt.split("\n");const ex=[];
 pre.innerHTML=linhas.map((l,i)=>{const e=X?X.explicaLinha(l,ctx):"";if(X)ctx=X.contexto(l,ctx);ex.push(e);return `<span class="ln${e?"":" vazio"}" data-i="${i}"${e?' tabindex="0"':""}>${realcaLinha(l)||" "}</span>`}).join("\n");
 b.insertAdjacentHTML("afterbegin",`<div class="tt"><span>${esc(b.dataset.t||"Código")} <span class="ajuda">· passe o mouse nas linhas</span></span><button type="button">Copiar</button></div>`);
 const dica=document.createElement("div");dica.className="dica";dica.setAttribute("role","status");b.appendChild(dica);
 const bt=b.querySelector(".tt button");
 bt.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(txt);bt.textContent="Copiado"}catch(e){bt.textContent="Selecione o texto"}setTimeout(()=>bt.textContent="Copiar",1600)});
 let atual=null;
 const mostra=ln=>{
  if(atual)atual.classList.remove("ativa");
  const e=ex[+ln.dataset.i];if(!e){esconde();return}
  atual=ln;ln.classList.add("ativa");dica.textContent=e;
  const rb=b.getBoundingClientRect(),rl=ln.getBoundingClientRect();
  const embaixo=rl.bottom-rb.top, espaco=rb.bottom-rl.bottom;
  dica.classList.toggle("cima",espaco<90&&rl.top-rb.top>110);dica.classList.toggle("baixo",!dica.classList.contains("cima"));
  if(dica.classList.contains("cima")){dica.style.top="";dica.style.bottom=(rb.bottom-rl.top+8)+"px"}else{dica.style.bottom="";dica.style.top=(embaixo+8)+"px"}
  dica.classList.add("on");
 };
 const esconde=()=>{dica.classList.remove("on");if(atual){atual.classList.remove("ativa");atual=null}};
 pre.addEventListener("mouseover",e=>{const ln=e.target.closest(".ln");if(ln)mostra(ln)});
 pre.addEventListener("mouseleave",esconde);
 pre.addEventListener("focusin",e=>{const ln=e.target.closest(".ln");if(ln)mostra(ln)});
 pre.addEventListener("focusout",esconde);
 pre.addEventListener("click",e=>{const ln=e.target.closest(".ln");if(ln&&ln!==atual)mostra(ln)});
 pre.addEventListener("scroll",esconde,{passive:true});
});
}
