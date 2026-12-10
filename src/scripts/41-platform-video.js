/* ============ PAGE VIDEOS: pause off-screen videos & preload active page metadata ============ */
window.addEventListener('routechange',()=>{
  $$('video').forEach(v=>{ if(!v.paused && !v.closest('.page.is-active')) v.pause(); });
  const activePage = $('.page.is-active');
  if(activePage) $$('video', activePage).forEach(v=>{ if(v.preload === 'none') v.preload = 'metadata'; });
  if(state.cur==='platform'){ setTimeout(drawPf,40); }
});
