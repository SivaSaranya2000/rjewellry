const WA='918807589669';
const ICON={
 ring:'<circle cx="50" cy="62" r="22"/><path d="M38 34l7-9h10l7 9-12 12z"/>',
 bangle:'<ellipse cx="50" cy="50" rx="34" ry="26"/><ellipse cx="50" cy="50" rx="26" ry="18"/>',
 haram:'<path d="M18 15C20 70 38 82 50 82s30-12 32-67"/><circle cx="50" cy="68" r="9"/>',
 bracelet:'<ellipse cx="50" cy="50" rx="34" ry="20" stroke-dasharray="2 8" stroke-linecap="round" stroke-width="7"/>',
 jhumka:'<path d="M50 12v14"/><path d="M32 54a18 18 0 0136 0z"/><path d="M36 54l-4 8M50 54v10M64 54l4 8"/><circle cx="50" cy="74" r="5"/>',
 anklet:'<ellipse cx="50" cy="50" rx="34" ry="20" stroke-dasharray="1 9" stroke-linecap="round" stroke-width="8"/>',
 pooja:'<path d="M25 62h50l-8 16H33z"/><path d="M50 26c9 9 9 18 0 24-9-6-9-15 0-24z"/>',
 chain:'<circle cx="28" cy="50" r="13"/><circle cx="50" cy="50" r="13"/><circle cx="72" cy="50" r="13"/>',
 gift:'<rect x="22" y="42" width="56" height="38"/><path d="M50 42v38M22 56h56M50 42c-10-16-22-4-10 0M50 42c10-16 22-4 10 0"/>'
};
const svg=k=>`<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${ICON[k]}</svg>`;
const vis=(k,img,cls='',chip='')=>`<div class="vis ${cls}">${svg(k)}<img src="images/${img}.jpg" alt="" loading="lazy" onerror="this.remove()">${chip?`<span class="chip">${chip}</span>`:''}</div>`;
const COLL=[
 {k:'haram',t:'Haram',h:'A statement that stays with you.',d:'Long temple harams in antique and polished gold, with layered links falling to a graceful pendant, made for weddings and festivals.'},
 {k:'bangle',t:'Bangle',h:'Circles of everyday grace.',d:'Plain, carved and stone-set bangles in gold, light enough for daily wear and rich enough for the big occasion.'},
 {k:'ring',t:'Ring',h:'Small piece, big moment.',d:'Engagement, couple and daily-wear rings, from simple bands to sparkling stone designs.'},
 {k:'bracelet',t:'Bracelet',h:'A touch of shine on the wrist.',d:'Delicate chain and beaded bracelets in gold, for gifting or for yourself.'},
 {k:'jhumka',t:'Earring (Jhumka)',h:'Swing into every celebration.',d:'Classic bell-shaped jhumkas and drops with fine detailing, from light daily pairs to grand bridal ones.'}
];
document.getElementById('collList').innerHTML=COLL.map((c,i)=>`
<div class="coll-row reveal"><div class="row align-items-center g-4 ${i%2?'flex-lg-row-reverse':''}">
 <div class="col-6 col-lg-4 order-1">${vis(c.k,c.k+'-product','prod')}</div>
 <div class="col-12 col-lg-4 order-3 order-lg-2"><div class="num">0${i+1}</div><div class="tag">${c.t}</div><h3 class="mt-2">${c.h}</h3><p>${c.d}</p>
  <a class="btn btn-brown" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent('Hi, I want to see your '+c.t+' collection')}">View ${c.t} Collection &rarr;</a></div>
 <div class="col-6 col-lg-4 order-2 order-lg-3">${vis(c.k,c.k+'-model','',i%2?'Worn by our model':'On our model')}</div>
</div></div>`).join('');
const SIL=[
 {k:'anklet',t:'Anklets',d:'Kolusu and payal in classic and modern styles.'},
 {k:'pooja',t:'Pooja Items',d:'Lamps, plates and articles for home worship.'},
 {k:'chain',t:'Chains & Bracelets',d:'Light everyday silver for men and women.'},
 {k:'gift',t:'Gift Articles',d:'Silver gifts for weddings, birthdays and festivals.'}
];
document.getElementById('silverList').innerHTML=SIL.map(s=>`<div class="col-sm-6 col-lg-3 reveal"><div class="s-card">${svg(s.k)}<h4>${s.t}</h4><p>${s.d}</p></div></div>`).join('');
// sparkles
document.getElementById('sparks').innerHTML=Array.from({length:28},()=>`<span class="spark" style="left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*4}s"></span>`).join('');
// active nav link on scroll (custom scrollspy)
const navLinks=[...document.querySelectorAll('.navbar-nav .nav-link')],
 spySecs=navLinks.map(a=>document.querySelector(a.getAttribute('href')));
