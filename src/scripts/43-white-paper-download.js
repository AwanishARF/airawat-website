(function(){
  var url=null;
  function blobUrl(){ return 'assets/docs/airawat-punjab-property-tax-white-paper.pdf'; }
  document.addEventListener('click',function(e){
    var d=e.target.closest('[data-wp-dl]'), o=e.target.closest('[data-wp-open]');
    if(d){ e.preventDefault(); var a=document.createElement('a'); a.href=blobUrl(); a.download='Airawat_Punjab_Property_Tax_White_Paper.pdf'; document.body.appendChild(a); a.click(); a.remove(); }
    if(o){ e.preventDefault(); window.open(blobUrl(),'_blank','noopener'); }
  });
})();
