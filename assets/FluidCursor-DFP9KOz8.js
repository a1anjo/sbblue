import{j as v,L as n,k as w,H as M,a as l,N as h,M as d,P as U,O as D,f,V as i,l as C,S as T}from"./three.module-BtuJTZoY.js";const p=.1,c=1100*p,F=18,b=50,x=.96,R=4,O=1,u=.014,y=1/60,z=`
  uniform vec2 boundarySpace;
  varying vec2 vUv;
  void main() {
    vec2 pos = position.xy * (1.0 - boundarySpace * 2.0);
    vUv = 0.5 + pos * 0.5;
    gl_Position = vec4(pos, 0.0, 1.0);
  }
`,N=`
  precision highp float;
  uniform sampler2D velocity;
  uniform float dt;
  uniform float dissipation;
  uniform vec2  fboSize;
  varying vec2 vUv;

  void main() {
    vec2 ratio = max(fboSize.x, fboSize.y) / fboSize;

    vec2 spotNew = vUv;
    vec2 velOld  = texture2D(velocity, vUv).xy;

    vec2 spotOld = spotNew - velOld * dt * ratio;
    vec2 velNew1 = texture2D(velocity, spotOld).xy;

    vec2 spotNew2 = spotOld + velNew1 * dt * ratio;
    vec2 error    = spotNew2 - spotNew;

    vec2 spotNew3 = spotNew - error / 2.0;
    vec2 vel2     = texture2D(velocity, spotNew3).xy;

    vec2 spotOld2 = spotNew3 - vel2 * dt * ratio;
    gl_FragColor = vec4(texture2D(velocity, spotOld2).xy * dissipation, 0.0, 1.0);
  }
`,P=`
  precision highp float;
  uniform sampler2D velocity;
  uniform float dt;
  uniform vec2  px;
  varying vec2 vUv;

  void main() {
    float x0 = texture2D(velocity, vUv - vec2(px.x, 0.0)).x;
    float x1 = texture2D(velocity, vUv + vec2(px.x, 0.0)).x;
    float y0 = texture2D(velocity, vUv - vec2(0.0, px.y)).y;
    float y1 = texture2D(velocity, vUv + vec2(0.0, px.y)).y;
    gl_FragColor = vec4((x1 - x0 + y1 - y0) / 2.0 / dt);
  }
`,_=`
  precision highp float;
  uniform sampler2D pressure;
  uniform sampler2D divergence;
  uniform float straightness;
  uniform vec2  px;
  varying vec2 vUv;

  void main() {
    float p0 = texture2D(pressure, vUv + vec2(px.x * 2.0, 0.0)).r;
    float p1 = texture2D(pressure, vUv - vec2(px.x * 2.0, 0.0)).r;
    float p2 = texture2D(pressure, vUv + vec2(0.0, px.y * 2.0)).r;
    float p3 = texture2D(pressure, vUv - vec2(0.0, px.y * 2.0)).r;
    float div = texture2D(divergence, vUv).r;
    gl_FragColor = vec4((p0 + p1 + p2 + p3) / (4.0 + straightness) - div);
  }
`,E=`
  precision highp float;
  uniform sampler2D pressure;
  uniform sampler2D velocity;
  uniform float dt;
  uniform vec2  px;
  varying vec2 vUv;

  void main() {
    float p0 = texture2D(pressure, vUv + vec2(px.x, 0.0)).r;
    float p1 = texture2D(pressure, vUv - vec2(px.x, 0.0)).r;
    float p2 = texture2D(pressure, vUv + vec2(0.0, px.y)).r;
    float p3 = texture2D(pressure, vUv - vec2(0.0, px.y)).r;

    vec2 v = texture2D(velocity, vUv).xy;
    vec2 gradP = vec2(p0 - p1, p2 - p3) * 0.5;
    gl_FragColor = vec4(v - gradP * dt, 0.0, 1.0);
  }
`,j=`
  precision highp float;
  uniform sampler2D velocity;
  uniform vec2  center;
  uniform vec2  force;
  uniform vec2  scale;
  varying vec2 vUv;

  void main() {
    vec2 circle = (vUv - center) / scale;
    float d = 1.0 - min(length(circle), 1.0);
    d *= d;
    gl_FragColor = vec4(texture2D(velocity, vUv).xy + force * d, 0.0, 1.0);
  }
`,I=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,V=`
  precision highp float;
  uniform sampler2D velocity;
  varying vec2 vUv;

  void main() {
    vec2 vel = texture2D(velocity, vUv).xy;
    float len = length(vel);
    vel = vel * 0.5 + 0.5;
    vec3 color = mix(vec3(1.0), vec3(vel.x, vel.y, 1.0), len);
    gl_FragColor = vec4(color, 1.0);
  }
`;class g{a;b;constructor(e){this.a=new l(1,1,e),this.b=new l(1,1,e)}get read(){return this.a}get write(){return this.b}swap(){[this.a,this.b]=[this.b,this.a]}setSize(e,t){this.a.setSize(e,t),this.b.setSize(e,t)}dispose(){this.a.dispose(),this.b.dispose()}}class q{constructor(e,t={}){this.options=t,this.u.advect.dissipation.value=t.dissipation??x,this.renderer=e;const r={type:M,format:w,minFilter:n,magFilter:n,wrapS:v,wrapT:v,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1};this.velocity=new g(r),this.pressure=new g(r),this.divergence=new l(1,1,{...r,minFilter:h,magFilter:h}),this.output=new l(1,1,{minFilter:n,magFilter:n,wrapS:v,wrapT:v,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});const s=(o,a,S=z)=>new T({vertexShader:S,fragmentShader:o,uniforms:a,depthTest:!1,depthWrite:!1});this.advect=s(N,this.u.advect),this.divergenceMat=s(P,this.u.divergence),this.pressureMat=s(_,this.u.pressure),this.projectMat=s(E,this.u.project),this.force=s(j,this.u.force),this.outputMat=s(V,this.u.output,I),this.quad=new d(new U(2,2),this.advect),this.quad.frustumCulled=!1,this.scene.add(this.quad)}get texture(){return this.output.texture}get velocityTexture(){return this.velocity.read.texture}renderer;camera=new D(-1,1,1,-1,0,1);scene=new f;quad;velocity;pressure;divergence;output;advect;divergenceMat;pressureMat;projectMat;force;outputMat;px=new i(1/c,1/c);fboSize=new i(1,1);forceCentre=new i(.5,.5);forceVector=new i;forceScale=new i;noBoundary=new i(0,0);u={advect:{velocity:{value:null},dt:{value:u},dissipation:{value:x},fboSize:{value:this.fboSize},boundarySpace:{value:this.px}},divergence:{velocity:{value:null},dt:{value:u},px:{value:this.px},boundarySpace:{value:this.px}},pressure:{pressure:{value:null},divergence:{value:null},straightness:{value:O},px:{value:this.px},boundarySpace:{value:this.px}},project:{pressure:{value:null},velocity:{value:null},dt:{value:u},px:{value:this.px},boundarySpace:{value:this.px}},force:{velocity:{value:null},center:{value:this.forceCentre},force:{value:this.forceVector},scale:{value:this.forceScale},boundarySpace:{value:this.px}},output:{velocity:{value:null},boundarySpace:{value:this.noBoundary}}};pointer=new i(.5,.5);lastPointer=new i(.5,.5);hasPointer=!1;moved=!1;pending=0;savedClearColor=new C;setPointer(e,t){this.pointer.set(e,t),this.hasPointer||(this.lastPointer.copy(this.pointer),this.hasPointer=!0),this.moved=!0}setSize(e,t){const r=Math.max(8,Math.round(p*e)),s=Math.max(8,Math.round(p*t));this.velocity.setSize(r,s),this.pressure.setSize(r,s),this.divergence.setSize(r,s),this.output.setSize(Math.max(1,Math.round(e)),Math.max(1,Math.round(t))),this.restOutput(),this.fboSize.set(r,s),this.px.set(1/c,r/s/c);const o=this.options.cursorSize??F;this.forceScale.set(o*this.px.x/2,o*this.px.y/2)}restOutput(){const e=this.renderer.getRenderTarget();this.renderer.getClearColor(this.savedClearColor);const t=this.renderer.getClearAlpha();this.renderer.setRenderTarget(this.output),this.renderer.setClearColor(16777215,1),this.renderer.clear(!0,!1,!1),this.renderer.setClearColor(this.savedClearColor,t),this.renderer.setRenderTarget(e)}compile(){const e=new f;for(const s of[this.advect,this.divergenceMat,this.pressureMat,this.projectMat,this.force,this.outputMat])e.add(new d(this.quad.geometry,s));const t=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.output);const r=this.renderer.compileAsync(e,this.camera);return this.renderer.setRenderTarget(t),r}pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.scene,this.camera)}update(e){this.pending+=e,!(this.pending<=y)&&(this.pending%=y,this.step())}step(){if(this.u.advect.velocity.value=this.velocity.read.texture,this.pass(this.advect,this.velocity.write),this.velocity.swap(),this.moved){const t=this.pointer.x-this.lastPointer.x,r=this.pointer.y-this.lastPointer.y,s=this.options.mouseForce??b;this.forceVector.set(t*s,r*s);const o=this.forceScale.x+this.px.x,a=this.forceScale.y+this.px.y;this.forceCentre.set(Math.min(Math.max(this.pointer.x,o),1-o),Math.min(Math.max(this.pointer.y,a),1-a)),this.u.force.velocity.value=this.velocity.read.texture,this.pass(this.force,this.velocity.write),this.velocity.swap(),this.lastPointer.copy(this.pointer),this.moved=!1}const e=this.velocity.read.texture;this.u.divergence.velocity.value=e,this.pass(this.divergenceMat,this.divergence),this.u.pressure.divergence.value=this.divergence.texture;for(let t=0;t<R;t++)this.u.pressure.pressure.value=this.pressure.read.texture,this.pass(this.pressureMat,this.pressure.write),this.pressure.swap();this.u.project.pressure.value=this.pressure.read.texture,this.u.project.velocity.value=e,this.pass(this.projectMat,this.velocity.write),this.velocity.swap(),this.u.output.velocity.value=this.velocity.read.texture,this.pass(this.outputMat,this.output),this.renderer.setRenderTarget(null)}dispose(){this.velocity.dispose(),this.pressure.dispose(),this.divergence.dispose(),this.output.dispose(),this.quad.geometry.dispose();for(const e of[this.advect,this.divergenceMat,this.pressureMat,this.projectMat,this.force,this.outputMat])e.dispose()}}export{q as F};
