// 그림 크게 보기 + 지금 보는 절을 위 막대에 표시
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
  function mark(){
    var y=window.scrollY+120, cur=0;
    secs.forEach(function(s,i){ if(s && s.offsetTop<=y) cur=i; });
    links.forEach(function(a,i){ a.classList.toggle('on',i===cur); });
  }
  window.addEventListener('scroll',mark,{passive:true}); mark();
})();
