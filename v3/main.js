// v3: 그림 크게 보기, 지금 보는 절 표시
(function(){
  var lb=document.getElementById('lb'), big=document.createElement('img'), last=null;
  lb.appendChild(big);
  var x=document.createElement('button'); x.type='button'; x.className='x'; x.textContent='닫기'; lb.appendChild(x);
  document.addEventListener('click',function(e){
    var t=e.target;
    if(t.tagName==='IMG' && t.closest('main') && !t.closest('.illu') && !t.closest('.reel') && !t.closest('a')){
      last=t; big.src=t.currentSrc||t.src; big.alt=t.alt; lb.classList.add('on'); lb.focus();
    }
  });
  function close(){ if(!lb.classList.contains('on')) return; lb.classList.remove('on'); big.removeAttribute('src'); if(last) last.focus&&last.focus(); }
  lb.addEventListener('click',close);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });

  // 폰에서 표를 줄마다 '머리: 값' 으로 다시 쌓도록 칸 이름을 붙임
  [].forEach.call(document.querySelectorAll('.tbl table'),function(tb){
    var head=tb.querySelector('tr'); if(!head||!head.querySelector('th')) return;
    var names=[].map.call(head.children,function(c){return c.textContent.trim();});
    head.classList.add('hrow'); tb.parentNode.classList.add('stack');
    [].forEach.call(tb.querySelectorAll('tr'),function(tr){ if(tr===head) return;
      [].forEach.call(tr.children,function(td,i){
        if(!names[i] || !td.childNodes.length) return;
        var v=document.createElement('span'); v.className='dv';
        while(td.firstChild) v.appendChild(td.firstChild);
        var l=document.createElement('span'); l.className='dl'; l.setAttribute('aria-hidden','true'); l.textContent=names[i];
        td.appendChild(l); td.appendChild(v);
      });
    });
  });

  var links=[].slice.call(document.querySelectorAll('.top nav a'));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'));});
  var ticking=false;
  function mark(){
    ticking=false;
    var y=window.scrollY+140, cur=0;
    secs.forEach(function(s,i){ if(s && s.getBoundingClientRect().top+window.scrollY<=y) cur=i; });
    links.forEach(function(a,i){ var on=i===cur; a.classList.toggle('on',on); if(on) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current'); });
  }
  window.addEventListener('scroll',function(){ if(!ticking){ticking=true;requestAnimationFrame(mark);} },{passive:true});
  mark();
})();

// 인쇄·PDF: 접힌 근거를 모두 펴서 찍고, 끝나면 되돌림
(function(){var opened=[];window.addEventListener('beforeprint',function(){opened=[].slice.call(document.querySelectorAll('details:not([open])'));opened.forEach(function(d){d.open=true;});});window.addEventListener('afterprint',function(){opened.forEach(function(d){d.open=false;});opened=[];});})();