const setActive=()=>{
 const y=scrollY+120;let cur=0;
 spySecs.forEach((s,i)=>{if(s&&s.offsetTop<=y)cur=i});
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur=spySecs.length-1;
 navLinks.forEach((a,i)=>a.classList.toggle('active',i===cur));
};
setActive();addEventListener('scroll',setActive,{passive:true});addEventListener('resize',setActive);
// navbar solid on scroll
const nb=document.querySelector('.navbar'),onS=()=>nb.classList.toggle('solid',scrollY>40);onS();addEventListener('scroll',onS);
// close mobile menu on click
document.querySelectorAll('.nav-link').forEach(a=>a.addEventListener('click',()=>{const m=document.getElementById('nav');m.classList.contains('show')&&bootstrap.Collapse.getOrCreateInstance(m).hide()}));
// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// enquiry via WhatsApp
document.getElementById('enq').addEventListener('submit',e=>{e.preventDefault();
 const m=`Hi RJ Jewellery, I am ${en.value} (${ep.value}). ${em.value}`;open(`https://wa.me/${WA}?text=${encodeURIComponent(m)}`,'_blank')});
// newsletter (static demo: connect to your mail service)
document.getElementById('sub').addEventListener('submit',e=>{e.preventDefault();subMsg.textContent='Thank you for subscribing!';e.target.reset()});
document.getElementById('yr').textContent=new Date().getFullYear();

// ===== Daily gold & silver rates in the navigation (auto-update) =====
// Free keyless sources: gold-api.com (XAU/XAG in USD per ounce) + frankfurter.app (USD to INR).
// Spot price differs from the local jeweller rate (duty, GST, margin). Adjust the two numbers below
// until the menu rate matches the shop's own board rate (example: 1.05 = add 5%).
const RATE={goldAdj:1,silverAdj:1,refreshMs:10*60*1000};
const inr=(n,d=0)=>'\u20B9'+n.toLocaleString('en-IN',{minimumFractionDigits:d,maximumFractionDigits:d});
function showRates(d,stale){
 const day=new Date().toDateString();let o=JSON.parse(localStorage.getItem('rj_open')||'null');
 if(!o||o.day!==day){o={day,g22:d.g22,s:d.s};localStorage.setItem('rj_open',JSON.stringify(o))}
 const ar=(a,b)=>{const p=(a-b)/b*100;return Math.abs(p)<0.005?'':`<span class="${p>0?'up':'dn'}">${p>0?'\u25B2':'\u25BC'}</span>`};
 const row=(l,v,d,a,b)=>`<div><span class="lb">${l}</span><span class="vl">${inr(v,d)}<small>/g</small>${ar(a,b)}</span></div>`;
 const el=document.getElementById('navRate');
 el.innerHTML=row('22K GOLD',d.g22,0,d.g22,o.g22)+row('SILVER',d.s,d.s<1000?2:0,d.s,o.s);
 el.title=`24K Gold ${inr(d.g24)}/g | ${stale?'Last updated ':'Updated '}${new Date(d.t).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})} | Indicative rate, final price at the showroom`;
}
async function fromManual(){ // optional: shop edits rates.json each morning (set today's date) to show the exact board rate
 const r=await fetch('rates.json?'+Date.now(),{cache:'no-store'});
 if(!r.ok)throw 0;const x=await r.json();
 const t=new Date(),today=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
 if(x.date!==today||!x.g22||!x.silver)throw 0;
 return {g22:+x.g22,g24:x.g22*24/22,s:+x.silver,t:Date.now()};
}
async function fromPublic(){ // automatic live rate: plain JavaScript calls the free APIs directly (no PHP, no jQuery needed)
 const [g,s,fx]=await Promise.all([
  fetch('https://api.gold-api.com/price/XAU').then(r=>r.json()),
  fetch('https://api.gold-api.com/price/XAG').then(r=>r.json()),
  fetch('https://api.frankfurter.app/latest?from=USD&to=INR').then(r=>r.json())]);
 const oz=31.1034768,x=fx.rates.INR,g24=g.price/oz*x*RATE.goldAdj;
 return {g24,g22:g24*22/24,s:s.price/oz*x*RATE.silverAdj,t:Date.now()};
}
async function loadRates(){
 try{
  let d;try{d=await fromManual()}catch(e){d=await fromPublic()}
  if(!isFinite(d.g22)||!isFinite(d.s))throw 0;
  localStorage.setItem('rj_rates',JSON.stringify(d));showRates(d,false);
 }catch(e){

  const c=JSON.parse(localStorage.getItem('rj_rates')||'null');
  if(c)showRates(c,true);else document.getElementById('navRate').innerHTML='<div><span class="lb">RATES</span><span class="vl"><a href="tel:+918807589669" class="text-reset text-decoration-none">Call us</a></span></div>';
 }
}
loadRates();setInterval(loadRates,RATE.refreshMs);

