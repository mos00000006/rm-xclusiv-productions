/* Independent enhancement; never changes the quote form or its WhatsApp destination. */
(()=>{
  'use strict';
  const hero=document.querySelector('.hero');
  if(!hero || hero.classList.contains('rm-slides')) return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const entries=typeof photos==='object' ? ['quantum-reference','toyota-hilux','golf-5'].map(key=>photos[key]).filter(p=>p?.src) : [];
  if(entries.length<2)return;
  const root=document.createElement('div');root.className='rm-hero-slides';root.setAttribute('aria-hidden','true');
  const slides=entries.map((p)=>{const el=document.createElement('div');el.className='rm-hero-slide';el.style.backgroundImage=`url("${p.src}")`;el.style.backgroundPosition=p.pos||'center';root.append(el);return el;});
  const controls=document.createElement('div');controls.className='rm-slide-controls';controls.setAttribute('role','group');controls.setAttribute('aria-label','Hero image controls');
  let active=0, timer=null, paused=false, hovered=false, focused=false;
  const dots=entries.map((p,i)=>{const button=document.createElement('button');button.type='button';button.className='rm-slide-dot';button.setAttribute('aria-label',`Show image ${i+1}: ${p.caption}`);button.addEventListener('click',()=>{show(i);schedule();});controls.append(button);return button;});
  const toggle=document.createElement('button');toggle.type='button';toggle.className='rm-slide-toggle';controls.append(toggle);
  const svg=(playing)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${playing?'<path d="M9 5v14M15 5v14"/>':'<path d="m8 5 12 7-12 7z"/>'}</svg>`;
  function show(i){active=i;slides.forEach((s,j)=>s.classList.toggle('is-active',j===i));dots.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));}
  function schedule(){clearTimeout(timer);if(!paused&&!hovered&&!focused&&!motion.matches&&!document.hidden&&hero.closest('.page')?.classList.contains('active'))timer=setTimeout(()=>{show((active+1)%slides.length);schedule();},5600);}
  function renderToggle(){toggle.innerHTML=svg(!paused);toggle.setAttribute('aria-label',paused?'Play image slideshow':'Pause image slideshow');}
  toggle.addEventListener('click',()=>{paused=!paused;renderToggle();schedule();});
  controls.addEventListener('focusin',()=>{focused=true;schedule();});controls.addEventListener('focusout',e=>{if(!controls.contains(e.relatedTarget)){focused=false;schedule();}});
  hero.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;schedule();}});hero.addEventListener('pointerleave',()=>{hovered=false;schedule();});
  window.addEventListener('hashchange',schedule);document.addEventListener('visibilitychange',schedule);if(motion.addEventListener)motion.addEventListener('change',schedule);else if(motion.addListener)motion.addListener(schedule);
  hero.prepend(root);hero.append(controls);hero.classList.add('rm-slides');show(0);renderToggle();schedule();
})();
