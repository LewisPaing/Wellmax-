const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#site-nav');
if(toggle&&nav&&!toggle.dataset.navBound){
  toggle.dataset.navBound='true';
  const setOpen=open=>{
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
    nav.classList.toggle('open',open);
    document.body.classList.toggle('menu-open',open);
    document.querySelectorAll('main,footer,body.legacy-article-page>section').forEach(el=>{el.inert=open;});
  };
  toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
  nav.addEventListener('click',event=>{if(event.target.closest('a'))setOpen(false);});
  document.addEventListener('click',event=>{if(toggle.getAttribute('aria-expanded')==='true'&&!nav.contains(event.target)&&!toggle.contains(event.target))setOpen(false);});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){setOpen(false);toggle.focus();}});
  const desktop=window.matchMedia('(min-width:901px)');
  desktop.addEventListener?.('change',event=>{if(event.matches)setOpen(false);});
}
if(nav&&!nav.querySelector('[data-home-link]')){
  const home=document.createElement('a');
  home.href='index.html';
  home.textContent='Home';
  home.dataset.homeLink='';
  const path=location.pathname.replace(/\/+$/,'');
  if(!path||path.endsWith('/index.html'))home.classList.add('active');
  nav.prepend(home);
}
document.querySelectorAll('.social-track').forEach(track=>{const sets=track.querySelectorAll('.social-set');if(sets.length>1&&!sets[1].children.length)sets[1].innerHTML=sets[0].innerHTML;});
const posterWall=document.querySelector('.compact-poster-gallery');
if(posterWall){
  const slides=[...posterWall.querySelectorAll('.poster-mockup')];
  const prev=document.querySelector('.poster-gallery-prev'),next=document.querySelector('.poster-gallery-next'),progress=document.querySelector('.poster-gallery-progress strong');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const fmt=n=>String(n).padStart(2,'0');
  function updatePosterGallery(){
    const wall=posterWall.getBoundingClientRect();
    const visible=slides.map((slide,i)=>({i,r:slide.getBoundingClientRect()})).filter(({r})=>r.left>=wall.left-2&&r.right<=wall.right+2);
    if(progress&&visible.length){const label=fmt(visible[0].i+1)+(visible.length>1?'–'+fmt(visible[visible.length-1].i+1):'');if(progress.textContent!==label)progress.textContent=label;}
    if(prev)prev.disabled=posterWall.scrollLeft<=2;
    if(next)next.disabled=posterWall.scrollLeft+posterWall.clientWidth>=posterWall.scrollWidth-2;
  }
  function advance(direction){
    if(!slides.length)return;
    const step=slides.length>1?slides[1].offsetLeft-slides[0].offsetLeft:slides[0].offsetWidth;
    posterWall.scrollBy({left:direction*step,behavior:reduced.matches?'instant':'smooth'});
  }
  slides.forEach(slide=>slide.setAttribute('aria-label','View '+slide.querySelector('img').alt));
  prev?.addEventListener('click',()=>advance(-1));
  next?.addEventListener('click',()=>advance(1));
  posterWall.addEventListener('scroll',updatePosterGallery,{passive:true});
  posterWall.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();advance(event.key==='ArrowLeft'?-1:1);}});
  if('ResizeObserver' in window)new ResizeObserver(updatePosterGallery).observe(posterWall);
  else window.addEventListener('resize',updatePosterGallery);
  updatePosterGallery();
}
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}else{document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));}
const year=document.querySelector('#year');
if(year) year.textContent=new Date().getFullYear();

const filterButtons=document.querySelectorAll('[data-filter]');
const portfolioItems=document.querySelectorAll('[data-category]');
filterButtons.forEach(button=>button.addEventListener('click',()=>{
  filterButtons.forEach(item=>item.classList.remove('active'));button.classList.add('active');
  const filter=button.dataset.filter;
  portfolioItems.forEach(item=>{item.hidden=filter!=='all'&&item.dataset.category!==filter;});
}));

const counters=document.querySelectorAll('[data-count]');
if(counters.length){
  const countObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    const el=entry.target,target=Number(el.dataset.count),suffix=el.dataset.suffix||'',start=performance.now(),duration=1400;
    const tick=now=>{const progress=Math.min((now-start)/duration,1),eased=1-Math.pow(1-progress,3);el.textContent=Math.round(target*eased)+suffix;if(progress<1)requestAnimationFrame(tick);};
    requestAnimationFrame(tick);countObserver.unobserve(el);
  }),{threshold:.65});
  counters.forEach(counter=>countObserver.observe(counter));
}

