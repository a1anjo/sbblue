import{W as m,S as v,e as f,M as p,P as g,f as x,O as C,C as w,d as y}from"./three.module-BtuJTZoY.js";import{F as k}from"./FluidCursor-DFP9KOz8.js";const B=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,M=`
  precision highp float;
  uniform sampler2D velocity;
  uniform sampler2D mask;
  uniform vec3 blue;
  uniform vec3 orange;
  uniform vec3 paper;
  varying vec2 vUv;

  void main() {
    vec2 v = texture2D(velocity, vUv).xy;
    float speed = length(v);
    // Direction round the compass, folded to 0..1: left/right flows lean
    // orange, up/down flows lean blue, everything between mixes.
    float turn = 0.5 + 0.5 * cos(atan(v.y, v.x) * 2.0);
    vec3 colour = mix(blue, orange, turn);
    colour = mix(colour, paper, smoothstep(0.8, 2.2, speed) * 0.6);
    // Only inside the letters: the mask holds their shapes.
    float alpha = smoothstep(0.01, 0.45, speed) * texture2D(mask, vUv).a;
    gl_FragColor = vec4(colour * alpha, alpha);
  }
`,h=n=>new y((n>>16&255)/255,(n>>8&255)/255,(n&255)/255);class R{constructor(t){this.canvas=t,this.renderer=new m({canvas:t,alpha:!0,premultipliedAlpha:!0,antialias:!1}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.fluid=new k(this.renderer,{cursorSize:26,mouseForce:80,dissipation:.98}),this.material=new v({vertexShader:B,fragmentShader:M,uniforms:{velocity:{value:null},mask:{value:this.maskTexture},blue:{value:h(3809279)},orange:{value:h(16735022)},paper:{value:h(15986919)}},depthTest:!1,depthWrite:!1,blending:f});const a=new p(new g(2,2),this.material);a.frustumCulled=!1,this.scene.add(a),this.resize()}renderer;fluid;scene=new x;camera=new C(-1,1,1,-1,0,1);material;maskCanvas=document.createElement("canvas");maskTexture=new w(this.maskCanvas);resize(){const{width:t,height:a}=this.canvas.getBoundingClientRect(),e=Math.max(1,Math.round(t)),s=Math.max(1,Math.round(a));this.renderer.setSize(e,s,!1),this.fluid.setSize(e,s)}maskLetters(t){const a=this.canvas.getBoundingClientRect(),e=this.renderer.getPixelRatio();this.maskCanvas.width=Math.max(1,Math.round(a.width*e)),this.maskCanvas.height=Math.max(1,Math.round(a.height*e));const s=this.maskCanvas.getContext("2d");s.clearRect(0,0,this.maskCanvas.width,this.maskCanvas.height);const i=getComputedStyle(t[0]),c=parseFloat(i.fontSize)*e;s.font=`${i.fontWeight} ${c}px ${i.fontFamily}`,s.fillStyle="#fff",s.textBaseline="alphabetic";for(const r of t){const o=r.getBoundingClientRect(),l=s.measureText(r.textContent??""),d=l.fontBoundingBoxAscent+l.fontBoundingBoxDescent,u=(o.top-a.top)*e+(o.height*e-d)/2+l.fontBoundingBoxAscent;s.fillText(r.textContent??"",(o.left-a.left)*e,u)}this.maskTexture.needsUpdate=!0}pointAt(t,a){const e=this.canvas.getBoundingClientRect();this.fluid.setPointer((t-e.left)/e.width,1-(a-e.top)/e.height)}frame(t){this.fluid.update(t),this.material.uniforms.velocity.value=this.fluid.velocityTexture,this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera)}}export{R as FluidField};
