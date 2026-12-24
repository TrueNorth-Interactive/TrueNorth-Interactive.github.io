
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.14});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(rm)return;e.isIntersecting?v.play().catch(()=>{}):v.pause()}),{rootMargin:'240px'});
document.querySelectorAll('video').forEach(v=>vio.observe(v));
if(!rm&&matchMedia('(pointer:fine)').matches){
 addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  document.querySelectorAll('[data-par]').forEach(el=>{const d=+el.dataset.par;el.style.translate=`${x*d}px ${y*d}px`})},{passive:true});
 document.querySelectorAll('.card').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();
  c.style.transform=`perspective(700px) rotateX(${-(e.clientY-r.top)/r.height*7+3.5}deg) rotateY(${(e.clientX-r.left)/r.width*7-3.5}deg) translateY(-4px)`});
  c.addEventListener('pointerleave',()=>c.style.transform='')});
}