// ===== Shop-by scroller (reusable): shopSection(elementId, title, items) =====
function shopSection(id,title,items,icon){
 const root=document.getElementById(id);if(!root)return;
 root.innerHTML=`<div class="shopby"><div class="hd"><h3>${title}</h3><a class="all" href="#contact">View All &rarr;</a></div>
 <button class="s-arrow l" aria-label="Previous">&#10094;</button><button class="s-arrow r" aria-label="Next">&#10095;</button>
 <div class="scroller">${items.map(i=>`<a class="s-item" target="_blank" rel="noopener" draggable="false" href="https://wa.me/${WA}?text=${encodeURIComponent('Hi, I want to see '+i.t+' '+i.cat)}"><div class="im">${svg(icon)}<img src="images/${i.img}.jpg" alt="${i.t}" loading="lazy" draggable="false" onerror="this.remove()"></div><p>${i.t}</p></a>`).join('')}</div></div>`;
 const sc=root.querySelector('.scroller'),L=root.querySelector('.l'),R=root.querySelector('.r');
 const step=()=>(sc.querySelector('.s-item').offsetWidth+24)*(innerWidth>992?2:1);
 const upd=()=>{L.disabled=sc.scrollLeft<4;R.disabled=sc.scrollLeft+sc.clientWidth>=sc.scrollWidth-4};
 L.onclick=()=>sc.scrollBy({left:-step()});R.onclick=()=>sc.scrollBy({left:step()});
 sc.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
 // mouse drag to scroll
 let down=false,sx=0,sl=0,moved=false;
 sc.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=false;sx=e.clientX;sl=sc.scrollLeft});
 addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>5){moved=true;sc.classList.add('drag')}sc.scrollLeft=sl-dx});
 addEventListener('pointerup',()=>{if(!down)return;down=false;sc.classList.remove('drag');setTimeout(upd,60)});
 sc.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false}},true);
}
shopSection('shopEarring','Shop By Earring Type',[
 {t:'Elegant Drops',img:'earring-drops'},{t:'Classic Bali',img:'earring-bali'},{t:'Dangler',img:'earring-dangler'},
 {t:'Jhumka',img:'earring-jhumka'},{t:'Studs',img:'earring-studs'},{t:'Chandbali',img:'earring-chandbali'}
].map(x=>({...x,cat:'earrings'})),'jhumka');
