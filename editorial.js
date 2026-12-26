
// A measured offset keeps every anchor clear of the fixed navigation.
const nav=document.querySelector('nav');
function navOffset(){document.documentElement.style.setProperty('--nav-offset',`${Math.ceil(nav.getBoundingClientRect().height)}px`)}
new ResizeObserver(navOffset).observe(nav);navOffset();

// Only one small, silent preview plays at a time; the original image remains underneath.
const clips={reel:'reel',chiangmai:'chiangmai',breaths:'breaths',tesla:'tesla'};
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const net=navigator.connection;
const viewer=document.querySelector('#viewer');
const visible=new Map();
let current=null;
function allowed(){return !reduce.matches && !document.hidden && !viewer.open && !(net && (net.saveData || /(^|-)2g/.test(net.effectiveType || '')))}
function choose(){
 for(const el of visible.keys())if(!el.isConnected)visible.delete(el);
 let next=null,best=0;
 if(allowed())for(const [el,ratio] of visible){if(ratio>best){best=ratio;next=el}}
 if(current && current!==next){current.pause();current.closest('.playarea')?.classList.remove('motion-ready')}
 current=next;
 if(!next)return;
 if(!next.src)next.src=next.dataset.src;
 next.play().then(()=>{if(current===next && allowed())next.closest('.playarea')?.classList.add('motion-ready');else next.pause()}).catch(()=>next.closest('.playarea')?.classList.remove('motion-ready'));
}
const observer=new IntersectionObserver(entries=>{for(const e of entries)visible.set(e.target,e.isIntersecting?e.intersectionRatio:0);choose()}, {threshold:[0,.15,.35,.55,.75,1]});
function attachMotion(){
 document.querySelectorAll('.playarea[data-movie]').forEach(button=>{
  const name=clips[button.dataset.movie];if(!name || button.querySelector('.motion-cover'))return;
  const v=document.createElement('video');v.className='motion-cover';v.dataset.src=`preview-media/${name}.mp4`;v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.preload='none';v.setAttribute('aria-hidden','true');v.tabIndex=-1;
  v.addEventListener('error',()=>button.classList.remove('motion-ready'));
  button.insertBefore(v,button.querySelector('.action'));observer.observe(v);
 });
}
attachMotion();new MutationObserver(attachMotion).observe(document.querySelector('#cases'),{childList:true});
document.addEventListener('visibilitychange',choose);reduce.addEventListener('change',choose);net?.addEventListener?.('change',choose);
new MutationObserver(choose).observe(viewer,{attributes:true,attributeFilter:['open']});
const designViewer=document.querySelector('#design-viewer'),designImg=designViewer.querySelector('img');
const designs=[{src:'media/shanghai-design.webp',zh:'上海',en:'Shanghai'},{src:'media/budapest-design.webp',zh:'布達佩斯',en:'Budapest'}];let designIndex=0;
function showDesign(i){designIndex=(i+designs.length)%designs.length;const d=designs[designIndex],english=document.documentElement.lang==='en';designImg.src=d.src;designImg.alt=english?`${d.en} graphic design`:`${d.zh}平面設計`;document.querySelector('#design-label').textContent=english?d.en:d.zh;document.querySelector('#design-count').textContent=`${designIndex+1} / ${designs.length}`}
document.querySelectorAll('[data-design]').forEach(button=>button.addEventListener('click',()=>{showDesign(Number(button.dataset.design));designViewer.showModal();document.body.style.overflow='hidden'}));
document.querySelector('#design-close').addEventListener('click',()=>designViewer.close());document.querySelector('#design-prev').addEventListener('click',()=>showDesign(designIndex-1));document.querySelector('#design-next').addEventListener('click',()=>showDesign(designIndex+1));
designViewer.addEventListener('close',()=>{document.body.style.overflow=''});designViewer.addEventListener('click',e=>{if(e.target===designViewer||e.target.classList.contains('design-stage'))designViewer.close()});designViewer.addEventListener('keydown',e=>{if(e.key==='ArrowRight')showDesign(designIndex+1);if(e.key==='ArrowLeft')showDesign(designIndex-1)});
