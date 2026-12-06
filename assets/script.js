(function(){
  const body=document.body;
  const header=document.getElementById('header');
  const pages=document.querySelectorAll('.page');
  const navLinks=document.querySelectorAll('.nav-link');
  const allPageLinks=document.querySelectorAll('[data-page]');
  const drawer=document.getElementById('drawer');
  const menuBtn=document.getElementById('menuBtn');

  /* ---- Lenis smooth scroll (graceful fallback to native) ---- */
  let lenis=null;
  if(window.Lenis){
    lenis=new Lenis({duration:1.15,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:true,wheelMultiplier:1,touchMultiplier:1.6});
    const raf=t=>{lenis.raf(t);requestAnimationFrame(raf);};
    requestAnimationFrame(raf);
  }
  function scrollTop(){ if(lenis) lenis.scrollTo(0,{immediate:true}); else window.scrollTo(0,0); }

  /* ---- header scroll state ---- */
  function onScroll(){ if(window.scrollY>30) header.classList.add('scrolled'); else header.classList.remove('scrolled'); }
  window.addEventListener('scroll',onScroll,{passive:true});

  /* ---- page switching ---- */
  function goTo(page){
    pages.forEach(p=>p.classList.remove('active'));
    const target=document.getElementById(page);
    if(target) target.classList.add('active');
    navLinks.forEach(l=>l.classList.toggle('is-active',l.dataset.page===page));
    scrollTop();
    closeDrawer();
    setTimeout(initReveal,60);
  }
  allPageLinks.forEach(l=>l.addEventListener('click',e=>{e.preventDefault();goTo(l.dataset.page);}));

  /* ---- language ---- */
  const langBtns=document.querySelectorAll('.lang-toggle button');
  function syncSelect(){
    const sel=document.getElementById('taskSelect');
    if(!sel) return;
    const lang=body.classList.contains('lang-en')?'en':'ru';
    const idx=sel.selectedIndex;
    Array.from(sel.options).forEach(o=>{o.textContent=o.dataset[lang]||o.textContent;});
    sel.selectedIndex=idx<0?0:idx;
  }
  function setLang(lang){
    body.classList.remove('lang-ru','lang-en');
    body.classList.add('lang-'+lang);
    langBtns.forEach(b=>b.classList.toggle('is-active',b.dataset.lang===lang));
    document.documentElement.lang=lang;
    syncSelect();
    try{localStorage.setItem('mh_lang',lang);}catch(e){}
  }
  langBtns.forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));

  try{const saved=localStorage.getItem('mh_lang'); if(saved) setLang(saved); else syncSelect();}catch(e){syncSelect();}

  /* ---- mobile drawer ---- */
  function openDrawer(){drawer.classList.add('open');menuBtn.classList.add('open');if(lenis)lenis.stop();}
  function closeDrawer(){drawer.classList.remove('open');menuBtn.classList.remove('open');if(lenis)lenis.start();}
  menuBtn.addEventListener('click',()=>drawer.classList.contains('open')?closeDrawer():openDrawer());
  document.querySelectorAll('.drawer a').forEach(l=>l.addEventListener('click',closeDrawer));

  /* ---- reveal ---- */
  let io;
  function initReveal(){
    if(io) io.disconnect();
    io=new IntersectionObserver((entries)=>{entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:0.12,rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.reveal:not(.in)').forEach(el=>io.observe(el));
  }
  initReveal();
})();
