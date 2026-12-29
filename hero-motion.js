(() => {
  const main=document.querySelector("main");
  const hero=document.querySelector(".hero");
  const local=document.querySelector(".hero-space .portrait-stage");
  if(!main || !hero || !local) return;
  const panels=[...main.querySelectorAll(".panel")];
  const bridges=[...main.querySelectorAll(".motion-bridge")];
  const mobile=matchMedia("(max-width:760px)");
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const assets=["hero-signature.webp",...panels.slice(1).map(p=>"hero-signature-"+p.id+".webp")];
  const shared=document.createElement("div");
  shared.className="shared-portrait";
  shared.setAttribute("aria-hidden","true");
  const photo=document.createElement("img");
  photo.className="shared-photo";photo.src="hero-photo.webp";photo.alt="";
  shared.append(photo);
  const inks=assets.map(src=>{
    const image=document.createElement("img");
    image.className="shared-ink";image.src=src;image.alt="";
    shared.append(image);return image;
  });
  main.append(shared);
  const clamp=n=>Math.max(0,Math.min(1,n));
  const smooth=n=>n*n*(3-2*n);
  const mix=(a,b,t)=>a+(b-a)*t;
  let pending=false, geometry=null, enabled=false;
  function measure() {
    enabled=!mobile.matches && !reduced.matches && bridges.length===panels.length-1;
    document.documentElement.classList.toggle("motion-ready",enabled);
    if(!enabled) return;
    const origin=main.getBoundingClientRect();
    const box=el=>{
      const r=el.getBoundingClientRect();
      return {x:r.left-origin.left+r.width/2,top:r.top-origin.top,
        bottom:r.bottom-origin.top,width:r.width,height:r.height};
    };
    const slots=panels.map((p,i)=>{
      const area=box(i===0 ? local : p.querySelector(".section-portrait"));
      const section=box(p);
      const half=area.width*825/900/2;
      return {x:area.x,width:area.width,
        start:i===0 ? area.top+half : section.top+half+12,
        end:section.bottom-half-12};
    });
    const gaps=bridges.map(box);
    const points=[];
    slots.forEach((slot,i)=>{
      const end=Math.max(slot.start,slot.end);
      points.push({p:slot.start,x:slot.x,y:slot.start,w:slot.width,ink:i});
      points.push({p:end,x:slot.x,y:end,w:slot.width,ink:i});
      if(i<gaps.length) {
        const gap=gaps[i], center=(gap.top+gap.bottom)/2;
        const small=Math.min(slot.width,slots[i+1].width,gap.height*.72*900/825);
        points.push({p:center-gap.height*.32,x:slot.x,y:center,w:small,ink:i});
        points.push({p:center+gap.height*.32,x:slots[i+1].x,y:center,w:small,ink:i+1});
      }
    });
    geometry={points,mainTop:origin.top+scrollY,
      heroTop:box(hero).top,heroHeight:hero.offsetHeight,
      header:document.querySelector(".header").offsetHeight};
  }
  function update() {
    pending=false;
    const progress=clamp(scrollY/Math.max(1,hero.offsetHeight*.88));
    const homeSplit=reduced.matches ? 0 : smooth(progress);
    const localPhoto=local.querySelector(".hero-photo");
    const localInk=local.querySelector(".hero-signature");
    localPhoto.style.clipPath="inset(0 0 0 "+(100*homeSplit)+"%)";
    localInk.style.clipPath="inset(0 "+(100*(1-homeSplit))+"% 0 0)";
    if(!enabled || !geometry) return;
    const {points,mainTop,header,heroHeight}=geometry;
    const initialReference=Math.min((innerHeight-header)/2,heroHeight/2);
    const settle=smooth(clamp(scrollY/Math.max(1,heroHeight*.7)));
    const reference=mix(initialReference,(innerHeight-header)/2,settle);
    const probe=scrollY+header+reference-mainTop;
    let a=points[0], b=a;
    for(let i=1;i<points.length;i++){
      b=points[i];
      if(probe<=b.p) break;
      a=b;
    }
    const t=a===b ? 0 : smooth(clamp((probe-a.p)/Math.max(1,b.p-a.p)));
    const x=mix(a.x,b.x,t), y=mix(a.y,b.y,t), width=mix(a.w,b.w,t);
    shared.style.left=x+"px";shared.style.top=y+"px";shared.style.width=width+"px";
    const split=a.ink===0 && b.ink===0 ? homeSplit : 1;
    photo.style.clipPath="inset(0 0 0 "+(100*split)+"%)";
    inks.forEach((ink,i)=>{
      ink.style.clipPath="inset(0 "+(100*(1-split))+"% 0 0)";
      ink.style.opacity=String(a.ink===b.ink ? (i===a.ink?1:0)
        : i===a.ink ? 1-t : i===b.ink ? t : 0);
    });
    const crossing=a.ink!==b.ink ? Math.sin(Math.PI*t) : 0;
    shared.style.maskImage=crossing>.001
      ? "repeating-linear-gradient(to bottom,#000 0px,#000 2px,rgba(0,0,0,"+(1-crossing*.65)+") 3px,#000 4px)"
      : "none";
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(update);}}
  function resize(){measure();schedule();}
  addEventListener("scroll",schedule,{passive:true});
  addEventListener("resize",resize);
  mobile.addEventListener("change",resize);reduced.addEventListener("change",resize);
  if(document.fonts) document.fonts.ready.then(resize);
  addEventListener("load",resize);
  resize();update();
})();
