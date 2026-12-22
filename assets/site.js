(function(){
  var d=document.documentElement,b=document.querySelectorAll('.langsw button');
  function set(l){d.lang=l;b.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.l===l?'true':'false')});try{localStorage.setItem('grow-lang',l)}catch(e){}}
  set(d.lang==='ko'?'ko':'en');
  b.forEach(function(x){x.addEventListener('click',function(){set(x.dataset.l)})});
})();
(function(){
  var vids=document.querySelectorAll('.demo video, .pub .thumb video');
  vids.forEach(function(v){var r=parseFloat(v.dataset.rate);if(!r)return;function set(){v.defaultPlaybackRate=r;v.playbackRate=r}set();v.addEventListener('loadedmetadata',set);v.addEventListener('play',set)});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){v.play().catch(function(){})}else{v.pause()}})},{threshold:.25});
    vids.forEach(function(v){io.observe(v)});
  }
})();
(function(){
  var b=document.getElementById('copybtn'),m=document.getElementById('mail');
  if(!b)return;
  b.addEventListener('click',function(){
    var t=m.textContent;
    function done(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1500)}
    function fallback(){try{var r=document.createRange();r.selectNodeContents(m);var s=getSelection();s.removeAllRanges();s.addRange(r)}catch(e){}done()}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,fallback)}else{fallback()}
  });
})();
