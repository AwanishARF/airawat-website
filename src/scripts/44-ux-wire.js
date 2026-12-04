(function(){
  function wire(root){
    root.querySelectorAll('.ux:not([tabindex])').forEach(function(c){c.setAttribute('tabindex','0');});
    root.querySelectorAll('.io:not([data-wired])').forEach(function(io){
      io.setAttribute('data-wired','1');
      var ins=io.querySelectorAll('.io-chips:not(.g) i'), outs=io.querySelectorAll('.io-chips.g i');
      function on(list){io.classList.add('live');list.forEach(function(x){x.classList.add('on');});}
      function off(){io.classList.remove('live');io.querySelectorAll('.io-chips i.on').forEach(function(x){x.classList.remove('on');});}
      ins.forEach(function(c){c.addEventListener('mouseenter',function(){on([c].concat([].slice.call(outs)));});c.addEventListener('mouseleave',off);});
      outs.forEach(function(c){c.addEventListener('mouseenter',function(){on([c].concat([].slice.call(ins)));});c.addEventListener('mouseleave',off);});
    });
  }
  wire(document);
  window.addEventListener('routechange',function(){ var p=document.querySelector('.page.is-active'); if(p) wire(p); });
})();
