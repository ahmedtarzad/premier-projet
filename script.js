document.documentElement.classList.add('js');
const P=[
{id:'soleil',n:'Poulet Soleil',d:'Poulet fermier, citron confit, gingembre et riz safrané.',p:12.9,t:'Doux',bg:'#F9DC9B',c:['#F2C14E','#E9A23B','#7A9A3C']},
{id:'lune',n:'Curry Lune',d:'Potimarron rôti, lait de coco, curry doux et pois chiches.',p:11.9,t:'Végétal',bg:'#F7C79C',c:['#E8833A','#F4B860','#FBF3E4']},
{id:'braise',n:'Bœuf Braise',d:'Bœuf mijoté 6 h, miel, cacao et piment doux.',p:13.9,t:'Intense',bg:'#E9B08F',c:['#8B3A22','#C8472B','#E9A23B']}];
const eur=v=>v.toFixed(2).replace('.',',')+' €';
function bowl(k,c,steam){return `<svg viewBox="0 0 200 175" aria-hidden="true"><defs><linearGradient id="g${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF6E2"/><stop offset="1" stop-color="#D9B98A"/></linearGradient><radialGradient id="f${k}" cx=".4" cy=".3"><stop offset="0" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[0]}"/></radialGradient></defs>
<ellipse cx="100" cy="160" rx="70" ry="9" fill="#2A1D14" opacity=".2"/>
<path d="M12 84Q14 152 100 154Q186 152 188 84Z" fill="url(#g${k})"/><path d="M30 118Q100 134 170 118" stroke="${c[1]}" stroke-width="5" fill="none" opacity=".55"/>
<ellipse cx="100" cy="84" rx="88" ry="22" fill="#EBD3A6"/><ellipse cx="100" cy="82" rx="78" ry="17" fill="url(#f${k})"/>
<path d="M44 82Q100 14 156 82Z" fill="url(#f${k})"/>
<circle cx="80" cy="60" r="9" fill="${c[1]}"/><circle cx="112" cy="52" r="11" fill="${c[0]}" opacity=".9"/><circle cx="130" cy="70" r="8" fill="${c[1]}"/><circle cx="66" cy="76" r="7" fill="${c[0]}"/><circle cx="98" cy="72" r="6" fill="${c[2]}"/>
<ellipse cx="96" cy="38" rx="14" ry="6" fill="${c[2]}" transform="rotate(-25 96 38)"/><ellipse cx="116" cy="34" rx="12" ry="5" fill="#5B7A3A" transform="rotate(20 116 34)"/><circle cx="86" cy="44" r="4" fill="${c[2]}"/>
${steam?'<g class="steam"><path d="M80 24Q70 10 80 0"/><path d="M104 20Q94 6 104 -6"/><path d="M128 26Q118 12 128 2"/></g>':''}</svg>`}
document.getElementById('heroBowl').innerHTML=bowl('h',P[0].c,1);
document.getElementById('prods').innerHTML=P.map((x,i)=>`<article class="card rv" style="transition-delay:${i*.12}s"><div class="pic" style="background:radial-gradient(circle at 50% 40%,#fff8,${x.bg})"><span class="tag">${x.t}</span>${bowl(x.id,x.c)}</div><h3>${x.n}</h3><p>${x.d}</p><div class="buy"><span class="price">${eur(x.p)}</span><button class="add" data-id="${x.id}" aria-label="Ajouter ${x.n}">+</button></div></article>`).join('');
let cart={},promo=false;
try{cart=JSON.parse(localStorage.getItem('ambree')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('ambree',JSON.stringify(cart))}catch(e){}};
const dr=document.getElementById('dr'),ov=document.getElementById('ov');
function toggle(o){dr.classList.toggle('on',o);ov.classList.toggle('on',o)}
function render(done){
const ids=Object.keys(cart).filter(k=>cart[k]>0);
document.getElementById('cnt').textContent=ids.reduce((s,k)=>s+cart[k],0);
let h=`<div class="dh"><h3>Votre panier</h3><button class="x" id="cl" aria-label="Fermer">×</button></div>`;
if(done){h+=`<div class="items empty"><div style="font-size:3rem">☀️</div><h3 style="font-size:1.5rem;color:var(--ink)">Merci !</h3><p>Commande de démonstration enregistrée. Aucun paiement n’a été effectué.</p></div><button class="btn" id="cl2">Fermer</button>`}
else if(!ids.length){h+=`<div class="items empty">Votre panier est vide.<br>Choisissez une saveur ✺</div>`}
else{
const sub=ids.reduce((s,k)=>s+cart[k]*P.find(x=>x.id===k).p,0),rem=promo?sub*.2:0,fee=sub-rem>=35?0:3.5;
h+=`<div class="items">`+ids.map(k=>{const x=P.find(y=>y.id===k);return `<div class="it"><div class="th" style="background:${x.bg}">${bowl('c'+k,x.c)}</div><div>${x.n}<small>${eur(x.p)}</small></div><div class="q"><button data-m="${k}">−</button>${cart[k]}<button data-p="${k}">+</button></div></div>`}).join('')+`</div>
<div class="cp"><input id="pc" placeholder="Code promo" value="${promo?'BIENVENUE20':''}"><button class="btn ghost" id="pa" style="padding:8px 16px">OK</button></div>
<div class="tot"><div><span>Sous-total</span><span>${eur(sub)}</span></div>${promo?`<div><span>Code BIENVENUE20</span><span>−${eur(rem)}</span></div>`:''}<div><span>Livraison (illustratif)</span><span>${fee?eur(fee):'Offerte'}</span></div><div class="t"><span>Total</span><span>${eur(sub-rem+fee)}</span></div></div>
<button class="btn" id="go" style="width:100%;justify-content:center;margin-top:14px">Valider la commande (démo)</button><p class="demo">Panier de démonstration : aucun paiement réel.</p>`}
dr.innerHTML=h;
dr.querySelectorAll('#cl,#cl2').forEach(b=>b.onclick=()=>toggle(false));
dr.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{cart[b.dataset.p]++;save();render()});
dr.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{cart[b.dataset.m]--;save();render()});
const pa=document.getElementById('pa');if(pa)pa.onclick=()=>{promo=document.getElementById('pc').value.trim().toUpperCase()==='BIENVENUE20';render()};
const go=document.getElementById('go');if(go)go.onclick=()=>{cart={};save();promo=false;render(true)};
}
document.querySelectorAll('.add').forEach(b=>b.onclick=()=>{cart[b.dataset.id]=(cart[b.dataset.id]||0)+1;save();render();const c=document.getElementById('open');c.animate([{transform:'scale(1.15)'},{transform:'scale(1)'}],250)});
document.getElementById('open').onclick=()=>{render();toggle(true)};
ov.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const nav=document.getElementById('nav');
document.getElementById('bg').onclick=()=>nav.classList.toggle('on');
nav.querySelectorAll('a').forEach(a=>a.onclick=()=>nav.classList.remove('on'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const st=document.getElementById('stage');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)addEventListener('scroll',()=>{if(scrollY<900)st.style.transform=`translateY(${scrollY*.07}px)`},{passive:true});
render();
