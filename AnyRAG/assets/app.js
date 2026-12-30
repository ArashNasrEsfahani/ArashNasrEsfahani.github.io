(function(){
  var $=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))},tip=document.getElementById('tip');
  $('.m').forEach(function(c){var d=document.createElement('div');d.innerHTML='<i class="s1"></i><b></b>';c.appendChild(d)});
  $('[data-v]').forEach(function(e){var v=e.getAttribute('data-v');e.querySelector('i').style.width='calc((100% - 58px)*'+v/100+')';e.querySelector('div b').textContent=v});
  function show(e,x,y){tip.textContent=e.getAttribute('data-tip');tip.hidden=false;tip.style.left=Math.max(8,Math.min(x+12,innerWidth-tip.offsetWidth-8))+'px';tip.style.top=Math.max(8,y-tip.offsetHeight-12)+'px'}
  $('.bar').forEach(function(e){
    e.addEventListener('pointermove',function(ev){show(e,ev.clientX,ev.clientY)});
    e.addEventListener('focus',function(){var r=e.getBoundingClientRect();show(e,r.left,r.top)});
    ['pointerleave','blur'].forEach(function(n){e.addEventListener(n,function(){tip.hidden=true})});
  });
})();
