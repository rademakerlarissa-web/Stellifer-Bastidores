/* Navegação: menu lateral, rolagem até as seções e imagem ampliada do DER/MER. */
{
const {req,esc}=window.Ap;
const dlg=document.getElementById("dlgMer");
document.getElementById("abrirMer").addEventListener("click",()=>{try{dlg.showModal()}catch(e){dlg.setAttribute("open","")}});
document.getElementById("fecharMer").addEventListener("click",()=>dlg.close());
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});

const pills=[...document.querySelectorAll("#trilha .pill")];
const alvos=pills.map(p=>{const h=p.getAttribute("href");return h==="#inicio"?document.querySelector(".hero"):document.querySelector(h)});
const lado=document.getElementById("lado"),veu=document.getElementById("veu"),abre=document.getElementById("abreLado");
const mostraPill=p=>{const t=p.offsetTop,b=t+p.offsetHeight;if(t<lado.scrollTop+60||b>lado.scrollTop+lado.clientHeight-20)lado.scrollTop=t-lado.clientHeight/2}; 
let ativo=-1;
const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){const i=alvos.indexOf(e.target);if(i<0||i===ativo)return;ativo=i;pills.forEach((p,j)=>p.classList.toggle("on",j===i));mostraPill(pills[i])}})},{rootMargin:"-35% 0px -60% 0px"});
const topo=()=>document.querySelector("header.top").offsetHeight+16;
const fecha=()=>{lado.classList.remove("aberta");veu.hidden=true;abre.setAttribute("aria-expanded","false")};
abre.addEventListener("click",()=>{const a=!lado.classList.contains("aberta");lado.classList.toggle("aberta",a);veu.hidden=!a;abre.setAttribute("aria-expanded",String(a))});
veu.addEventListener("click",fecha);
document.addEventListener("keydown",e=>{if(e.key==="Escape")fecha()});
lado.addEventListener("click",e=>{if(e.target.closest("a"))fecha()});
document.addEventListener("click",e=>{
 const a=e.target.closest('a[href^="#"]');if(!a)return;
 const alvo=document.querySelector(a.getAttribute("href"));if(!alvo)return;
 e.preventDefault();
 const calma=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const y=alvo.getBoundingClientRect().top+window.scrollY-topo();
 window.scrollTo({top:Math.max(0,y),behavior:calma?"auto":"smooth"});
 try{history.replaceState(null,"",a.getAttribute("href"))}catch(_){}
});
alvos.forEach(a=>a&&obs.observe(a));
}
