"use client";

import { useEffect, useRef, type RefObject } from "react";
import { createRenderer, H, W } from "./workstation";
import { clamp, duration, landAt, pose } from "./sequence";
import "./opening.css";

// Hand-drawn title on a seven-row pixel grid.
const letters:Record<string,string>={
  A:"M0 7V2H1V1H2V0H4V1H5V2H6V7H4V5H2V7ZM2 2V4H4V2Z",
  D:"M0 0H5V1H6V6H5V7H0ZM2 1V6H4V1Z",
  M:"M0 7V0H2V1H3V2H4V1H5V0H7V7H5V3H4V5H3V3H2V7Z",
  R:"M0 7V0H5V1H6V4H5V5H6V7H4V5H2V7ZM2 1V4H4V1Z",
  I:"M0 0H4V1H3V6H4V7H0V6H1V1H0Z",
  F:"M0 0H6V1.5H2V3H5V4.5H2V7H0Z"
};

function Title(){
  return <div className="intro-name">
    <svg role="img" aria-label="Adam Arif" viewBox="0 0 60 7" fill="currentColor" fillRule="evenodd">
      {[..."ADAMARIF"].map((letter,i)=><path key={i} d={letters[letter]}
        transform={"translate("+[0,7,14,21,32,39,46,51][i]+" 0)"}/>)}
      <path fill="#ff813e" d="M58 5h2v2h-2z"/>
    </svg>
    <div>Software engineering <i/> Doha, Qatar</div>
  </div>
}

export function Opening({target,replay}:{target:RefObject<HTMLCanvasElement|null>; replay:number}){
  const stage=useRef<HTMLDivElement>(null);
  const actor=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const root=document.documentElement;
    if(!replay && root.dataset.opening!=="ready")return;
    const panel=stage.current!, canvas=actor.current!;
    const ctx=canvas.getContext("2d");
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    if(!ctx || motion.matches || (!replay && (window.scrollY>0 || location.hash))){
      delete root.dataset.opening;
      return;
    }
    try {sessionStorage.setItem("adam-opening","1")} catch {}
    const renderer=createRenderer();
    const frame=ctx.createImageData(W,H);
    const controls=new AbortController();
    const {signal}=controls;
    let id=0;
    const timeout=window.setTimeout(stop,duration+500);
    function stop(){
      window.clearTimeout(timeout);
      cancelAnimationFrame(id);
      controls.abort();
      delete root.dataset.opening;
      canvas.style.removeProperty("transform");
      panel.style.removeProperty("--fade");
    }

    // The links work even during playback. Never trap scrolling or keyboard focus.
    panel.addEventListener("click",stop,{signal});
    for(const event of ["pagehide","hashchange","scroll","resize"]){
      window.addEventListener(event,stop,{once:true,passive:true,signal});
    }
    document.addEventListener("visibilitychange",stop,{signal});
    document.addEventListener("keydown",e=>{if(e.key==="Escape" || e.key==="Tab")stop()},{signal});
    motion.addEventListener("change",stop,{signal});
    root.dataset.opening="playing";
    const start=performance.now();
    const from=canvas.getBoundingClientRect();
    let to:DOMRect | undefined;
    let last=-100;
    function tick(now:number){
      const ms=Math.max(0,now-start);
      if(ms>=duration || !target.current){stop();return}
      if(ms-last>=1000/48 && last<landAt){
        frame.data.set(renderer(...pose(ms)));
        ctx!.putImageData(frame,0,0);
        last=ms;
      }
      if(ms>=landAt){
        // Measure once after hydration, with the final fonts and layout in place.
        to ??= target.current.getBoundingClientRect();
        if(!to.width || !from.width){stop();return}
        const u=clamp((ms-landAt)/(duration-landAt));
        const t=u*u*(3-2*u);
        const x=(to.left-from.left)*t, y=(to.top-from.top)*t;
        canvas.style.transform="translate3d("+x+"px,"+y+"px,0) scale("+(1+(to.width/from.width-1)*t)+")";
        panel.style.setProperty("--fade",String(1-clamp(t*1.15)));
      }
      id=requestAnimationFrame(tick);
    }
    tick(start);
    return stop;
  },[replay]);

  return <div className="opening" ref={stage}>
    <div className="night">
      <div className="stars" aria-hidden="true"/>
      <div className="shore" aria-hidden="true"/>
      <Title/>
    </div>
    <canvas ref={actor} width={W} height={H} aria-hidden="true"/>
    <div className="intro-links">
      <a href="#work">Projects</a>
      <a href="/Adam-Arif-CV.pdf" download>CV ↓</a>
      <button type="button">Skip intro <span aria-hidden="true">»</span></button>
    </div>
  </div>;
}
