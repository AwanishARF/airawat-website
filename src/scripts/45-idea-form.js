(function(){
  var f=document.getElementById('ideaForm'); if(!f) return;
  f.querySelectorAll('.idea-tags button').forEach(function(b){b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');});});
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var t=document.getElementById('ideaTxt'), m=document.getElementById('ideaMsg'), v=t.value.trim();
    if(v.length<10){m.textContent='Add a line or two about your idea first.';t.focus();return;}
    var tags=[].map.call(f.querySelectorAll('.idea-tags button[aria-pressed="true"]'),function(b){return b.dataset.t;});
    var msg='Partner idea: '+v+(tags.length?'\nWhat I can bring: '+tags.join(', '):'');
    location.hash='join';
    setTimeout(function(){var j=document.getElementById('jmsg'); if(j){j.value=msg;j.dispatchEvent(new Event('input',{bubbles:true}));var n=document.querySelector('#jform input');if(n)n.focus();}},350);
  });
})();
