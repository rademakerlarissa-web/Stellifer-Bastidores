/* Abertura: lista de tópicos, constelação dos 12 requisitos, resumo e selos numerados. */
{
const {req,esc}=window.Ap;
document.getElementById("trilha").innerHTML='<a class="pill" href="#inicio"><b>✦</b>Início</a><a class="pill" href="#site"><b>✦</b>Conheça o Stellifer</a><a class="pill" href="#bastidores"><b>✦</b>Por trás da tela</a>'+req.map((r,i)=>`<a class="pill" href="#r${i+1}"><b>${i+1}</b>${r[1]}</a>`).join("")+'<a class="pill sep" href="#resumo"><b>✓</b>Resumo</a>';
document.getElementById("legenda").innerHTML=req.map((r,i)=>`<li><b>${i+1}</b>${r[1]}</li>`).join("");
document.getElementById("check").innerHTML=req.map((r,i)=>`<li><span><b>${i+1}. ${r[1]}</b><br><span style="color:var(--suave);font-size:14px">${esc(r[2])}</span></span></li>`).join("");

const pts=[[40,232],[92,186],[66,116],[128,62],[196,96],[176,168],[238,214],[300,172],[282,104],[344,56],[384,128],[356,230]];
const estrela=(x,y,r)=>`M${x} ${y-r}L${x+r*.28} ${y-r*.28}L${x+r} ${y}L${x+r*.28} ${y+r*.28}L${x} ${y+r}L${x-r*.28} ${y+r*.28}L${x-r} ${y}L${x-r*.28} ${y-r*.28}Z`;
let s=1234567;const rnd=()=>(s=s*16807%2147483647)/2147483647;
let poeira="";for(let i=0;i<70;i++){poeira+=`<circle cx="${(rnd()*420).toFixed(1)}" cy="${(rnd()*290).toFixed(1)}" r="${(rnd()*1.2+.3).toFixed(2)}" fill="#fff" opacity="${(rnd()*.5+.2).toFixed(2)}"/>`}
const linha=pts.map((p,i)=>(i?"L":"M")+p[0]+" "+p[1]).join("");
document.getElementById("constelacao").innerHTML=poeira+
 `<path d="${linha}" stroke="rgba(246,215,122,.45)" stroke-width="1.5" stroke-dasharray="4 5" fill="none"/>`+
 pts.map((p,i)=>`<a class="st" href="#r${i+1}" aria-label="${i+1}. ${esc(req[i][1])}"><circle class="halo" cx="${p[0]}" cy="${p[1]}" r="17"/><path class="brilho" style="animation-delay:${(i*.29).toFixed(2)}s" d="${estrela(p[0],p[1],11)}" fill="#f6d77a"/><text x="${p[0]+(p[0]>360?-24:15)}" y="${p[1]+(p[1]<80?24:-12)}">${i+1}</text></a>`).join("");

const selo=n=>`<div class="num"><svg viewBox="0 0 62 62"><path d="M31 3l6.6 21.4L59 31l-21.4 6.6L31 59l-6.6-21.4L3 31l21.4-6.6z" fill="var(--ouro-c)" stroke="var(--ouro)" stroke-width="1.5"/></svg><span>${n}</span></div>`;
document.querySelectorAll(".cab[data-n]").forEach(c=>c.insertAdjacentHTML("afterbegin",selo(c.dataset.n)));
}
