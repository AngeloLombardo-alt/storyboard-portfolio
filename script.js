const overlay=document.getElementById('lightbox'), preview=document.getElementById('lightbox-image');document.querySelectorAll('[data-lightbox]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();preview.src=a.href;preview.alt=a.querySelector('img')?.alt||'Artwork';overlay.classList.add('open');document.body.style.overflow='hidden'}));function closePreview(){overlay.classList.remove('open');preview.removeAttribute('src');document.body.style.overflow=''}document.getElementById('close-lightbox').addEventListener('click',closePreview);overlay.addEventListener('click',e=>{if(e.target===overlay)closePreview()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closePreview()});

// Independent, accessible slideshow for each storyboard project.
document.querySelectorAll('[data-slideshow]').forEach(viewer=>{
 const slides=[...viewer.querySelectorAll('.slide')];let current=0;
 const counter=viewer.querySelector('[data-count]');
 const update=()=>{slides.forEach((slide,i)=>{slide.classList.toggle('active',i===current);slide.setAttribute('aria-hidden',String(i!==current));});counter.textContent=String(current+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');};
 viewer.querySelector('[data-prev]').addEventListener('click',()=>{current=(current-1+slides.length)%slides.length;update();});
 viewer.querySelector('[data-next]').addEventListener('click',()=>{current=(current+1)%slides.length;update();});
 viewer.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();current=(current+(e.key==='ArrowRight'?1:-1)+slides.length)%slides.length;update();}});
 update();
});
