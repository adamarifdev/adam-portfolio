"use client";
import { useState } from "react";

// Fictional ticks, in cents relative to publication. No market connection.
const deltas=[0,4,3,12,6,9,1,-6,-13,-9,-5];
export function Delivery(){
  const [delay,setDelay]=useState(3);
  const quote=(i:number)=>(2500+deltas[i]/100).toFixed(2);
  const y=(i:number)=>84-deltas[i]*4;
  const points=deltas.map((_,i)=>[16+i*36,y(i)].join(","));
  return <div className="replay">
    <p>A sample signal goes out at $2,500.00. Change the delay to see the quote when the phone receives it.</p>
    <div className="plot">
      <svg viewBox="0 0 392 180" aria-hidden="true">
        {[24,54,84,114,144].map(v=><path key={v} d={"M16 "+v+"h360"} stroke={v===84?"#8986ac":"#383752"} strokeDasharray={v===84?"5 5":"none"}/>)}
        <polyline fill="none" stroke="#74738e" strokeWidth="3" points={points.join(" ")}/>
        <polyline fill="none" stroke="#ffb549" strokeWidth="4" points={points.slice(0,delay+1).join(" ")}/>
        <path d={"M"+(16+36*delay)+" 16v132"} stroke="#ffb549" strokeDasharray="3 3"/>
        <circle cx={16+36*delay} cy={y(delay)} r="6" fill="#ffb549" stroke="#201e39" strokeWidth="2"/>
        {[0,5,10].map(t=><text x={16+t*36} key={t} y="170" textAnchor="middle" fill="#e7e2fb" fontFamily="monospace" fontSize="13">{t}s</text>)}
      </svg>
    </div>
    <label>Delivery delay <b>{delay} s</b>
      <input type="range" min="0" max="10" step="1" value={delay} onChange={e=>setDelay(+e.target.value)}/>
    </label>
    <output aria-live="polite">At delivery <strong>${quote(delay)}</strong> ({deltas[delay]>0?"+":""}{deltas[delay]}¢)</output>
    <small>Illustrative data only. This replay uses invented prices and sends no notifications.</small>
  </div>;
}

const options=["Concert","Beach","Cinema","Campsite"];
export function MindReader(){
  const [answers,setAnswers]=useState<string[]>([]);
  const [ready,setReady]=useState(false);
  const player=answers.length+1;
  const over=player===4;
  function reset(){setAnswers([]);setReady(false)}
  return <div>
    <p>Three friends, one phone. Player 1 picks a place. The others each get one guess and earn a point if they match.</p>
    <div className="party" aria-live="polite">
      {over ? <>
        <small>REVEAL</small>
        <h3>Player 1 chose {answers[0]}.</h3>
        {answers.slice(1).map((a,i)=><p key={i}>Player {i+2} · {a} <b>{a===answers[0]?"+1 point":"0 points"}</b></p>)}
        <button onClick={reset}>Play again</button>
      </> : ready ? <>
        <small>PLAYER {player} / 3</small>
        <h3>{player===1?"Where would you spend a day off?":"Where would Player 1 go?"}</h3>
        <div>{options.map(a=><button key={a} onClick={()=>{setAnswers([...answers,a]);setReady(false)}}>{a}</button>)}</div>
      </> : <>
        <small>TRIO+ / MIND READER</small>
        <h3>{player===1?"Player 1 goes first.":"Pass to Player "+player+"."}</h3>
        <p>{player===1?"Keep your choice secret.":"The last choice is hidden."}</p>
        <button onClick={()=>setReady(true)}>I’m Player {player}</button>
      </>}
    </div>
    {!over && <button className="reset" onClick={reset}>Restart round</button>}
  </div>;
}

const directions=[["H","←","left"],["J","↓","down"],["K","↑","up"],["L","→","right"]];
const windows=["~/code","~/logs","~/notes","~/music"];
export function Tiling(){
  const [active,setActive]=useState(0);
  function move(key:string){
    setActive(i=>key==="H"?i&2:key==="L"?i|1:key==="J"?i|2:i&1);
  }
  return <div tabIndex={0} role="group" aria-label="Terminal focus simulator" onKeyDown={e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    const k=e.key.toUpperCase();
    if(directions.some(([key])=>key===k)){e.preventDefault();move(k)}
  }}>
    <p>Tap a direction or focus this demo and press H, J, K or L. Watch the orange border move.</p>
    <div className="tiles" aria-hidden="true">{windows.map((w,i)=>
      <div key={w} className={i===active?"focused":""}>{w}<br/>$ {active===i?"█":""}</div>
    )}</div>
    <div className="choices">
      {directions.map(([key,arrow,label])=><button key={key} aria-label={key+" "+label} onClick={()=>move(key)}>{arrow} {key}</button>)}
    </div>
    <output aria-live="polite">Focused terminal <strong>{windows[active]}</strong></output>
  </div>;
}
