import{W as p,L as g,S as x,e as w,M as y,P as C,f as M,O as B,C as b,d as R}from"./three.module-BtuJTZoY.js";import{F as S}from"./FluidCursor-DFP9KOz8.js";const U=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,P=`
  precision highp float;
  uniform sampler2D letters;
  uniform sampler2D velocity;
  uniform float time;
  uniform float intro;
  uniform float leave;
  uniform vec3 blue;
  uniform vec3 hot;
  uniform vec3 paper;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  void main() {
    vec2 v = texture2D(velocity, vUv).xy;
    float speed = length(v);
    // The ink goes where the flow goes: each pixel shows the ink from
    // upstream of it.
    vec2 push = v * 0.016;

    // Pouring in: every thin column lands on its own beat, with a wobble.
    float column = noise(vec2(vUv.x * 14.0, 3.0));
    float fall = clamp(intro * 1.7 - column * 0.7, 0.0, 1.0);
    fall = fall * fall * (3.0 - 2.0 * fall);
    vec2 pour = vec2(sin(vUv.y * 18.0 + time * 4.0) * 0.004 * fall, fall * 0.9);

    // Melting away: each column rises at its own speed and runs a little.
    float rise = leave * (0.35 + 0.65 * noise(vec2(vUv.x * 9.0, 7.0)));
    vec2 melt = vec2((noise(vUv * vec2(5.0, 2.0) + time * 0.2) - 0.5) * 0.06 * leave, rise * 0.8);

    vec2 uv = vUv - push - pour - melt;
    float ink = texture2D(letters, uv).a;
    // The smear: a second pull along the flow, further upstream. Where it has
    // ink and the letter itself has none, that is the trail.
    float trail = texture2D(letters, uv - push * 1.6).a;
    float smear = clamp(trail - ink, 0.0, 1.0);

    float stir = smoothstep(0.25, 1.4, speed);
    vec3 colour = mix(blue, hot, stir * 0.9);
    colour = mix(colour, paper, smoothstep(1.6, 3.2, speed) * 0.55);
    colour = mix(colour, hot, step(ink, smear));

    float alpha = max(ink, smear * 0.92) * (1.0 - smoothstep(0.55, 1.0, leave));
    gl_FragColor = vec4(colour * alpha, alpha);
  }
`,o=n=>new R((n>>16&255)/255,(n>>8&255)/255,(n&255)/255),F=o(1184274),T=o(3809279);class D{constructor(t){this.canvas=t,this.renderer=new p({canvas:t,alpha:!0,premultipliedAlpha:!0,antialias:!1}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.fluid=new S(this.renderer,{cursorSize:34,mouseForce:70,dissipation:.975}),this.texture.minFilter=g,this.texture.generateMipmaps=!1,this.material=new x({vertexShader:U,fragmentShader:P,uniforms:{letters:{value:this.texture},velocity:{value:null},time:{value:0},intro:{value:1},leave:{value:0},blue:{value:o(3809279)},hot:{value:o(16735022)},paper:{value:o(15986919)}},depthTest:!1,depthWrite:!1,blending:w});const e=new y(new C(2,2),this.material);e.frustumCulled=!1,this.scene.add(e),this.resize()}intro=1;leave=0;tint=1;renderer;fluid;scene=new M;camera=new B(-1,1,1,-1,0,1);material;sheet=document.createElement("canvas");texture=new b(this.sheet);time=0;resize(){const{width:t,height:e}=this.canvas.getBoundingClientRect(),i=Math.max(1,Math.round(t)),s=Math.max(1,Math.round(e));this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(i,s,!1),this.fluid.setSize(i,s)}drawLetters(t){const e=this.canvas.getBoundingClientRect(),i=this.renderer.getPixelRatio(),s=Math.max(1,Math.round(e.width*i)),c=Math.max(1,Math.round(e.height*i));(s!==this.sheet.width||c!==this.sheet.height)&&this.texture.dispose(),this.sheet.width=s,this.sheet.height=c;const a=this.sheet.getContext("2d");if(a.clearRect(0,0,this.sheet.width,this.sheet.height),!t.length)return;const r=getComputedStyle(t[0]),f=t[0].getBoundingClientRect().height/Math.max(1,t[0].offsetHeight);a.font=`${r.fontWeight} ${parseFloat(r.fontSize)*f*i}px ${r.fontFamily}`,a.fillStyle="#fff",a.textBaseline="alphabetic";for(const u of t){const l=u.getBoundingClientRect(),v=u.textContent??"",h=a.measureText(v),m=h.fontBoundingBoxAscent+h.fontBoundingBoxDescent,d=(l.top-e.top)*i+(l.height*i-m)/2+h.fontBoundingBoxAscent;a.fillText(v,(l.left-e.left)*i,d)}this.texture.needsUpdate=!0}pointAt(t,e){const i=this.canvas.getBoundingClientRect();this.fluid.setPointer((t-i.left)/i.width,1-(e-i.top)/i.height)}frame(t){this.time+=t,this.fluid.update(t);const e=this.material.uniforms;e.velocity.value=this.fluid.velocityTexture,e.time.value=this.time,e.intro.value=this.intro,e.leave.value=this.leave,e.blue.value.copy(F).lerp(T,this.tint),this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera)}}export{D as HeroLiquid};
