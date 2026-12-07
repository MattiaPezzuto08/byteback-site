(()=>{
 const btn=document.querySelector('.burger'),menu=document.getElementById('menu');
 if(btn&&menu){
  const bg=[...document.querySelectorAll('body>header,main,footer,.skip')];
  const close=(restore)=>{menu.hidden=true;btn.setAttribute('aria-expanded','false');bg.forEach(e=>e.inert=false);document.documentElement.style.overflow='';if(restore)btn.focus()};
  const open=(animate)=>{menu.hidden=false;btn.setAttribute('aria-expanded','true');bg.forEach(e=>e.inert=true);document.documentElement.style.overflow='hidden';menu.querySelector('.menu-close').focus();
   if(animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches){menu.animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:240,easing:'cubic-bezier(.23,1,.32,1)'});
    menu.querySelectorAll('li').forEach((li,i)=>li.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:280,delay:30+[0,40,70,95,115][Math.min(i,4)],easing:'cubic-bezier(.23,1,.32,1)',fill:'backwards'}))}};
  btn.addEventListener('click',e=>open(e.detail>0));
  menu.querySelector('.menu-close').addEventListener('click',()=>close(true));
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>close(false)));
  addEventListener('keydown',e=>{if(menu.hidden)return;if(e.key==='Escape'){e.preventDefault();close(true)}
   if(e.key==='Tab'){const n=[...menu.querySelectorAll('a[href],button')],f=n[0],l=n[n.length-1];if(e.shiftKey&&document.activeElement===f){e.preventDefault();l.focus()}else if(!e.shiftKey&&document.activeElement===l){e.preventDefault();f.focus()}}});
  matchMedia('(min-width:861px)').addEventListener('change',e=>{if(e.matches&&!menu.hidden)close(false)});
 }
 const sel=document.getElementById('service'),form=document.getElementById('quote');
 if(sel){const r=new URLSearchParams(location.search).get('servizio');if(r&&[...sel.options].some(o=>o.value===r))sel.value=r}
 if(form){const next=form.querySelector('[name=_next]');if(next)next.value=new URL('grazie.html',location.href).href;
  const b=form.querySelector('button[type=submit]'),label=b.textContent;
  form.addEventListener('submit',()=>{b.disabled=true;b.textContent='Invio in corso…'});
  addEventListener('pageshow',()=>{b.disabled=false;b.textContent=label})}
})();
