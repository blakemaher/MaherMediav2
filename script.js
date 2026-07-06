const navToggle=document.getElementById('navToggle');const mainNav=document.getElementById('mainNav');navToggle?.addEventListener('click',()=>mainNav.classList.toggle('open'));
document.getElementById('year').textContent=new Date().getFullYear();
const glow=document.getElementById('cursorGlow');window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});
const reveals=document.querySelectorAll('.reveal');const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('visible')})},{threshold:.14});reveals.forEach(el=>observer.observe(el));
const floaters=document.querySelectorAll('[data-float]');window.addEventListener('pointermove',e=>{const x=(e.clientX/window.innerWidth-.5)*18;const y=(e.clientY/window.innerHeight-.5)*18;floaters.forEach((card,i)=>{const depth=(i+1)*.35;card.style.transform=`translate(${x*depth}px, ${y*depth}px) rotate(${x*.05}deg)`})});
