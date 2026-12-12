/* VIMS glass layer: haptics, cursor-follow light, tilt, page fades. */
(()=>{const fine=matchMedia('(hover:hover) and (pointer:fine)').matches,coarse=matchMedia('(pointer:coarse)').matches,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* haptics: Android via vibrate(); iPhone (iOS 17.4+) via a hidden switch input */
let sw;function haptic(ms){try{if(navigator.vibrate){navigator.vibrate(ms||10);return}
if(!sw){sw=document.createElement('label');sw.setAttribute('aria-hidden','true');sw.style.cssText='position:fixed;left:-99px;top:0;width:1px;height:1px;opacity:0;pointer-events:none;overflow:hidden';const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');i.tabIndex=-1;sw.appendChild(i);document.body.appendChild(sw)}
sw.click()}catch(e){}}
if(coarse&&!reduce){const T='.btn,.tg,.ar button,.filters button,.card,.st,.pn,#cx,.lbn,.wa,.links a,#mm a,.fbk,.ul,.chips span';
document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.target.closest&&e.target.closest(T))haptic(8)},{passive:true});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.tg,#cx');if(b)haptic(14)})}
/* cursor-follow light + tilt */
if(fine&&!reduce){const SEL='.card,.st,.pn,.fc figure,.chips span',TILT='.card,.st,.fc figure';let cur=null;
const rst=el=>{el.style.removeProperty('--rx');el.style.removeProperty('--ry')};
document.addEventListener('pointermove',e=>{const el=e.target.closest&&e.target.closest(SEL);if(cur&&cur!==el)rst(cur);cur=el;if(!el)return;
const r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;el.style.setProperty('--mx',x+'px');el.style.setProperty('--my',y+'px');
if(el.matches(TILT)){el.style.setProperty('--ry',((x/r.width-.5)*7).toFixed(2)+'deg');el.style.setProperty('--rx',((.5-y/r.height)*5).toFixed(2)+'deg')}},{passive:true});
document.addEventListener('mouseleave',()=>{if(cur){rst(cur);cur=null}})}
/* soft fade between index and work */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.target||a.hasAttribute('download'))return;
let u;try{u=new URL(a.href,location.href)}catch(_){return}if(u.origin!==location.origin||u.pathname===location.pathname||reduce)return;
e.preventDefault();document.documentElement.classList.add('leaving');setTimeout(()=>{location.href=a.href},260)});
addEventListener('pageshow',()=>document.documentElement.classList.remove('leaving'))})();
/* remember light/dark choice across pages */
(()=>{const R=document.documentElement;try{const t=localStorage.getItem('vims-theme');if(t&&R.dataset.theme!==t)R.dataset.theme=t;
new MutationObserver(()=>{try{localStorage.setItem('vims-theme',R.dataset.theme||'dark')}catch(e){}}).observe(R,{attributes:true,attributeFilter:['data-theme']})}catch(e){}})();
