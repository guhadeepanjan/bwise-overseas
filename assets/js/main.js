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

/* ============================================================
   BWISE_CONFIG — central site configuration (item 24, 17 Dec 2026)
   ------------------------------------------------------------
   whatsappNumber: BWise WhatsApp Business number, international
   format, digits only (e.g. "6591234567"). It is EMPTY on purpose:
   no number has been issued yet, and a number must never be
   invented. When Deepanjan supplies the real business number, set
   it here and every [data-whatsapp-cta] element on the site
   activates automatically — no other edit is needed.
   newsletterEndpoint: the bwise-newsletter Worker subscribe URL.
   ============================================================ */
var BWISE_CONFIG = {
  whatsappNumber: "",
  newsletterEndpoint: "https://bwise-newsletter.guhadeepanjan.workers.dev/subscribe"
};

/* WhatsApp CTAs: unhidden and given a wa.me href ONLY when a real
   number is configured above. With an empty number they stay hidden
   and inert — the site never links to a guessed number. */
(function(){
  var num=(window.BWISE_CONFIG&&BWISE_CONFIG.whatsappNumber||"").replace(/\D/g,"");
  if(!num)return;
  document.querySelectorAll("[data-whatsapp-cta]").forEach(function(a){
    var text=a.getAttribute("data-whatsapp-text")||"Hello BWise Overseas, I have a question.";
    a.setAttribute("href","https://wa.me/"+num+"?text="+encodeURIComponent(text));
    a.setAttribute("target","_blank");a.setAttribute("rel","noopener");
    a.hidden=false;a.removeAttribute("hidden");
  });
})();

/* Monthly newsletter opt-in (item 23): posts to the bwise-newsletter
   Worker, which stores the address in D1 and sends a double opt-in
   confirmation email. Failure is reported honestly on the form —
   success is never simulated. */
(function(){
  document.querySelectorAll("[data-newsletter-form]").forEach(function(form){
    form.addEventListener("submit",function(ev){
      ev.preventDefault();
      var box=form.closest("[data-newsletter]");
      var msg=box?box.querySelector("[data-newsletter-msg]"):null;
      var input=form.querySelector('input[type="email"]');
      var email=input?input.value.trim():"";
      if(!email){if(msg)msg.textContent="Please enter your email address.";return;}
      if(msg)msg.textContent="Sending…";
      fetch(BWISE_CONFIG.newsletterEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:email,source:form.getAttribute("data-source")||location.pathname})})
        .then(function(r){return r.json().catch(function(){return{};}).then(function(d){return{ok:r.ok,d:d};});})
        .then(function(out){
          if(out.ok&&out.d&&out.d.ok){if(msg)msg.textContent="Thank you — please check your inbox and click the confirmation link to finish subscribing.";form.reset();}
          else if(msg)msg.textContent="We could not take your subscription just now. Please try again later, or write to inquiry@bwiseoverseas.com.";
        })
        .catch(function(){if(msg)msg.textContent="We could not take your subscription just now. Please try again later, or write to inquiry@bwiseoverseas.com.";});
    });
  });
})();

/* BWise first-party analytics beacon loader (cookieless — see
   assets/js/analytics.js). Derives the beacon URL from this file's
   own URL, so it resolves correctly at any folder depth. */
(function(){try{var s=document.currentScript;if(!s||!s.src)return;var u=s.src.replace(/main\.js(\?.*)?$/,"analytics.js");if(u===s.src)return;var t=document.createElement("script");t.async=true;t.src=u;document.head.appendChild(t);}catch(e){}})();
