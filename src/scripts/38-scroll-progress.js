/* ================================ SCROLL PROGRESS ================================ */
let spTick=false;addEventListener('scroll',()=>{if(spTick)return;spTick=true;requestAnimationFrame(()=>{spTick=false;const m=document.documentElement.scrollHeight-innerHeight;$('#sp').style.transform=`scaleX(${m>0?scrollY/m:0})`;});},{passive:true});
