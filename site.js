// v4: 엔티티 카드 설명 창, 그림 크게 보기, 지금 보는 절 표시, 인쇄 때 접힌 것 펴기
(function(){
  var dlg=document.getElementById('gdlg');
  var dgif=dlg.querySelector('.dl-gif'), dtx=dlg.querySelector('.dl-tx');
  document.querySelectorAll('.gcard').forEach(function(c){
    c.addEventListener('click',function(){
      var img=c.querySelector('.gif img'), tpl=c.querySelector('template');
      dgif.innerHTML=''; var g=img.cloneNode(); g.removeAttribute('loading'); dgif.appendChild(g);
      dtx.innerHTML='<h4></h4>'; dtx.querySelector('h4').textContent=c.querySelector('.gm b').textContent;
      dtx.appendChild(c.querySelector('.tags').cloneNode(true));
      dtx.appendChild(tpl.content.cloneNode(true));
      if(dlg.showModal) dlg.showModal(); else dlg.setAttribute('open','');
    });
  });
  dlg.querySelector('.x').addEventListener('click',function(){dlg.close();});
  dlg.addEventListener('click',function(e){ if(e.target===dlg) dlg.close(); });

  var lb=document.getElementById('lb'), big=lb.querySelector('img');
  document.addEventListener('click',function(e){
    var t=e.target;
    if(t.tagName==='IMG' && t.closest('main') && !t.closest('.gcard') && !t.closest('a')){
      big.src=t.currentSrc||t.src; big.alt=t.alt; lb.classList.add('on');
    }
  });
  lb.addEventListener('click',function(){lb.classList.remove('on'); big.removeAttribute('src');});
  document.addEventListener('keydown',function(e){ if(e.key==='Escape' && lb.classList.contains('on')) lb.click(); });

  var links=[].slice.call(document.querySelectorAll('.top nav a'));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'));});
  var ticking=false;
  function mark(){
    ticking=false;
    var y=window.scrollY+120, cur=-1;
    secs.forEach(function(s,i){ if(s && s.getBoundingClientRect().top+window.scrollY<=y) cur=i; });
    links.forEach(function(a,i){ a.classList.toggle('on',i===cur); });
  }
  window.addEventListener('scroll',function(){ if(!ticking){ticking=true;requestAnimationFrame(mark);} },{passive:true});
  mark();

  var opened=[];
  window.addEventListener('beforeprint',function(){opened=[].slice.call(document.querySelectorAll('details:not([open])'));opened.forEach(function(d){d.open=true;});});
  window.addEventListener('afterprint',function(){opened.forEach(function(d){d.open=false;});opened=[];});
})();
