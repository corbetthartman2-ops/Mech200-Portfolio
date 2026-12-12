document.querySelectorAll('.carousel').forEach(function(c){
  var t=c.querySelector('.track'),n=t.children.length,d=c.querySelector('.dots'),dots=[];
  var DELAY=5000,timer=null,hover=false,visible=false,stopped=false;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(var i=0;i<n;i++){(function(i){var b=document.createElement('button');b.setAttribute('aria-label','Photo '+(i+1));b.onclick=function(){stop();go(i)};d.appendChild(b);dots.push(b)})(i)}
  function cur(){return Math.round(t.scrollLeft/t.clientWidth)}
  function go(i){i=(i+n)%n;t.scrollTo({left:i*t.clientWidth,behavior:'smooth'})}
  function upd(){var k=cur();dots.forEach(function(x,i){x.className=i===k?'on':''});t.querySelectorAll('video').forEach(function(v){if(v.parentNode!==t.children[k])v.pause()})}
  function busy(){var v=t.children[cur()].querySelector('video');return v&&(!v.paused||v.currentTime>0&&!v.ended)}
  function tick(){timer=null;if(stopped||hover||!visible||document.hidden)return;if(!busy())go(cur()+1);schedule()}
  function schedule(){if(timer||stopped||reduce||n<2)return;timer=setTimeout(tick,DELAY)}
  function pause(){if(timer){clearTimeout(timer);timer=null}}
  function stop(){stopped=true;pause()}
  t.addEventListener('scroll',upd);upd();
  c.querySelector('.prev').onclick=function(){stop();go(cur()-1)};
  c.querySelector('.next').onclick=function(){stop();go(cur()+1)};
  c.addEventListener('keydown',function(e){if(e.target.tagName==='VIDEO')return;if(e.key==='ArrowLeft'){stop();go(cur()-1);e.preventDefault()}if(e.key==='ArrowRight'){stop();go(cur()+1);e.preventDefault()}});
  ['pointerdown','touchstart','wheel'].forEach(function(ev){t.addEventListener(ev,stop,{passive:true})});
  c.addEventListener('mouseenter',function(){hover=true;pause()});
  c.addEventListener('mouseleave',function(){hover=false;schedule()});
  c.addEventListener('focusin',stop);
  document.addEventListener('visibilitychange',function(){document.hidden?pause():schedule()});
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){visible=es[0].isIntersecting;visible?schedule():pause()},{threshold:0.5}).observe(c)}
});
