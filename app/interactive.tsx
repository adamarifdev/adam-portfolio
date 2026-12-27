"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PixelEditor } from "./pixel-editor";

export function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Qatar", hour: "2-digit", minute: "2-digit", second: "2-digit"
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  return <div className="location">
    <svg width="16" height="19" viewBox="0 0 12 14" fill="var(--orange)" aria-hidden="true">
      <path fillRule="evenodd" d="M3 0h6v1h2v2h1v5h-2v2H9v1H8v2H7v1H5v-1H4v-2H3v-1H2V8H0V3h1V1h2zM4 3v4h4V3z"/>
    </svg>
    Doha, Qatar <span>/</span> <time>{time}</time>
  </div>;
}

export function ThemeSwitch() {
  return <button className="switch" aria-label="Toggle light and dark mode" title="Switch theme" onClick={() => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("adam-theme", root.dataset.theme); } catch { /* Storage is optional. */ }
  }}>
    <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true">
      <path className="moon" d="M21 13A9.1 9.1 0 0 1 11 3a9.1 9.1 0 1 0 10 10Z"/>
      <g className="sun"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2m0-16-2 2M6 18l-2 2"/></g>
    </svg>
  </button>;
}

function Modal({ trigger, title, children, label, kind }: {
  trigger: ReactNode; title: string; children: ReactNode; label: string; kind: string;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);
  return <>
    <button className={kind} aria-label={label} aria-haspopup="dialog"
      onClick={() => { setLoaded(true); modal.current?.showModal(); }}>
      {trigger}
    </button>
    <dialog ref={modal} className={kind === "linux" ? "gallery" : "studio"} aria-label={title}
      onClick={e => { if (e.target === e.currentTarget) modal.current?.close(); }}>
      <div className="panel">
        <div className="dialog-head">
          <h3>{title}</h3>
          <button aria-label="Close" onClick={() => modal.current?.close()}>
            <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>
          </button>
        </div>
        {loaded && children}
      </div>
    </dialog>
  </>;
}

export function Desktop() {
  return <Modal title="Pixel Studio" label="Edit the computer’s smile in Pixel Studio" kind="desk"
    trigger={<>
      <img src="/desk.png" alt="" width="180" height="128" fetchPriority="high"/>
      <svg viewBox="0 0 180 128" aria-hidden="true" shapeRendering="crispEdges">
        <g fill="#ff782e">
          <path className="eyes" d="M69 36h4v8h-4zM86 38h4v8h-4z"/>
          <path d="M66 47h4v3h3v2h6v1h6v-2h3v-2h4v3h-2v2h-3v2H76v-1h-6v-2h-2v-2h-2z"/>
        </g>
        <g className="steam" fill="#ada495">
          <path d="M21 63v-5h2v-4h-2v-5h2v4h2v6h-2v4zM28 61v-4h2v-5h2v6h-2v3z"/>
        </g>
        <path fill="currentColor" d="M23 21h2v5h2v2h4v2h-4v2h-2v5h-2v-5h-2v-2h-4v-2h4v-2h2zM162 19h2v3h3v2h-3v3h-2v-3h-3v-2h3z"/>
        <path fill="var(--orange)" d="M145 8h2v4h2v2h4v2h-4v2h-2v4h-2v-4h-2v-2h-4v-2h4v-2h2zM10 45h2v3h3v2h-3v3h-2v-3H7v-2h3z"/>
      </svg>
      <span className="hint">Edit pixels ↗</span>
    </>}>
    <PixelEditor/>
  </Modal>;
}

function LinuxGallery() {
  const [terminals, setTerminals] = useState(true);
  return <>
    <img className="capture" src={terminals ? "/screenshot.webp" : "/screenshot2.webp"}
      alt={terminals ? "Four Kitty terminals tiled on Linux Mint" : "File manager, terminal and Firefox tiled on Linux Mint"}/>
    <div className="choices">
      <button aria-pressed={!terminals} onClick={() => setTerminals(false)}>Workspace</button>
      <button aria-pressed={terminals} onClick={() => setTerminals(true)}>Terminals</button>
    </div>
    <p>I use bspwm to tile windows, Polybar for the status bar, and sxhkd for keyboard shortcuts. On my setup, Super + Enter opens Kitty and Super + H, J, K or L moves focus between windows.</p>
    <a className="source" href="https://github.com/adamarifdev/dotfiles-bspwm">View dotfiles on GitHub ↗</a>
  </>;
}

export function Projects() {
  return <div className="projects">
    <article>
      <Modal title="Pixel Studio" kind="pixel" label="Open Pixel Studio and edit the landscape"
        trigger={<>
          <span className="cover">
            <img src="/sunset.png" width="208" height="116" alt="Pixel sunset over pine-covered mountains"/>
            <svg className="pointer" aria-hidden="true" viewBox="0 0 17 21">
              <path fill="white" stroke="#221c25" strokeWidth="1.5" d="M1 1v17l4.5-4 3 6 3.5-2-3.1-6h6.5Z"/>
            </svg>
            <span className="palette" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 15 15" fill="currentColor"><path d="M0 11v4h4l8-8-4-4zM9 2l4 4 2-2-4-4z"/></svg>
              {["#3d2a4c","#874861","#e06557","#ff9b58","#ffe89c"].map(color =>
                <i key={color} style={{background:color}}/>)}
            </span>
          </span>
          <span className="project-title">Pixel Studio <span>↗</span></span>
        </>}>
        <PixelEditor landscape/>
      </Modal>
      <p>A pixel art editor that runs in your browser. Draw on the landscape or start with a blank canvas.</p>
      <div className="tech">TypeScript · Canvas API · React</div>
    </article>
    <article>
      <Modal title="bspwm dotfiles" kind="linux" label="Explore my Linux desktop and dotfiles"
        trigger={<>
          <span className="cover">
            <img src="/screenshot.webp" width="1440" height="810" alt="Four terminals tiled on my Linux Mint desktop"/>
          </span>
          <span className="project-title">bspwm dotfiles <span>↗</span></span>
        </>}>
        <LinuxGallery/>
      </Modal>
      <p>My keyboard-driven Linux Mint desktop, with shortcuts for launching apps and switching windows.</p>
      <div className="tech">Shell · bspwm · Polybar · sxhkd</div>
    </article>
  </div>;
}
