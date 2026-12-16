// BWise Overseas redesign — mobile menu, grouped-nav dropdowns, sticky header shadow.
(function(){
  var btn=document.querySelector('.nav-toggle');
  var links=document.querySelector('.nav-links');
  var header=document.querySelector('.site-header');
  /* Grouped nav: Explore / About dropdowns (click toggles; hover and
     focus-within open them on wide screens via CSS). */
  var groups=[].slice.call(document.querySelectorAll('.nav-group'));
  function closeGroups(except){
    groups.forEach(function(g){
      if(g!==except){g.classList.remove('open');var b=g.querySelector('.nav-group-btn');if(b)b.setAttribute('aria-expanded','false');}
    });
  }
  groups.forEach(function(g){
    var b=g.querySelector('.nav-group-btn');
    if(!b)return;
    b.addEventListener('click',function(){
      var open=g.classList.toggle('open');
      b.setAttribute('aria-expanded',open?'true':'false');
      if(open)closeGroups(g);
    });
  });
  document.addEventListener('click',function(e){
    if(!e.target.closest||!e.target.closest('.nav-group'))closeGroups(null);
  });
  if(btn&&links){
    btn.addEventListener('click',function(){
      var open=links.classList.toggle('open');
      btn.setAttribute('aria-expanded',open?'true':'false');
    });
    links.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){links.classList.remove('open');btn.setAttribute('aria-expanded','false');closeGroups(null);});
    });
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'){links.classList.remove('open');btn.setAttribute('aria-expanded','false');closeGroups(null);}
    });
  }
  var unit=document.querySelector('.header-unit');
  if(header||unit){
    var onScroll=function(){
      var scrolled=window.scrollY>8;
      if(header){header.classList.toggle('scrolled',scrolled);}
      if(unit){unit.classList.toggle('scrolled',scrolled);}
    };
    window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  }
})();

/* BWise first-party analytics beacon loader (cookieless — see
   assets/js/analytics.js). Derives the beacon URL from this file's
   own URL, so it resolves correctly at any folder depth. */
(function(){try{var s=document.currentScript;if(!s||!s.src)return;var u=s.src.replace(/main\.js(\?.*)?$/,"analytics.js");if(u===s.src)return;var t=document.createElement("script");t.async=true;t.src=u;document.head.appendChild(t);}catch(e){}})();
