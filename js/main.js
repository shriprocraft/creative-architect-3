(function(){
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};

  /* mobile menu */
  var mb=$('.menu-btn'),dr=$('.drawer');
  if(mb&&dr){
    mb.addEventListener('click',function(){
      var o=dr.classList.toggle('open');mb.setAttribute('aria-expanded',o);
    });
    document.addEventListener('click',function(e){if(!dr.contains(e.target)&&!mb.contains(e.target)){dr.classList.remove('open');mb.setAttribute('aria-expanded',false)}});
  }

  /* toast */
  var t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t);
  var tt;window.toast=function(m){t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('show')},3200)};

  /* reveal */
  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12}):null;
  $$('.rv').forEach(function(el){io?io.observe(el):el.classList.add('in')});

  /* rails: drag, progress, arrows */
  var cur=$('.dragcur'),fine=window.matchMedia('(pointer:fine)').matches;
  $$('.rail-wrap').forEach(function(w){
    var r=$('.rail',w),bar=$('.progress i',w.parentNode)||$('.progress i',w);
    function prog(){if(!bar)return;var m=r.scrollWidth-r.clientWidth;var f=r.clientWidth/r.scrollWidth;bar.style.width=Math.max(f*100,12)+'%';bar.style.left=(m>0?(r.scrollLeft/m)*(100-parseFloat(bar.style.width)):0)+'%'}
    r.addEventListener('scroll',prog,{passive:true});window.addEventListener('resize',prog);prog();
    var down=false,sx=0,sl=0,moved=0;
    r.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;moved=0;sx=e.clientX;sl=r.scrollLeft;r.classList.add('drag')});
    window.addEventListener('pointermove',function(e){if(!down)return;var d=e.clientX-sx;moved=Math.max(moved,Math.abs(d));r.scrollLeft=sl-d});
    window.addEventListener('pointerup',function(){if(!down)return;down=false;r.classList.remove('drag')});
    r.addEventListener('click',function(e){if(moved>6){e.preventDefault();e.stopPropagation()}},true);
    r.addEventListener('dragstart',function(e){e.preventDefault()});
    if(cur&&fine&&w.hasAttribute('data-drag')){
      w.addEventListener('mouseenter',function(){cur.classList.add('show')});
      w.addEventListener('mouseleave',function(){cur.classList.remove('show')});
      w.addEventListener('mousemove',function(e){cur.style.transform='translate('+(e.clientX-39)+'px,'+(e.clientY-39)+'px) scale(1)'});
    }
    $$('[data-dir]',w.parentNode).forEach(function(b){b.addEventListener('click',function(){
      var c=$('.wcard,.pcard',r);var step=c?c.getBoundingClientRect().width+14:300;
      r.scrollBy({left:step*parseInt(b.getAttribute('data-dir'),10),behavior:'smooth'})})});
  });

  /* contact form -> WhatsApp */
  var f=$('#enq');
  if(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var n=f.name.value.trim(),p=f.phone.value.trim(),s=f.service.value,m=f.msg.value.trim();
      if(!n){toast('Please enter your name');f.name.focus();return}
      if(!/^[0-9+\-\s]{10,15}$/.test(p)){toast('Please enter a valid mobile number');f.phone.focus();return}
      if(!s){toast('Please select a service');f.service.focus();return}
      var text='Hello Creative Architect,%0AName: '+encodeURIComponent(n)+'%0APhone: '+encodeURIComponent(p)+'%0AService: '+encodeURIComponent(s)+(m?'%0A'+encodeURIComponent(m):'');
      toast('Opening WhatsApp…');
      window.open('https://wa.me/919894339206?text='+text,'_blank','noopener');
    });
  }
})();
