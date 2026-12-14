/* shared behaviour for services / about / contact pages (copied from index.html) */
const $=s=>document.querySelector(s),R=document.documentElement;
try{
const cl=['Studio One','Northwind','Lumen Co.','Kaya Foods','Orbit Labs','Arcade','Mosaic','Pivot'];
$('#chips').innerHTML=[...cl,...cl].map(t=>`<span>${t}</span>`).join('');
}catch(e){}
try{
(()=>{const e=$('#st');let a=0,h='';e.dataset.t.split(' ').forEach(w=>{if(w.startsWith('*'))a=1;const clean=w.replace(/\*/g,'');h+=`<span class="w${a?' a':''}">${clean}</span> `;if(w.endsWith('*')||/\*[,.]?$/.test(w))a=0});e.innerHTML=h})();
}catch(e){}
try{
const shut=()=>{$('#mm').classList.remove('o');$('#bg').textContent='☰';document.body.classList.remove('lock')};
$('#bg').onclick=()=>{const o=$('#mm').classList.toggle('o');$('#bg').textContent=o?'✕':'☰';document.body.classList.toggle('lock',o)};
document.querySelectorAll('#mm a').forEach(a=>a.addEventListener('click',shut));
addEventListener('resize',()=>{if(innerWidth>800)shut()});
}catch(e){}
try{
$('#tg').onclick=e=>{const b=e.currentTarget,next=R.dataset.theme==='light'?'dark':'light',r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
b.classList.remove('sp');void b.offsetWidth;b.classList.add('sp');
if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches){R.dataset.theme=next;return}
R.classList.add('vt');const vt=document.startViewTransition(()=>{R.dataset.theme=next});
vt.ready.then(()=>R.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${rad}px at ${x}px ${y}px)`]},{duration:1000,easing:'cubic-bezier(.65,0,.2,1)',pseudoElement:'::view-transition-new(root)'}));
vt.finished.finally(()=>R.classList.remove('vt'))};
}catch(e){}
try{
const cd=$('#cd'),cr=$('#cr');let mx=0,my=0,rx=0,ry=0;
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cd.style.transform=`translate(${mx}px,${my}px)`;$('#topo')&&($('#topo').style.transform=`translate(${(mx/innerWidth-.5)*-30}px,${(my/innerHeight-.5)*-30}px)`)});
(function l(){rx+=(mx-rx)*.15;ry+=(my-ry)*.15;cr.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(l)})();
document.addEventListener('mouseover',e=>cr.classList.toggle('h',!!e.target.closest('a,button,.pn,.ph,.chips span')));
document.querySelectorAll('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});
}catch(e){}
try{
const S=[['Brand identity & strategy',6,'Identities with a clear idea behind them: built to be recognised, and easy to use everywhere.','linear-gradient(160deg,#1F5FFF -10%,#0D1560 45%,#070B36)',['Brand strategy','Naming','Logo & visual identity','Brand guidelines','Rebranding','Packaging']],['Digital experiences',6,'Websites and products that are intuitive, accessible and a pleasure to use.','linear-gradient(160deg,#0D1560,#070B36 70%)',['Websites','UI / UX design','E-commerce','Landing pages','Digital products','Prototyping']],['Graphic & communication',6,'Complex ideas turned into clear, compelling visuals, on screen and in print.','linear-gradient(160deg,#2B4DB8 -10%,#0D1560 45%,#070B36)',['Campaigns','Editorial','Print','Illustration','Infographics','Presentations']],['Social media & marketing',4,'Content people stop for, and campaigns that turn attention into customers.','linear-gradient(160deg,#5CB8FF -40%,#0D1560 40%,#070B36)',['Social strategy','Content design','Creative campaigns','Digital ads']],['Film, photo & motion',6,'Stories in motion and still frames: directed, shot and edited with intent.','linear-gradient(160deg,#16226E,#070B36 70%)',['Art direction','Product photography','Films','Editing','Motion','Storyboards']]];
$('#sv').innerHTML=S.map((s,i)=>`<div class="pn${i?'':' o'}"><div class="bgp" style="background:${s[3]}"></div><div class="pt"><span>0${i+1} — ${s[1]} services</span><u>+</u></div><h3>${s[0]}</h3><p>${s[2]}</p><ul class="ls">${s[4].map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('');
document.querySelectorAll('.pn').forEach(p=>{const o=()=>{document.querySelectorAll('.pn').forEach(q=>q.classList.toggle('o',q===p))};p.onmouseenter=()=>matchMedia('(hover:hover)').matches&&o();p.onclick=o});
}catch(e){}
try{
const P=[['Discover','We understand the business, the audience, the objectives and the challenges.','Business · Audience · Objectives'],['Define','We establish the strategy, positioning and creative direction.','Strategy · Positioning · Direction'],['Design','We translate ideas into visual identities and experiences.','Identity · Interfaces · Content'],['Develop','We refine, test and improve the creative solution.','Refine · Test · Improve'],['Deliver','We present cohesive, functional and scalable outcomes.','Cohesive · Functional · Scalable']];
$('#steps').innerHTML=P.map((p,i)=>`<div class="st rv" style="transition-delay:${i*120}ms"><div class="n">0${i+1}</div><h3>${p[0]}</h3><p>${p[1]}</p><small>${p[2]}</small></div>`).join('');
$('#tl').insertAdjacentHTML('beforeend',P.map((_,i)=>`<b style="left:${i*100/(P.length-1)}%"></b>`).join(''));
}catch(e){}
try{
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(n=>{const T=+n.dataset.n,s=n.dataset.s||'',t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1600);n.textContent=Math.round(T*(1-Math.pow(1-k,3)))+s;if(k<1)requestAnimationFrame(f)})(t0)});io.unobserve(e.target)}),{threshold:.2});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
}catch(e){}
try{
/* stat counters: count up when the row is in view, reset when it leaves so it replays */
(()=>{const s=$('.stats'),bs=[...s.querySelectorAll('b[data-c]')];let raf;
const set=k=>bs.forEach(b=>b.textContent=Math.round(+b.dataset.c*k)+(b.dataset.s||''));
new IntersectionObserver(es=>es.forEach(e=>{cancelAnimationFrame(raf);if(!e.isIntersecting){set(0);return}
const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1800);set(1-Math.pow(1-k,4));if(k<1)raf=requestAnimationFrame(f)})(t0)}),{threshold:.6}).observe(s)})();
(()=>{const stt=$('.stats');stt.querySelectorAll('b[data-n]').forEach(b=>{const v=b.dataset.n+(b.dataset.s||'');b.removeAttribute('data-n');b.setAttribute('aria-label',v);b.innerHTML=[...v].map((ch,i)=>/\d/.test(ch)?`<span class="dg"><span class="rl" style="--d:${10+ +ch};transition-delay:${i*160}ms">${'0123456789'.repeat(2).replace(/\d/g,'<i>$&</i>')}</span></span>`:`<span class="pl" style="transition-delay:${v.length*160+600}ms">${ch}</span>`).join('')});
new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('go',e.isIntersecting)),{threshold:.5}).observe(stt)})();
}catch(e){}
function onS(){try{const y=scrollY,vh=innerHeight;$('#nav').classList.toggle('s',y>40);document.querySelectorAll('#st .w').forEach(w=>w.classList.toggle('on',w.getBoundingClientRect().top<vh*.8));const tl=$('#tl');if(tl){const t=tl.getBoundingClientRect(),p=Math.min(1,Math.max(0,(vh*.75-t.top)/(vh*.5)));$('#tf').style.width=p*100+'%';document.querySelectorAll('#tl b').forEach((b,i)=>b.classList.toggle('on',p>=i/(P.length-1)-.01&&p>0))}}catch(e){}}
addEventListener('scroll',onS,{passive:true});onS();
try{const f=$('#cf');if(f)f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f),b=`Name: ${d.get('n')}\nEmail: ${d.get('e')}\n\n${d.get('m')}`;location.href='mailto:hello@vimsdesign.com?subject='+encodeURIComponent('Project enquiry from '+d.get('n'))+'&body='+encodeURIComponent(b)})}catch(e){}
