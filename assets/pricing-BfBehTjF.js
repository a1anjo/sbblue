import{b as g,s as f,c as S,d as y,m as $,e as b,g as C,S as v,r as h,a as c,$ as m,f as r}from"./site-D8BKQLh-.js";import{a as x,b as T,P as d,S as E}from"./pricing-DUq9C9lB.js";g();const{built:k,ghosts:P}=f();function A(){const s=[...document.querySelectorAll(".price-head__ink path")],t=s.map(a=>a.getTotalLength()),o=t.reduce((a,e)=>a+e,0);s.forEach((a,e)=>a.style.strokeDasharray=String(t[e]));const n=a=>{let e=0;s.forEach((l,i)=>{const u=c.utils.clamp(0,1,(a*o-e)/t[i]);l.style.strokeDashoffset=String(t[i]*(1-u)),l.style.visibility=u>0?"":"hidden",e+=t[i]})};if(h){n(1);return}n(0),c.set(".price-head__inner > *",{y:50,opacity:0}),k.then(()=>{c.to(".price-head__inner > *",{y:0,opacity:1,duration:1.1,ease:"expo.out",stagger:.1});const a={t:0};c.to(a,{t:1,duration:1.9,delay:.4,ease:"power1.inOut",onUpdate:()=>n(a.t)})})}const _=s=>(Math.round(s*1e3/50)*50).toLocaleString("de-CH");function p(s,t=1){const[o,n]=s.price;return n===null?`ab ${_(o*t)}`:`${_(o*t)}–${_(n*t)}`}function H(){const s=m(".plans__grid");m(".plans__note").textContent=T,s.innerHTML=d.map((t,o)=>{const n=t.scope.map(e=>e.startsWith("-")?`<s>${r(e.slice(1))}</s>`:`<span>${r(e)}</span>`).join(""),a=E.map(e=>t.includes.includes(e)?`<li>${r(e)}</li>`:`<li class="is-off"><s>${r(e)}</s></li>`).join("");return`
      <article class="plan">
        <header class="plan__head">
          <p class="plan__num mono">${String(o+1).padStart(2,"0")} / ${String(d.length).padStart(2,"0")}</p>
          <h2 class="plan__name">${r(t.name)}</h2>
          <p class="plan__text">${r(t.text)}</p>
        </header>
        <p class="plan__cost"><span class="plan__currency mono">CHF</span><span class="plan__price" aria-label="${r(p(t))} Franken">${r(p(t))}</span></p>
        <dl class="plan__facts">
          <div><dt class="mono">Zeitrahmen</dt><dd>${r(t.timeline)}</dd></div>
          <div><dt class="mono">Umfang</dt><dd>${n}</dd></div>
        </dl>
        <div class="plan__services">
          <p class="plan__label mono">Leistungen</p>
          <ul class="plan__list">${a}</ul>
        </div>
        <a class="plan__cta" href="contact">Anfragen <span aria-hidden="true">→</span></a>
      </article>`}).join(""),!h&&[...s.querySelectorAll(".plan")].forEach((t,o)=>{const n=d[o],a=t.querySelectorAll(".plan__head > *, .plan__cost, .plan__facts > div, .plan__label, .plan__list li, .plan__cta"),e=t.querySelector(".plan__price"),l=c.timeline({scrollTrigger:{trigger:t,start:"top 98%"},delay:o*.08});l.from(t,{y:80,opacity:0,duration:1,ease:"expo.out"},0),l.from(a,{y:14,opacity:0,duration:.6,ease:"power3.out",stagger:.02},.1);const i={t:.6};l.fromTo(i,{t:.6},{t:1,duration:1.2,ease:"expo.out",onUpdate:()=>e.textContent=p(n,i.t),onComplete:()=>e.textContent=p(n)},.2)})}A();H();S();y();$();b(x,P);C();v.refresh();
