import{W as L,S as G,g as V,V as v,d as C,f as N,O as $,B as H,h as b,i as W,C as _,L as q}from"./three.module-BtuJTZoY.js";const r=256,R=" .:-=+*%#@",I="01<>/{}[];$&?!",P=R+I,j=.3,F=18,D=`
  uniform vec3 uTrail[${F}];
  float rHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float rNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(rHash(i), rHash(i + vec2(1.0, 0.0)), f.x), mix(rHash(i + vec2(0.0, 1.0)), rHash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float reveal(vec2 q, float size, float time) {
    vec2 n = q / (size * 0.07);
    vec2 w = q + (vec2(rNoise(n + time * 0.7), rNoise(n * 1.3 - time * 0.6 + 7.3)) - 0.5) * size * 0.07;
    float r2 = pow(size * 0.062, 2.0);
    float f = 0.0;
    for (int i = 0; i < ${F}; i++) {
      vec2 d = w - uTrail[i].xy;
      f += uTrail[i].z * exp(-dot(d, d) / r2);
    }
    return f;
  }
`,U=`
  attribute vec3 home;
  attribute vec4 seed;
  attribute float person;
  attribute float tone;
  attribute vec3 colour;
  uniform vec2 uCenter0;
  uniform vec2 uCenter1;
  uniform vec2 uView;
  uniform float uSize;
  uniform float uTime;
  uniform float uAssemble;
  uniform float uScatter;
  uniform float uPoint;
  uniform float uTurn;
  uniform vec2 uFill;
  uniform vec2 uOrigin0;
  uniform vec2 uOrigin1;
  varying float vAlpha;
  varying float vGlyph;
  varying float vFill;
  varying float vTone;
  varying vec3 vColour;

  const float RAMP = ${R.length.toFixed(1)};
  const float NOISE = ${I.length.toFixed(1)};
  ${D}

  void main() {
    vec2 centre = person < 0.5 ? uCenter0 : uCenter1;
    // Turned towards each other: the left one to the right, the right one to the left.
    float turn = person < 0.5 ? uTurn : -uTurn;
    vec3 local = vec3(home.xy * uSize, home.z * uSize);
    vec3 r = vec3(local.x * cos(turn) + local.z * sin(turn), local.y, -local.x * sin(turn) + local.z * cos(turn));
    // In perspective: what turns away grows smaller.
    float lens = uSize * 2.4;
    float near = lens / (lens - r.z);
    vec3 p = vec3(r.xy * near + centre, r.z);

    // Coloured over the whole portrait once it is clicked: a wave from the
    // click, its front soft.
    float hover = smoothstep(0.15, 0.6, reveal(p.xy, uSize, uTime));
    vec2 origin = person < 0.5 ? uOrigin0 : uOrigin1;
    float fill = person < 0.5 ? uFill.x : uFill.y;
    float wave = clamp((fill * uSize * 1.4 - length(p.xy - origin)) / (uSize * 0.14), 0.0, 1.0);

    // Assembling: from anywhere on screen to its cell, each on its own clock.
    vec3 from = vec3((seed.x - 0.5) * uView.x * 1.3, (seed.y - 0.5) * uView.y * 1.3, 0.0);
    float t = clamp(uAssemble * 1.5 - seed.w * 0.5, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    p = mix(from, p, t);

    // Scattering with the scroll: apart, and up like dust.
    p.xy += (seed.xy - 0.5) * uScatter * uSize * 1.6;
    p.y += uScatter * uSize * (0.3 + seed.z * 0.6);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(p.xy, 0.0, 1.0);
    gl_PointSize = uPoint * near;

    // The character: by brightness; scrambling under the pointer, and once in
    // a while on its own, for a moment.
    float glyph = 1.0 + floor(tone * (RAMP - 1.0) + 0.5);
    float tick = floor(uTime * 14.0 + seed.y * 50.0);
    float flicker = step(0.985, fract(sin(tick * 12.9898 + seed.x * 78.233) * 43758.5453));
    float scramble = flicker;
    float pick = floor(fract(sin(tick * 4.1 + seed.z * 91.7) * 9631.13) * NOISE);
    vGlyph = mix(glyph, RAMP + pick, scramble);
    // The pointer turns things round: colour where the portrait is blue,
    // blue again where it has been coloured.
    vFill = mix(wave, 1.0 - wave, hover);
    vTone = tone;
    vColour = colour;
    vAlpha = (1.0 - uScatter) * (0.2 + 0.8 * t);
  }
`,Y=`
  precision highp float;
  uniform sampler2D uGlyphs;
  uniform vec3 uPaper;
  uniform vec3 uBlue;
  varying float vAlpha;
  varying float vGlyph;
  varying float vFill;
  varying float vTone;
  varying vec3 vColour;
  const float COUNT = ${P.length.toFixed(1)};

  void main() {
    vec2 uv = vec2((vGlyph + gl_PointCoord.x) / COUNT, 1.0 - gl_PointCoord.y);
    float ink = texture2D(uGlyphs, uv).a;
    // Blue like the hands in the footer, the lightest parts towards paper.
    vec3 blue = mix(uBlue, uPaper, smoothstep(0.35, 1.0, vTone) * 0.7);
    // Or the photo's own colour at that spot, a touch lighter for the dark.
    vec3 colour = mix(blue, min(vColour * 1.3, vec3(1.0)), vFill);
    // Light and shade in the brightness too, not only in the character.
    float a = ink * vAlpha * (0.4 + 0.6 * max(vTone, vFill * 0.9));
    if (a < 0.01) discard;
    gl_FragColor = vec4(colour * a, a);
  }
`;async function O(T){const e=new Image;return e.src=T,await e.decode(),e}async function E(T,e){const[t,u]=await Promise.all([O(T),O(e)]),l=document.createElement("canvas");l.width=l.height=r;const n=l.getContext("2d",{willReadFrequently:!0}),i=Math.min(t.naturalWidth,t.naturalHeight),c=(t.naturalWidth-i)/2,s=(t.naturalHeight-i)/2,h=(o,a)=>{const m=o.naturalWidth/t.naturalWidth;return n.filter=a,n.clearRect(0,0,r,r),n.drawImage(o,c*m,s*m,i*m,i*m,0,0,r,r),n.getImageData(0,0,r,r).data},f=o=>{const a=new Float32Array(r*r);for(let m=0;m<a.length;m++)a[m]=(o[m*4]*.3+o[m*4+1]*.59+o[m*4+2]*.11)/255;return a},g=f(h(u,"none")),w=f(h(t,"contrast(1.15)")),S=Float32Array.from([...h(t,"saturate(1.25) brightness(1.08)")].filter((o,a)=>a%4!==3),o=>o/255),d=[...w.filter((o,a)=>g[a]>.5)].sort((o,a)=>o-a),p=d[Math.floor(d.length*.02)]??0,M=d[Math.floor(d.length*.98)]??1,y=(o,a)=>w[Math.min(r-1,Math.max(0,a))*r+Math.min(r-1,Math.max(0,o))],x=new Float32Array(r*r);for(let o=0;o<r;o++)for(let a=0;a<r;a++){let m=0;for(let z=-3;z<=3;z++)for(let A=-3;A<=3;A++)m+=y(a+A,o+z);const k=y(a,o),B=k+(k-m/49)*2;x[o*r+a]=Math.min(1,Math.max(0,(B-p)/(M-p)))**.85}return{rgb:S,tone:x,mask:g}}function X(){const e=document.createElement("canvas");e.width=64*P.length,e.height=64;const t=e.getContext("2d"),u=getComputedStyle(document.documentElement).getPropertyValue("--mono")||"monospace";t.font=`400 ${64*.9}px ${u}`,t.fillStyle=t.strokeStyle="#fff",t.lineWidth=64*.035,t.textAlign="center",t.textBaseline="middle",[...P].forEach((n,i)=>{t.fillText(n,i*64+64/2,64*.54),t.strokeText(n,i*64+64/2,64*.54)});const l=new _(e);return l.minFilter=q,l.generateMipmaps=!1,l}class K{constructor(e,t,u){this.canvas=e,this.renderer=new L({canvas:e,alpha:!0,antialias:!1}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.material=new G({vertexShader:U,fragmentShader:Y,uniforms:{uCenter0:{value:new v},uCenter1:{value:new v},uView:{value:new v},uSize:{value:1},uTime:{value:0},uAssemble:{value:0},uScatter:{value:0},uTrail:{value:this.trail},uPoint:{value:8},uTurn:{value:j},uGlyphs:{value:null},uPaper:{value:new C(.953,.941,.906)},uBlue:{value:new C(.227,.122,1)},uFill:{value:this.fill},uOrigin0:{value:new v},uOrigin1:{value:new v}},transparent:!0,depthWrite:!1,depthTest:!1,blending:V,premultipliedAlpha:!0}),e.addEventListener("pointermove",n=>{const i=e.getBoundingClientRect();this.mouseTarget.set(n.clientX-i.left-this.width/2,this.height/2-(n.clientY-i.top)),this.pointerInside||this.mouse.copy(this.mouseTarget),this.pointerInside=!0}),e.addEventListener("pointerleave",()=>{this.pointerInside=!1}),e.addEventListener("click",n=>{const i=e.getBoundingClientRect(),c=n.clientX-i.left-this.width/2,s=this.height/2-(n.clientY-i.top),h=c<0?0:1,f=(h===0?this.fillTarget.x:this.fillTarget.y)<.5;this.material.uniforms[h===0?"uOrigin0":"uOrigin1"].value.set(c,s),h===0?this.fillTarget.x=f?1:0:this.fillTarget.y=f?1:0}),this.resize();const l=document.fonts?.load(`400 40px ${getComputedStyle(document.documentElement).getPropertyValue("--mono")}`)??Promise.resolve();Promise.all([l.catch(()=>{}),E(t[0],u[0]),E(t[1],u[1])]).then(([,...n])=>{this.material.uniforms.uGlyphs.value=X(),this.readings=n,this.build()})}assemble=0;scatter=0;renderer;scene=new N;camera=new $(-1,1,1,-1,-2e3,2e3);material;mouse=new v(-9999,-9999);mouseTarget=new v(-9999,-9999);mouseOn=0;trail=Array.from({length:F},()=>new C(-9999,-9999,0));stamped=new v(-9999,-9999);pointerInside=!1;width=1;height=1;readings=[];columns=0;points=null;fill=new v;fillTarget=new v;columnsFor(e){return Math.round(Math.min(150,Math.max(56,e/6.5)))}build(){if(!this.readings.length)return;const e=this.columnsFor(this.material.uniforms.uSize.value);if(e===this.columns&&this.points)return;this.columns=e;const t=[],u=[],l=[],n=[],i=[],c=r/e;this.readings.forEach((h,f)=>{for(let g=0;g<e;g++)for(let w=0;w<e;w++){let S=0,d=0,p=0;const M=[0,0,0];for(let y=Math.floor(g*c);y<Math.floor((g+1)*c);y++)for(let x=Math.floor(w*c);x<Math.floor((w+1)*c);x++){S+=h.mask[y*r+x],d+=h.tone[y*r+x];for(let o=0;o<3;o++)M[o]+=h.rgb[(y*r+x)*3+o];p++}S/p<.5||(d/=p,!(d<.04)&&(t.push((w+.5)/e-.5,.5-(g+.5)/e,(d-.5)*.08),u.push(Math.random(),Math.random(),Math.random(),Math.random()),l.push(f),n.push(d),i.push(M[0]/p,M[1]/p,M[2]/p)))}});const s=new H;s.setAttribute("position",new b(new Float32Array(l.length*3),3)),s.setAttribute("home",new b(new Float32Array(t),3)),s.setAttribute("seed",new b(new Float32Array(u),4)),s.setAttribute("person",new b(new Float32Array(l),1)),s.setAttribute("tone",new b(new Float32Array(n),1)),s.setAttribute("colour",new b(new Float32Array(i),3)),this.points?(this.points.geometry.dispose(),this.points.geometry=s):(this.points=new W(s,this.material),this.points.frustumCulled=!1,this.scene.add(this.points)),this.sizePoints()}sizePoints(){const e=this.material.uniforms,t=e.uSize.value;e.uPoint.value=t/Math.max(1,this.columns)*this.renderer.getPixelRatio()}resize(){const e=this.canvas.getBoundingClientRect();this.width=Math.max(1,e.width),this.height=Math.max(1,e.height),this.renderer.setSize(this.width,this.height,!1);const t=this.camera;t.left=-this.width/2,t.right=this.width/2,t.top=this.height/2,t.bottom=-this.height/2,t.updateProjectionMatrix();const u=this.width<this.height,l=!u&&this.height<520,i=.92*(u?Math.min(this.width*1.05,this.height*.62):Math.min(this.height*(l?1:1.25),this.width*(l?.42:.6))),c=this.material.uniforms;c.uSize.value=i;const s=-this.height/2+i*(u?.6:.36),h=u?this.width*.24:i*.38;c.uCenter0.value.set(-h,s),c.uCenter1.value.set(h,s),c.uView.value.set(this.width,this.height),this.build(),this.sizePoints()}frame(e,t){const u=1-Math.pow(.001,t/.5);this.mouse.lerp(this.mouseTarget,u),this.mouseOn+=((this.pointerInside?1:0)-this.mouseOn)*u*.6;const l=this.material.uniforms.uSize.value,[n,...i]=this.trail;n.set(this.mouse.x,this.mouse.y,1.6*this.mouseOn);const c=Math.exp(-t*4.5);for(const f of i)f.z*=c;if(this.pointerInside&&this.mouse.distanceTo(this.stamped)>l*.025){this.stamped.copy(this.mouse);for(let f=i.length-1;f>0;f--)i[f].copy(i[f-1]);i[0].set(this.mouse.x,this.mouse.y,.9)}const s=t/1.3;this.fill.x+=Math.max(-s,Math.min(s,this.fillTarget.x-this.fill.x)),this.fill.y+=Math.max(-s,Math.min(s,this.fillTarget.y-this.fill.y));const h=this.material.uniforms;h.uTime.value=e,h.uAssemble.value=this.assemble,h.uScatter.value=this.scatter,this.renderer.render(this.scene,this.camera)}}export{K as ParticlePortraits};
