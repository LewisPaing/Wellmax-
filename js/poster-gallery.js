(()=>{
'use strict';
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

})();
