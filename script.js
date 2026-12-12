document.querySelectorAll('.carousel').forEach(function(c){
  var t=c.querySelector('.track'),n=t.children.length,d=c.querySelector('.dots'),dots=[];
  for(var i=0;i<n;i++){(function(i){var b=document.createElement('button');b.setAttribute('aria-label','Photo '+(i+1));b.onclick=function(){go(i)};d.appendChild(b);dots.push(b)})(i)}
  function cur(){return Math.round(t.scrollLeft/t.clientWidth)}
  function go(i){i=Math.max(0,Math.min(n-1,i));t.scrollTo({left:i*t.clientWidth,behavior:'smooth'})}
  function upd(){var k=cur();dots.forEach(function(x,i){x.className=i===k?'on':''})}
  t.addEventListener('scroll',upd);upd();
  c.querySelector('.prev').onclick=function(){go(cur()-1)};
  c.querySelector('.next').onclick=function(){go(cur()+1)};
  c.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){go(cur()-1);e.preventDefault()}if(e.key==='ArrowRight'){go(cur()+1);e.preventDefault()}});
});
