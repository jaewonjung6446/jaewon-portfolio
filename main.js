// v2: 그림 크게 보기, 지금 보는 절 표시, 읽은 만큼 막대, 한 번만 나타나기
(function(){
  var lb=document.getElementById('lb'), big=lb.querySelector('img');
  document.addEventListener('click',function(e){
    var t=e.target;
    if(t.tagName==='IMG' && t.closest('main') && !t.closest('.illu') && !t.closest('a')){
      big.src=t.currentSrc||t.src; big.alt=t.alt; lb.classList.add('on');
    }
  });
  lb.addEventListener('click',function(){lb.classList.remove('on'); big.removeAttribute('src');});
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') lb.click(); });

  var links=[].slice.call(document.querySelectorAll('.top nav a'));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'));});
  var bar=document.querySelector('.prog span');
  var ticking=false;
  function mark(){
    ticking=false;
    var y=window.scrollY+140, cur=0;
    secs.forEach(function(s,i){ if(s && s.getBoundingClientRect().top+window.scrollY<=y) cur=i; });
    links.forEach(function(a,i){ a.classList.toggle('on',i===cur); });
    var h=document.documentElement.scrollHeight-window.innerHeight;
    if(bar) bar.style.transform='scaleX('+(h>0?Math.min(1,window.scrollY/h):0)+')';
  }
  window.addEventListener('scroll',function(){ if(!ticking){ticking=true;requestAnimationFrame(mark);} },{passive:true});
  mark();

  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var els=document.querySelectorAll('.gcard,.factor,.mini,ul.tries li');
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target);} });
    },{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){
      var r=el.getBoundingClientRect();
      if(r.top<window.innerHeight) return; // 첫 화면에 보이는 것은 그대로
      el.classList.add('rv'); io.observe(el);
    });
    // 안전장치: 인쇄·전체 캡처 때는 모두 보이게
    window.addEventListener('beforeprint',function(){ els.forEach(function(el){el.classList.add('in');}); });
  }
})();

// 인쇄·PDF: 접힌 근거를 모두 펴서 찍고, 끝나면 되돌림
(function(){var opened=[];window.addEventListener('beforeprint',function(){opened=[].slice.call(document.querySelectorAll('details:not([open])'));opened.forEach(function(d){d.open=true;});});window.addEventListener('afterprint',function(){opened.forEach(function(d){d.open=false;});opened=[];});})();
