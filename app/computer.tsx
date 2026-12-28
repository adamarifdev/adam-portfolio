"use client";

import { useEffect, useRef, useState } from "react";
import { createRenderer, H, W } from "./workstation";

const home = { yaw: -.39, pitch: .34 };
const steps = 12;

export function Computer() {
  const screen = useRef<HTMLCanvasElement>(null);
  const model = useRef({ ...home, progress: steps, face: 0, blink: false });
  const pointer = useRef<{id:number; x:number; y:number; moved:boolean; yaw:number; pitch:number} | null>(null);
  const paint = useRef(() => {});
  const [booting, setBooting] = useState(false);
  const [face, setFace] = useState(0);
  const [enabled, setEnabled] = useState(false);

  function power(on:boolean) {
    const animated = on && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    Object.assign(model.current, home, {progress:animated?0:steps, face:0, blink:false});
    setBooting(animated);
    setFace(0);
    paint.current();
  }

  useEffect(() => {
    const canvas = screen.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const draw = createRenderer();
    const frame = ctx.createImageData(W,H);
    let pending = 0;
    function update() {
      pending = 0;
      const {yaw,pitch,face,progress,blink} = model.current;
      frame.data.set(draw(yaw,pitch,face,progress/steps,blink));
      ctx!.putImageData(frame,0,0);
    }
    paint.current = () => {if (!pending) pending = requestAnimationFrame(update)};
    update();
    setEnabled(true);
    try {
      if (!location.hash && !sessionStorage.getItem("adam-boot")) {
        sessionStorage.setItem("adam-boot","1");
        power(true);
      }
    } catch { /* The power button works without storage. */ }
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduce = () => { if(motion.matches) power(false); };
    motion.addEventListener("change",reduce);
    let timeout = 0;
    const blink = window.setInterval(() => {
      if (motion.matches || document.hidden || canvas.getBoundingClientRect().bottom<0 || model.current.progress<steps) return;
      model.current.blink=true;
      paint.current();
      timeout=window.setTimeout(()=>{model.current.blink=false; paint.current()},145);
    },5100);
    return () => {
      motion.removeEventListener("change",reduce);
      window.clearTimeout(timeout);
      window.clearInterval(blink);
      cancelAnimationFrame(pending);
    };
  }, []);

  useEffect(()=>{
    if(!booting)return;
    const skip = (e:KeyboardEvent) => { if(e.key==="Escape")power(false); };
    document.addEventListener("keydown",skip);
    const id=window.setInterval(()=>{
      if(++model.current.progress>=steps)setBooting(false);
      paint.current();
    },145);
    return ()=>{window.clearInterval(id); document.removeEventListener("keydown",skip)};
  },[booting]);

  function react(){
    if(booting){power(false);return}
    model.current.face=(model.current.face+1)%3;
    setFace(model.current.face);
    paint.current();
  }
  function rotate(yaw:number,pitch:number) {
    model.current.yaw=yaw;
    model.current.pitch=Math.max(.14,Math.min(.46,pitch));
    paint.current();
  }
  return <div className="desk">
    <button type="button" className="machine" disabled={!enabled}
      aria-label="Rotate with arrow keys, Home to center, Enter to change the computer face"
      onPointerDown={e=>{
        if(!e.isPrimary || e.button!==0)return;
        const {yaw,pitch}=model.current;
        pointer.current={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,yaw,pitch};
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={e=>{
        const p=pointer.current;
        if(!p || !e.buttons || p.id!==e.pointerId || !e.currentTarget.hasPointerCapture(e.pointerId))return;
        const dx=e.clientX-p.x,dy=e.clientY-p.y;
        if(!p.moved && Math.hypot(dx,dy)<6)return;
        p.moved=true;
        rotate(p.yaw+dx*5/e.currentTarget.clientWidth,p.pitch-dy*.004);
      }}
      onPointerCancel={()=>{pointer.current=null}}
      onClick={e=>{if(!e.detail || !pointer.current?.moved)react();pointer.current=null}}
      onKeyDown={e=>{
        const {yaw,pitch}=model.current;
        switch(e.key){
          case "ArrowLeft": rotate(yaw-.28,pitch);break;
          case "ArrowRight": rotate(yaw+.28,pitch);break;
          case "ArrowUp": rotate(yaw,pitch+.06);break;
          case "ArrowDown": rotate(yaw,pitch-.06);break;
          case "Home": rotate(home.yaw,home.pitch);break;
          default:return;
        }
        e.preventDefault();
      }}>
      <img hidden={enabled} src="/computer.png" width={W} height={H} alt="Pixel art workstation with a smiling CRT, plant and coffee" fetchPriority="high"/>
      <canvas hidden={!enabled} width={W} height={H} ref={screen} aria-hidden="true"/>
      <span className="spark" aria-hidden="true"/>
      <span className="spark second" aria-hidden="true"/>
    </button>
    {enabled && <div className="powerbar">
      <span aria-live="polite">{booting?"Starting AdamOS…":face===1?"♥  +1 life":face===2?"Meow!":"↔ Drag to rotate"}</span>
      <button onClick={()=>power(!booting)}>
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M10 1v9M6 4a7.5 7.5 0 1 0 8 0"/></svg>
        {booting?"Skip intro":"Boot up"}
      </button>
    </div>}
  </div>
}
