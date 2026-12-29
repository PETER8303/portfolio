const projects = {
 nova:{title:"NOVA — A smarter financial identity",category:"01 / BRAND IDENTITY",image:"assets/nova.svg",description:"A self-initiated fintech identity exploration built around clarity, confidence and forward momentum. The visual direction pairs a restrained dark palette with warm metallic accents and a geometric monogram to suggest trust and progress.",deliverables:"Logo concept · Typography · Colour palette · Stationery direction · Brand applications"},
 nexus:{title:"NEXUS — Beyond tomorrow",category:"02 / CAMPAIGN ART DIRECTION",image:"assets/nexus.svg",description:"A technology campaign concept exploring the relationship between people and emerging digital experiences. The art direction uses electric blue light, high-contrast typography and a future-facing visual language.",deliverables:"Campaign key visual · Poster direction · Digital campaign layout · Typography system"},
 culture:{title:"CULTURE — Identity, art and ideas",category:"03 / EDITORIAL DESIGN",image:"assets/culture.svg",description:"An editorial identity concept for a contemporary culture publication. The design explores a confident masthead, expressive serif typography, a warm paper palette and a clear editorial hierarchy.",deliverables:"Publication masthead · Cover concept · Editorial grid · Typography direction"},
 aurel:{title:"AUREL — Botanical skincare",category:"04 / PACKAGING DESIGN",image:"assets/aurel.svg",description:"A premium skincare packaging concept built around restraint, tactile contrast and understated elegance. Dark packaging and muted gold details create a consistent visual language for a botanical product range.",deliverables:"Packaging concept · Label design · Product identity · Mockup direction"},
 pulse:{title:"PULSE — Money, made clearer",category:"05 / DIGITAL PRODUCT DESIGN",image:"assets/pulse.svg",description:"A personal finance app interface concept focused on legibility and a calm, approachable dashboard. The screens explore hierarchy, balance visibility, transaction summaries and a simple data visualisation.",deliverables:"Mobile dashboard concept · UI styling · Data visualisation · Interface components"},
 africa:{title:"AFRICA RISING — A story of possibility",category:"06 / CAMPAIGN ART DIRECTION",image:"assets/africa-rising.svg",description:"A visual storytelling campaign concept celebrating ambition, culture and possibility. The art direction combines a warm sunset palette, expressive editorial typography and a bold central silhouette.",deliverables:"Campaign key visual · Poster concept · Social campaign direction · Typography"}
};
const modal=document.getElementById('project-modal');
document.querySelectorAll('.project-card').forEach(card=>card.addEventListener('click',()=>{
 const p=projects[card.dataset.project]; if(!p)return;
 document.getElementById('modal-image').src=p.image;
 document.getElementById('modal-title').textContent=p.title;
 document.getElementById('modal-category').textContent=p.category;
 document.getElementById('modal-description').textContent=p.description;
 document.getElementById('modal-deliverables').textContent=p.deliverables;
 modal.classList.add('open');modal.setAttribute('aria-hidden','false');
}));
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}
document.querySelector('.modal-close').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
const toggle=document.querySelector('.menu-toggle'),nav=document.getElementById('nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
const sections=[...document.querySelectorAll('main section[id]')];
const links=[...nav.querySelectorAll('a')];
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id))}}),{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(section=>observer.observe(section));
