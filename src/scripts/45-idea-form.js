(function(){
  var f=document.getElementById('ideaForm'); if(!f) return;
  f.querySelectorAll('.idea-tags button').forEach(function(b){b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');});});
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var t=document.getElementById('ideaTxt'), m=document.getElementById('ideaMsg'), v=t.value.trim();
    if(v.length<10){m.textContent='Add a line or two about your idea first.';t.focus();return;}
    m.textContent='';
    var tags=[].map.call(f.querySelectorAll('.idea-tags button[aria-pressed="true"]'),function(b){return b.dataset.t;});
    var msg='Partner idea: '+v+(tags.length?' (Can bring: '+tags.join(', ')+')':'');
    if(typeof state !== 'undefined'){ state.idea = msg; state.interest = 'partner'; }
    if(typeof go === 'function') go('join'); else location.hash='join';
    var n=document.getElementById('jname'); if(n) n.focus();
  });
})();
