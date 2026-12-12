var items=[
{n:"Pizza de Presunto e Manjericão",c:"Pizzas",d:"Presunto, muçarela e folhas de manjericão fresco.",i:"img/pizza-de-presunto-e-manjericao.jpg"},
{n:"Pizza de Rúcula com Tomate Seco",c:"Pizzas",d:"Muçarela, rúcula fresca e tomate seco.",i:"img/pizza-de-rucula-com-tomate-seco.jpg"},
{n:"Pizza de Milho com Calabresa",c:"Pizzas",d:"Milho, ervilha, calabresa, palmito e azeitonas pretas.",i:"img/pizza-de-milho-com-calabresa.jpg"},
{n:"Gratinado da Casa",c:"Pratos",d:"Servido quente, na chapa, com queijo dourado.",i:"img/gratinado-da-casa.jpg"},
{n:"Coxinha de Frango",c:"Pratos",d:"Massa crocante por fora e frango desfiado por dentro.",i:"img/coxinha-de-frango.jpg"},
{n:"Carne com Fritas e Acompanhamentos",c:"Pratos",d:"Carne grelhada, batata frita, arroz de couve e farofa.",i:"img/carne-com-fritas-e-acompanhamentos.jpg"},
{n:"Pizza Doce de Chocolate com Morango",c:"Sobremesas",d:"Massa fina coberta com chocolate e morangos.",i:"img/pizza-doce-de-chocolate-com-morango.jpg"},
{n:"Sorvete com Chantilly e Calda",c:"Sobremesas",d:"Sorvete de creme, chantilly e calda de chocolate.",i:"img/sorvete-com-chantilly-e-calda.jpg"},
{n:"Torta de Morango",c:"Sobremesas",d:"Camadas de bolo e creme com morangos e cobertura de maracujá.",i:"img/torta-de-morango.jpg"},
{n:"Petit Gâteau com Sorvete",c:"Sobremesas",d:"Bolinho de chocolate quente com bola de sorvete.",i:"img/petit-gateau-com-sorvete.jpg"},
{n:"Torta de Chocolate",c:"Sobremesas",d:"Base crocante e cobertura cremosa de chocolate.",i:"img/torta-de-chocolate.jpg"},
{n:"Bomba de Chocolate",c:"Sobremesas",d:"Massa leve recheada e coberta com chocolate.",i:"img/bomba-de-chocolate.jpg"},
{n:"Vinhos",c:"Bebidas",d:"Carta de vinhos para acompanhar a refeição.",i:"img/vinhos.jpg"}];
var cats=["Todos","Pizzas","Pratos","Sobremesas","Bebidas"],grid=document.getElementById("grid"),chips=document.getElementById("chips");
items.forEach(function(x){var a=document.createElement("article");a.className="card";a.dataset.c=x.c;
a.innerHTML='<div class="ph"><img loading="lazy" alt="'+x.n+'" style="object-position:50% '+(x.n.indexOf("Rúcula")>-1?"22%":"50%")+'" src="'+x.i+'"></div><div class="tx"><em>'+x.c+'</em><h3>'+x.n+'</h3><p>'+x.d+'</p></div>';grid.appendChild(a)});
function show(c){var k=0;grid.querySelectorAll(".card").forEach(function(a){var ok=c==="Todos"||a.dataset.c===c;a.hidden=!ok;a.style.animation="none";if(ok){a.offsetWidth;a.style.setProperty("--i",k++);a.style.animation=""}});
chips.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-pressed",b.textContent===c)})}
cats.forEach(function(c){var b=document.createElement("button");b.type="button";b.textContent=c;b.onclick=function(){show(c)};chips.appendChild(b)});
show("Todos");
var h=document.getElementById("top");function sc(){h.classList.toggle("solid",scrollY>40)}addEventListener("scroll",sc,{passive:true});sc();
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll(".rv").forEach(function(el,i){el.style.transitionDelay=(i%3)*90+"ms";io.observe(el)});
document.querySelectorAll("[data-open]").forEach(function(b){b.onclick=function(){var d=document.getElementById(b.dataset.open);if(d.showModal)d.showModal()}});
document.querySelectorAll("[data-close]").forEach(function(b){b.onclick=function(){b.closest("dialog").close()}});
document.querySelectorAll("dialog").forEach(function(d){d.addEventListener("click",function(e){if(e.target===d)d.close()})});
var cb=document.getElementById("cb"),saved=null;try{saved=localStorage.getItem("pz_cookies")}catch(e){}
if(!saved)cb.hidden=false;
function ck(v){try{localStorage.setItem("pz_cookies",v)}catch(e){}cb.hidden=true}
document.getElementById("cy").onclick=function(){ck("aceito")};document.getElementById("cn").onclick=function(){ck("recusado")};
