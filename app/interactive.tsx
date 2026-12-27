"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AdminPreview, Screenshot, TrioPreview } from "./project-previews";

export function Clock() {
  const clock = useRef<HTMLTimeElement>(null);
  const [time, setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Qatar", hour: "2-digit", minute: "2-digit", second: "2-digit"
    });
    const tick = () => setTime(formatter.format(new Date()));
    let timer: number | undefined;
    let visible = true;
    function sync() {
      window.clearInterval(timer);
      if (visible && !document.hidden) {
        tick();
        timer = window.setInterval(tick, 1000);
      }
    }
    sync();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    if (clock.current) observer.observe(clock.current);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.clearInterval(timer);
    };
  }, []);
  return <div className="location">
    <svg width="16" height="19" viewBox="0 0 12 14" fill="var(--orange)" aria-hidden="true">
      <path fillRule="evenodd" d="M3 0h6v1h2v2h1v5h-2v2H9v1H8v2H7v1H5v-1H4v-2H3v-1H2V8H0V3h1V1h2zM4 3v4h4V3z"/>
    </svg>
    Doha, Qatar <span>/</span> <time ref={clock}>{time}</time>
  </div>;
}

export function ThemeSwitch() {
  return <button className="switch" aria-label="Toggle light and dark mode" title="Switch theme" onClick={() => {
    const root = document.documentElement;
    // Enable transitions only after the first intentional switch.
    root.classList.add("theme-motion");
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
  trigger: ReactNode; title: string; children: ReactNode; label: string; kind: "linux" | "james" | "admin" | "trio";
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);
  return <>
    <button className={"project-open " + kind} aria-label={label} aria-haspopup="dialog"
      onClick={() => {
        setLoaded(true);
        modal.current?.showModal();
        modal.current?.scrollTo(0, 0);
      }}>
      {trigger}
    </button>
    <dialog ref={modal} className={kind === "linux" ? "gallery" : kind === "trio" ? "trio-dialog" : "overview"} aria-label={title}
      onClose={() => setLoaded(false)}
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
  const [heart, setHeart] = useState(false);
  return <button type="button" className="desk" aria-label="Show a pixel heart on the computer"
    aria-pressed={heart} onClick={() => setHeart(value => !value)}>
      <img src="/desk.png" alt="" width="180" height="128" fetchPriority="high"/>
      <svg viewBox="0 0 180 128" aria-hidden="true" shapeRendering="crispEdges">
        {heart ? <path fill="#ff782e" transform="matrix(1 .1 0 1 66 27)"
          d="M3 3h8v3h4V3h8v3h3v8h-3v3h-3v3h-3v3h-3v2h-2v-2H9v-3H6v-3H3v-3H0V6h3z"/> :
        <g fill="#ff782e">
          <path className="eyes" d="M69 36h4v8h-4zM86 38h4v8h-4z"/>
          <path d="M66 47h4v3h3v2h6v1h6v-2h3v-2h4v3h-2v2h-3v2H76v-1h-6v-2h-2v-2h-2z"/>
        </g>}
        <g className="steam" fill="#ada495">
          <path d="M21 63v-5h2v-4h-2v-5h2v4h2v6h-2v4zM28 61v-4h2v-5h2v6h-2v3z"/>
        </g>
        <path fill="currentColor" d="M23 21h2v5h2v2h4v2h-4v2h-2v5h-2v-5h-2v-2h-4v-2h4v-2h2zM162 19h2v3h3v2h-3v3h-2v-3h-3v-2h3z"/>
        <path fill="var(--orange)" d="M145 8h2v4h2v2h4v2h-4v2h-2v4h-2v-4h-2v-2h-4v-2h4v-2h2zM10 45h2v3h3v2h-3v3h-2v-3H7v-2h3z"/>
      </svg>
  </button>;
}

function LinuxGallery() {
  const [terminals, setTerminals] = useState(true);
  return <>
    <Screenshot className="desktop-screen" file={terminals ? "/screenshot.webp" : "/screenshot2.webp"}
      alt={terminals ? "Four Kitty terminals tiled on Linux Mint" : "File manager, terminal and Firefox tiled on Linux Mint"}
      width={1440} height={810} onSwipe={() => setTerminals(value => !value)}/>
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
      <Modal title="JamesAlgo" kind="james" label="Read about JamesAlgo"
        trigger={<>
          <span className="cover" aria-hidden="true">
            <img loading="lazy" decoding="async" src="/jamesalgo.svg" width="208" height="116" alt=""/>
            <span className="wordmark">James<span>Algo</span></span>
          </span>
          <span className="project-title">JamesAlgo <span>Overview ↗</span></span>
        </>}>
        <div className="tech">Private project · XAU/USD</div>
        <p>JamesAlgo analyzes the price of gold in US dollars and uses AI to generate trading signals.</p>
        <p><strong>One signal across devices</strong></p>
        <p>A single engine publishes each signal. The web dashboard and push notifications share that result, so opening the app on another device doesn’t trigger a second analysis.</p>
        <p><strong>Testing signal delivery</strong></p>
        <p>One question I’ve worked on is whether a quoted price is still available when a signal reaches the user. I compare publication times with later price quotes in simulations, keeping those tests separate from live signals.</p>
        <div className="tech">Next.js · Supabase · Render · Vercel</div>
      </Modal>
      <p>An AI-powered platform that analyzes the gold market and generates XAU/USD trading signals.</p>
      <div className="tech">Next.js · Supabase · Render · Vercel</div>
    </article>
    <article>
      <Modal title="James Admin AI" kind="admin" label="Try the James Admin AI inbox demo"
        trigger={<>
          <span className="cover" aria-hidden="true">
            <img loading="lazy" decoding="async" src="/admin.svg" width="208" height="116" alt=""/>
          </span>
          <span className="project-title">James Admin AI <span>Try demo ↗</span></span>
        </>}>
        <AdminPreview/>
      </Modal>
      <p>A messaging dashboard that groups similar questions, previews saved replies, and helps prevent duplicate messages.</p>
      <div className="tech">Telegram · Supabase · Netlify</div>
    </article>
    <article>
      <Modal title="TRIO+" kind="trio" label="Explore TRIO+ game screens"
        trigger={<>
          <span className="cover" aria-hidden="true">
            <span className="trio-logo">TRIO<span>+</span></span>
            <img loading="lazy" decoding="async" src="/trio-home.webp" width="402" height="874" alt=""/>
          </span>
          <span className="project-title">TRIO+ <span>Game screens ↗</span></span>
        </>}>
        <TrioPreview/>
      </Modal>
      <p>A collection of party games for friends sharing one phone. Pass it around to make secret picks, guess answers, and keep score.</p>
      <div className="tech">Progressive web app · Game logic</div>
    </article>
    <article>
      <Modal title="bspwm dotfiles" kind="linux" label="Explore my Linux desktop and dotfiles"
        trigger={<>
          <span className="cover">
            <img loading="lazy" decoding="async" src="/desktop-preview.webp" width="768" height="432" alt="Four terminals tiled on my Linux Mint desktop"/>
          </span>
          <span className="project-title">bspwm dotfiles <span>Gallery ↗</span></span>
        </>}>
        <LinuxGallery/>
      </Modal>
      <p>My keyboard-driven Linux Mint desktop, with shortcuts for launching apps and switching windows.</p>
      <div className="tech">Shell · bspwm · Polybar · sxhkd</div>
    </article>
  </div>;
}
