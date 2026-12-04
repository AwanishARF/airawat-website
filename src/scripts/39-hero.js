/* ============ HERO: six city layers dissolving under a smoke veil that parts at the cursor ============ */
const HERO_LAYERS = [
  {name:'Satellite', src:"assets/images/hero/satellite.jpg"},
  {name:'Green cover', src:"assets/images/hero/green-cover.jpg"},
  {name:'Built form', src:"assets/images/hero/built-form.jpg"},
  {name:'Water and drainage', src:"assets/images/hero/water-and-drainage.jpg"},
  {name:'Terrain', src:"assets/images/hero/terrain.jpg"},
  {name:'Urban heat', src:"assets/images/hero/urban-heat.jpg"},
];
(function(){
  /* Three passes so motion stays fluid and the imagery stays sharp:
     1. MASK  (tiny, ~256px): a soft opening that follows an eased cursor, grows in gently,
              diffuses outward and fades back slowly. Persistent between frames.
     2. SMOKE (half-res): white smoke, gently pushed aside by the opening. Alpha = how much city shows.
     3. COMPOSITE (full-res): the two current city layers, noise-dissolved, under the smoke. No warping of the images. */
  const c=$('#heroShader'), hero=c.closest('.hero');
  const hlDots=$('#hlDots'); if(hlDots) hlDots.innerHTML=HERO_LAYERS.map((l,i)=>`<i class="${i?'':'on'}"></i>`).join('');
  const ink=document.createElement('div'); ink.className='hero-ink'; ink.setAttribute('aria-hidden','true'); ink.setAttribute('inert','');
  const inkClone=hero.querySelector(':scope>.wrap').cloneNode(true);
  inkClone.querySelectorAll('a,button,input,select,textarea,[tabindex]').forEach(el=>{ el.setAttribute('tabindex','-1'); el.setAttribute('aria-hidden','true'); });
  ink.appendChild(inkClone); hero.appendChild(ink);
  const gl=c.getContext('webgl',{antialias:false,alpha:false});
  if(!gl){ hero.style.background=`#F5F3EC url(${HERO_LAYERS[0].src}) center/cover`; return; }

  const NOISE=`
  float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
  float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
  float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){v+=a*noise(p);p=m*p;a*=.5;}return v;}`;
  const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';

  const FS_MASK=`precision highp float;varying vec2 v;
  uniform sampler2D u_prev;uniform vec2 u_px;uniform vec2 u_a;uniform vec2 u_b;uniform float u_s;uniform float u_r;uniform float u_asp;
  uniform float u_keep;uniform float u_sub;uniform float u_rate;
  float M(vec2 o){return texture2D(u_prev,v+o).r;}
  void main(){
    vec2 o=u_px*1.5;
    float m=M(vec2(0.))*.6+(M(vec2(o.x,0.))+M(vec2(-o.x,0.))+M(vec2(0.,o.y))+M(vec2(0.,-o.y)))*.1;   // slow diffusion
    m=max(0.,m*u_keep-u_sub);                                                                        // slow fade
    vec2 P=vec2(v.x*u_asp,v.y),A=vec2(u_a.x*u_asp,u_a.y),B=vec2(u_b.x*u_asp,u_b.y);
    vec2 pa=P-A,ba=B-A;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-6),0.,1.);float d=length(pa-ba*h);   // brush along the eased path
    float br=u_s*(1.-smoothstep(u_r*.15,u_r,d));
    m=mix(m,max(m,br),u_rate);                                                                        // grow in, never pop
    gl_FragColor=vec4(m,m,m,1.);
  }`;

  const FS_SMOKE=`precision highp float;varying vec2 v;
  uniform sampler2D u_mask;uniform vec2 u_px;uniform float u_time;uniform float u_asp;${NOISE}
  void main(){
    float m=texture2D(u_mask,v).r;
    vec2 g=vec2(texture2D(u_mask,v+vec2(u_px.x,0.)).r-texture2D(u_mask,v-vec2(u_px.x,0.)).r,
                texture2D(u_mask,v+vec2(0.,u_px.y)).r-texture2D(u_mask,v-vec2(0.,u_px.y)).r);
    vec2 p=vec2(v.x*u_asp,v.y);
    float t=u_time*.05;
    vec2 st=p*1.5+g*.9;                                         // smoke drifts aside from the opening
    vec2 q=vec2(fbm(st+t),fbm(st+vec2(5.2,1.3)-t));
    vec2 r=vec2(fbm(st+2.2*q+vec2(1.7,9.2)+t*.9),fbm(st+2.2*q+vec2(8.3,2.8)-t*.8));
    float f=fbm(st*1.2+2.6*r);
    // brand cloud: paper highlights, folds tinted slate -> oxide rose across the screen (layered gradient), sage in the thin wisps
    vec3 white=vec3(.961,.953,.925);                                    // paper #F5F3EC
    float dg=clamp(v.x*.85+(1.-v.y)*.35-.1,0.,1.);                       // diagonal, like the 115-125deg layered gradients
    vec3 slateT=vec3(.745,.800,.862),roseT=vec3(.858,.760,.780);         // light slate #BECCDC, light rose #DBC2C7
    vec3 shade=mix(slateT,roseT,smoothstep(.2,.95,dg));
    vec3 sageT=vec3(.800,.835,.795),deep=vec3(.600,.680,.765);           // light sage #CCD5CB, slate mid #99ADC3
    vec3 smoke=mix(shade,white,smoothstep(.25,.85,f));
    smoke=mix(smoke,sageT,smoothstep(.55,1.,f+.15*length(r))*.22);smoke=mix(smoke,deep,smoothstep(.1,.45,f)*.16);
    float thin=1.-smoothstep(.18,.62,f);
    float a=clamp(m*1.35-(f-.5)*.5*smoothstep(0.,.35,m),0.,1.);  // wispy edge, only where it is opening
    a=smoothstep(0.,1.,a);
    a=max(a,thin*.16);
    gl_FragColor=vec4(smoke,a);
  }`;

  const FS_COMP=`precision highp float;varying vec2 v;
  uniform sampler2D u_smoke;uniform sampler2D u_a;uniform sampler2D u_b;uniform sampler2D u_noise;uniform float u_mix;uniform float u_ar;uniform vec2 u_res;uniform float u_time;uniform float u_ready;${NOISE}
  vec2 cover(vec2 uv){float car=u_res.x/u_res.y;vec2 s=car>u_ar?vec2(1.,u_ar/car):vec2(car/u_ar,1.);uv=(uv-.5)*s+.5;uv.y=1.-uv.y;return uv;}
  void main(){
    vec2 uv=cover(v);
    vec3 A=texture2D(u_a,uv).rgb,B=texture2D(u_b,uv).rgb;
    float n=texture2D(u_noise,v).r*.76+.12;
    float w=smoothstep(n-.09,n+.09,u_mix*1.2-.1);
    vec3 img=mix(A,B,w);
    vec4 S=texture2D(u_smoke,v);
    vec3 col=mix(S.rgb,img,S.a*u_ready);
    col+=(hash(gl_FragCoord.xy+u_time)-.5)*.008;
    gl_FragColor=vec4(col,1.);
  }`;

  function prog(fs){const sh=(ty,s)=>{const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(o));return o};
    const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);
    const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name);}return {p,u};}
  const PM=prog(FS_MASK), PS=prog(FS_SMOKE), PC=prog(FS_COMP);
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);

  function mkTex(w,h,data){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,data||null);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return t;}
  function mkTarget(w,h){const tex=mkTex(w,h);const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return {tex,fb,w,h};}

  // city layers
  const tex=HERO_LAYERS.map(()=>mkTex(1,1,new Uint8Array([246,247,249,255])));
  // dissolve noise, computed once (was an fbm per screen pixel per frame)
  const noiseTex=(()=>{const W=320,H=180,d=new Uint8Array(W*H*4);
    const hsh=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);};
    const vn=(x,y)=>{const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy);
      const a=hsh(ix,iy),b=hsh(ix+1,iy),c=hsh(ix,iy+1),e=hsh(ix+1,iy+1);return a+(b-a)*ux+(c-a)*uy+(a-b-c+e)*ux*uy;};
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){let px=x/H*2.6+7,py=y/H*2.6+3,v=0,a=.5;for(let o=0;o<5;o++){v+=a*vn(px,py);const nx=1.6*px-1.2*py,ny=1.2*px+1.6*py;px=nx;py=ny;a*=.5;}
      const i=(y*W+x)*4,q=Math.max(0,Math.min(255,v*255));d[i]=d[i+1]=d[i+2]=q;d[i+3]=255;}
    return mkTex(W,H,d);})();
  let loaded=0,ready=0,imgAR=16/9;
  const layerReady=HERO_LAYERS.map(()=>false);
  function loadLayer(i){
    if(i>=HERO_LAYERS.length||layerReady[i]) return;
    const im=new Image(); im.decoding='async';
    im.onload=()=>{
      gl.bindTexture(gl.TEXTURE_2D,tex[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
      if(i===0) imgAR=im.naturalWidth/im.naturalHeight;
      layerReady[i]=true; loaded++; kick();
      if(i===0){ setTimeout(()=>loadLayer(1), 600); }
      else if(i+1<HERO_LAYERS.length){ setTimeout(()=>loadLayer(i+1), 1200); }
    };
    im.src=HERO_LAYERS[i].src;
  }
  loadLayer(0);

  // targets (rebuilt on resize)
  let W=2,H=2,mA,mB,smk;
  function size(){
    const d=Math.min(devicePixelRatio||1,1.25), cw=c.clientWidth, ch=c.clientHeight; if(!cw||!ch) return false;
    const w=Math.round(cw*d), h=Math.round(ch*d); if(w===W&&h===H&&smk) return true;
    W=c.width=w;H=c.height=h;
    const mw=192, mh=Math.max(48,Math.round(192*ch/cw));
    [mA,mB,smk].forEach(t=>{if(t){gl.deleteTexture(t.tex);gl.deleteFramebuffer(t.fb);}});
    mA=mkTarget(mw,mh);mB=mkTarget(mw,mh);
    const sw=Math.min(480,Math.round(cw*.35)); smk=mkTarget(sw,Math.round(sw*ch/cw));
    return true;
  }

  // eased cursor (graceful for small moves, still keeps up with big ones)
  const cur={x:.62,y:.52,px:.62,py:.52,tx:.62,ty:.52,s:0,ts:0};
  let inside=false,lastMove=-1e9;
  hero.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();cur.tx=(e.clientX-r.left)/r.width;cur.ty=1-(e.clientY-r.top)/r.height;inside=true;lastMove=performance.now();kick();});
  hero.addEventListener('pointerleave',()=>{inside=false;});

  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOLD=4200,FADE=2400;let layer=0,phaseStart=performance.now(),shown=0;
  function caption(i){if(i===shown)return;shown=i;const n=$('#hlName');if(n)n.textContent=HERO_LAYERS[i].name;$$('#hlDots i').forEach((d,k)=>d.classList.toggle('on',k===i));}

  let visible=true;new IntersectionObserver(es=>{visible=es[0].isIntersecting;kick();}).observe(hero);
  const t0=performance.now();let prev=t0,running=false;
  function kick(){if(!running){running=true;requestAnimationFrame(frame);}}
  addEventListener('resize',kick);window.addEventListener('routechange',kick);

  let scrolling=false, scrollTimer=null;
  addEventListener('scroll',()=>{ scrolling=true; clearTimeout(scrollTimer); scrollTimer=setTimeout(()=>{ scrolling=false; prev=performance.now(); kick(); },150); },{passive:true});
  function frame(now){
    running=false;
    if(!visible||scrolling||hero.offsetParent===null) return;
    if(!size()) return;
    const dt=Math.min(50,now-prev);prev=now;
    if(layerReady[0]) ready=Math.min(1,ready+dt/900);

    // cursor target: the pointer, or a slow wander when idle / on touch screens
    const idle=!inside||now-lastMove>3000;
    if(idle){const k=now/1000;cur.tx=.6+.24*Math.sin(k*.16)+.07*Math.sin(k*.41);cur.ty=.5+.24*Math.sin(k*.13+1.3);cur.ts=.65;} else cur.ts=1;
    const hl=idle?900:170;                                   // half-life in ms: soft follow
    const k=1-Math.pow(.5,dt/hl);
    cur.px=cur.x;cur.py=cur.y;cur.x+=(cur.tx-cur.x)*k;cur.y+=(cur.ty-cur.y)*k;
    cur.s+=(cur.ts-cur.s)*(1-Math.pow(.5,dt/600));
    { const ch=c.clientHeight, cw=c.clientWidth, sr=Math.max(0,(cur.s-.15)/.85);
      ink.style.setProperty('--mx',(cur.x*cw).toFixed(1)+'px'); ink.style.setProperty('--my',((1-cur.y)*ch).toFixed(1)+'px');
      ink.style.setProperty('--mr',(ready*sr*.24*ch).toFixed(1)+'px'); }

    const asp=c.clientWidth/c.clientHeight;
    // 1. mask
    gl.useProgram(PM.p);gl.bindFramebuffer(gl.FRAMEBUFFER,mB.fb);gl.viewport(0,0,mB.w,mB.h);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,mA.tex);gl.uniform1i(PM.u.u_prev,0);
    gl.uniform2f(PM.u.u_px,1/mA.w,1/mA.h);gl.uniform2f(PM.u.u_a,cur.px,cur.py);gl.uniform2f(PM.u.u_b,cur.x,cur.y);
    gl.uniform1f(PM.u.u_s,cur.s);gl.uniform1f(PM.u.u_r,.2);gl.uniform1f(PM.u.u_asp,asp);
    gl.uniform1f(PM.u.u_keep,Math.pow(.5,dt/1400));gl.uniform1f(PM.u.u_sub,.0015*dt/16.7);gl.uniform1f(PM.u.u_rate,1-Math.pow(.5,dt/140));
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);[mA,mB]=[mB,mA];

    // 2. smoke
    gl.useProgram(PS.p);gl.bindFramebuffer(gl.FRAMEBUFFER,smk.fb);gl.viewport(0,0,smk.w,smk.h);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,mA.tex);gl.uniform1i(PS.u.u_mask,0);
    gl.uniform2f(PS.u.u_px,1/mA.w,1/mA.h);gl.uniform1f(PS.u.u_time,still?20:(now-t0)/1000);gl.uniform1f(PS.u.u_asp,asp);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);

    // 3. composite
    let el=now-phaseStart,mixv=0;
    const nextIdx=(layer+1)%HERO_LAYERS.length;
    if(!still && layerReady[nextIdx]){if(el>HOLD+FADE){layer=nextIdx;phaseStart=now;el=0;} if(el>HOLD) mixv=(el-HOLD)/FADE; caption(mixv>.5?(layer+1)%HERO_LAYERS.length:layer);}
    gl.useProgram(PC.p);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,smk.tex);gl.uniform1i(PC.u.u_smoke,0);
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex[layer]);gl.uniform1i(PC.u.u_a,1);
    gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,tex[layerReady[nextIdx]?nextIdx:layer]);gl.uniform1i(PC.u.u_b,2);
    gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,noiseTex);gl.uniform1i(PC.u.u_noise,3);
    gl.uniform1f(PC.u.u_mix,mixv);gl.uniform1f(PC.u.u_ar,imgAR);gl.uniform2f(PC.u.u_res,W,H);gl.uniform1f(PC.u.u_time,still?20:(now-t0)/1000);gl.uniform1f(PC.u.u_ready,ready);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);

    if(!still||ready<1||Math.abs(cur.tx-cur.x)+Math.abs(cur.ty-cur.y)>.001||now-lastMove<4000) kick();
  }
  kick();
})();
