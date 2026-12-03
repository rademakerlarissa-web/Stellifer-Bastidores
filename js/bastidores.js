/* "Por trás da tela": etapas que acendem uma por vez. */
{
const {req,esc}=window.Ap;
/* bastidores: um de cada vez, a cada 10 s, começando quando a seção aparece */
{
 const nos=[...document.querySelectorAll("#fluxoB .no")],cx=document.getElementById("fluxoTxt");
 const txt=[
  ["Navegador","Você clica em Salvar, Adicionar obra ou só abre uma página. O JavaScript da página monta um JSON e chama a API com fetch."],
  ["Express","O servidor Node recebe o pedido na rota certa, como PUT /diario/1/itens/7, confere os campos obrigatórios e se aquele item é mesmo do usuário."],
  ["Repository","Cadastro e login pedem ao usuarioRepository, que guarda as consultas de usuário em métodos com nome. As outras rotas escrevem o SQL em rotas/stellifer.js."],
  ["mysql2","O driver pega uma conexão do pool e envia o SQL com ? e, separados, os valores. É isso que impede SQL injection."],
  ["MySQL","O banco valida NOT NULL, UNIQUE, CHECK e chaves estrangeiras, grava ou lê os dados, dispara o gatilho se for uma conquista e devolve o resultado, que volta em JSON até a tela."]];
 let i=-1,timer=null,visivel=false;
 const barra=cx.querySelector(".barra i");
 const acende=n=>{i=n;nos.forEach((no,j)=>no.classList.toggle("brilha",j===i));cx.querySelector("b").textContent=txt[i][0];cx.querySelector("span").textContent=txt[i][1];
  barra.classList.remove("corre");void barra.offsetWidth;barra.classList.add("corre")};
 const proximo=()=>acende((i+1)%nos.length);
 const liga=()=>{if(timer)return;if(i<0)acende(0);else{barra.classList.remove("corre");void barra.offsetWidth;barra.classList.add("corre")}timer=setInterval(proximo,10000)};
 const desliga=()=>{clearInterval(timer);timer=null};
 nos.forEach((no,j)=>{no.tabIndex=0;no.setAttribute("role","button");const vai=()=>{desliga();acende(j);if(visivel)timer=setInterval(proximo,10000)};no.addEventListener("click",vai);no.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();vai()}})});
 cx.querySelector("b").textContent="Por trás da tela";cx.querySelector("span").textContent="Cada etapa acende por vez. Clique numa etapa para ir direto a ela.";
 const ob=new IntersectionObserver(es=>{for(const e of es){visivel=e.isIntersecting;visivel?liga():desliga()}},{threshold:.45});
 ob.observe(document.getElementById("fluxoB"));
}
}
