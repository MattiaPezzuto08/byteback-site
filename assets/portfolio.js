(async()=>{
 const grid=document.getElementById('portfolio-grid'),empty=document.getElementById('portfolio-empty'),filters=document.querySelector('.portfolio-filters');if(!grid)return;
 try{
  const response=await fetch('assets/projects.json');if(!response.ok)throw Error('Portfolio non disponibile');const data=await response.json();
  const projects=Array.isArray(data)?data.filter(p=>p.title&&p.description&&p.image&&p.url&&['client','demo'].includes(p.type)):[];
  if(!projects.length)return;
  const safeURL=(value)=>{try{const url=new URL(value,location.href);return ['http:','https:'].includes(url.protocol)?url.href:null}catch{return null}};
  function render(type='all'){
   grid.replaceChildren();for(const p of projects.filter(p=>type==='all'||p.type===type)){
    const url=safeURL(p.url),image=safeURL(p.image);if(!url||!image)continue;
    const a=document.createElement('a');a.className='project-card';a.href=url;if(new URL(url).origin!==location.origin){a.target='_blank';a.rel='noopener noreferrer'}
    const picture=document.createElement('div');picture.className='project-image';const img=document.createElement('img');img.src=image;img.alt=p.imageAlt||p.title;img.loading='lazy';img.width=800;img.height=552;picture.append(img);
    const copy=document.createElement('div');copy.className='project-copy';
    for(const [tag,cls,text] of [['span','project-type',p.type==='demo'?'Progetto dimostrativo · attività fittizia':'Lavoro per un cliente'],['h2','',p.title],['p','',p.description],['span','project-open','Visita il progetto']]){const el=document.createElement(tag);el.className=cls;el.textContent=text;copy.append(el)}
    a.append(picture,copy);grid.append(a);
   }
  }
  render();if(grid.childElementCount){empty.hidden=true;filters.hidden=false;filters.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));render(button.dataset.filter)}))}
 }catch{ /* The honest empty state remains available if the data cannot load. */ }
})();