const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion){
  const parallax=[...document.querySelectorAll('[data-parallax]')];
  const smokeScene=document.querySelector('[data-smoke-parallax]');
  let ticking=false;
  const renderParallax=()=>{
    const y=window.scrollY;
    parallax.forEach(el=>{const speed=Number(el.dataset.parallax)||0;el.style.translate=`0 ${y*speed}px`;});
    if(smokeScene){
      const hero=smokeScene.closest('.hero'),rect=hero.getBoundingClientRect();
      const progress=Math.max(-.2,Math.min(1.15,-rect.top/Math.max(innerHeight,1)));
      smokeScene.style.setProperty('--smoke-y',`${progress*105}px`);
      smokeScene.style.setProperty('--smoke-shift',`${progress*-72}px`);
      smokeScene.style.setProperty('--smoke-rotate',`${progress*2.2}deg`);
      smokeScene.style.setProperty('--smoke-y-reverse',`${progress*-47}px`);
      smokeScene.style.setProperty('--smoke-shift-reverse',`${progress*97}px`);
      smokeScene.style.setProperty('--ring-one-x',`${progress*-40}px`);
      smokeScene.style.setProperty('--ring-one-y',`${progress*-37}px`);
      smokeScene.style.setProperty('--ring-two-x',`${progress*25}px`);
      smokeScene.style.setProperty('--ring-two-y',`${progress*25}px`);
      smokeScene.style.setProperty('--spark-one-x',`${progress*36}px`);
      smokeScene.style.setProperty('--spark-one-y',`${progress*-68}px`);
      smokeScene.style.setProperty('--spark-two-x',`${progress*-54}px`);
      smokeScene.style.setProperty('--spark-two-y',`${progress*58}px`);
    }
    document.querySelector('.site-header')?.classList.toggle('scrolled',y>80);
    ticking=false;
  };
  addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(renderParallax);ticking=true;}},{passive:true});
  renderParallax();

  if(matchMedia('(pointer:fine)').matches){
    document.querySelectorAll('[data-parallax-img]').forEach(img=>{const frame=img.parentElement;frame.addEventListener('pointermove',e=>{const r=frame.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;img.style.transform=`scale(1.1) translate3d(${x*-14}px,${y*-14}px,0)`;});frame.addEventListener('pointerleave',()=>img.style.transform='scale(1.04)');});
    document.querySelectorAll('[data-cursor-depth]').forEach(el=>{
      el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,d=Number(el.dataset.cursorDepth);el.style.transform=`rotate(2deg) translate3d(${x*d}px,${y*d}px,0) scale(1.015)`;});
      el.addEventListener('pointerleave',()=>el.style.transform='rotate(2deg) translate3d(0,0,0) scale(1)');
    });
    document.querySelectorAll('.tilt').forEach(card=>{
      card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateX(${-y*3}deg) rotateY(${x*3}deg) translateY(-3px)`;});
      card.addEventListener('pointerleave',()=>card.style.transform='');
    });
    document.querySelectorAll('[data-icon-depth],.value-icon').forEach(icon=>{
      const card=icon.closest('article');
      card?.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;icon.style.transform=`perspective(400px) rotateX(${-y*18}deg) rotateY(${x*18}deg) translate3d(${x*10}px,${y*10}px,18px)`;});
      card?.addEventListener('pointerleave',()=>icon.style.transform='');
    });
    document.querySelectorAll('.contact-inner').forEach(section=>{const title=section.querySelector('h2');if(!title)return;section.addEventListener('pointermove',e=>{const r=section.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;title.style.transform=`perspective(1000px) rotateX(${-y*5}deg) rotateY(${x*7}deg) translate3d(${x*12}px,${y*8}px,24px)`;});section.addEventListener('pointerleave',()=>title.style.transform='');});
    document.querySelectorAll('.story-dimensional').forEach(section=>{const shapes=section.querySelectorAll('[data-story-depth]');section.addEventListener('pointermove',e=>{const r=section.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;shapes.forEach(shape=>{const depth=Number(shape.dataset.storyDepth);shape.style.translate=`${x*depth}px ${y*depth}px`;});});section.addEventListener('pointerleave',()=>shapes.forEach(shape=>shape.style.translate=''));});
    document.querySelectorAll('[data-poster-scene]').forEach(scene=>{const posters=[...scene.querySelectorAll('.poster-mockup')];scene.addEventListener('pointermove',e=>{const r=scene.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;posters.forEach((poster,i)=>{const depth=10+(i%4)*7;poster.style.translate=`${x*depth}px ${y*depth}px`;});});scene.addEventListener('pointerleave',()=>posters.forEach(poster=>poster.style.translate=''));});
  }
}

if(document.body.querySelector('.service-page')){
  document.querySelectorAll('.service-page .service-list article').forEach(item=>{
    const link=item.querySelector('.service-detail-link');
    if(!link)return;
    item.addEventListener('click',event=>{if(!event.target.closest('a'))location.assign(link.href);});
  });
}

const posterLightbox=document.querySelector('#poster-lightbox');
if(posterLightbox){
  const preview=posterLightbox.querySelector('img');
  const close=posterLightbox.querySelector('button');
  let previewTrigger=null;
  document.querySelectorAll('.poster-mockup,.social-card').forEach(poster=>{
    const open=()=>{const image=poster.querySelector('img');previewTrigger=poster;preview.src=image.currentSrc||image.src;preview.alt=image.alt;if(!posterLightbox.open)posterLightbox.showModal();};
    poster.addEventListener('click',open);
    poster.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open();}});
  });
  close.addEventListener('click',()=>posterLightbox.close());
  posterLightbox.addEventListener('close',()=>previewTrigger?.focus({preventScroll:true}));
  posterLightbox.addEventListener('click',event=>{if(event.target===posterLightbox)posterLightbox.close();});
}
