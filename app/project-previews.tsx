"use client";

import { useRef, useState } from "react";

const inbox = [
  { name: "Nora", message: "How do I join?", answered: false },
  { name: "Leo", message: "What time does it start?", answered: false },
  { name: "Ari", message: "how do i join", answered: false },
  { name: "Sam", message: "How do I join?", answered: true },
];

const templates = [
  { label: "Joining", message: "I can help you join. Have you already created an account?" },
  { label: "Schedule", message: "The next session starts at 6 pm Doha time." },
];

const normalize = (text: string) => text.trim().toLowerCase().replace(/[!?.,]+$/, "");

export function AdminPreview() {
  const [selected, setSelected] = useState([0]);
  const [template, setTemplate] = useState(0);
  const [matched, setMatched] = useState(false);

  function select(index: number) {
    setSelected([index]);
    setMatched(false);
    setTemplate(index === 1 ? 1 : 0);
  }

  function matchLatest() {
    const key = normalize(inbox[selected[0]].message);
    setSelected(inbox.flatMap((chat, i) =>
      !chat.answered && normalize(chat.message) === key ? [i] : []
    ));
    setMatched(true);
  }

  return <div className="inbox">
    <div className="tech">Interactive demo · Fictional messages</div>
    <p>I built this tool to answer repeated questions without messaging someone twice. Select a chat, then find others with the same unanswered question.</p>
    <div className="threads" role="group" aria-label="Sample conversations">
      {inbox.map((chat, i) => <button key={chat.name} disabled={chat.answered}
        aria-pressed={selected.includes(i)} onClick={() => select(i)}>
        <span className="avatar" aria-hidden="true">{chat.name[0]}</span>
        <span><b>{chat.name}</b><span>{chat.message}</span></span>
        <span aria-hidden={!chat.answered}>{chat.answered ? "Replied" : selected.includes(i) ? "✓" : ""}</span>
      </button>)}
    </div>
    <div className="match-controls">
      <button className="primary" onClick={matchLatest}>Select same message</button>
      <button className="reset" onClick={() => select(0)}>Reset</button>
    </div>
    <div className="result" role="status">
      {matched && (selected.length > 1 ? "2 matches. Sam already has a reply." : "No other unanswered matches.")}
    </div>
    <div className="draft">
      <label>Reply template
        <select value={template} onChange={e => setTemplate(Number(e.target.value))}>
          {templates.map((t,i) => <option key={t.label} value={i}>{t.label}</option>)}
        </select>
      </label>
      <div aria-live="polite">
        <b>To {selected.map(i => inbox[i].name).join(" and ")}</b>
        <p>{templates[template].message}</p>
      </div>
    </div>
    <small>Preview only. Nothing is sent or stored.</small>
  </div>;
}

// Keep vertical scrolling and pinch zoom native. A swipe must not open the link.
export function Screenshot({ className, file, alt, width, height, onSwipe }: {
  className: string; file: string; alt: string; width: number; height: number;
  onSwipe: (step: number) => void;
}) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  return <a className={className + " screenshot"} href={file} target="_blank" rel="noopener noreferrer"
    aria-label={"Open full size in a new tab. " + alt}
    onPointerDown={e => {
      swiped.current = false;
      start.current = e.isPrimary && e.pointerType === "touch" ? { x: e.clientX, y: e.clientY } : null;
    }}
    onPointerCancel={() => { start.current = null; }}
    onPointerUp={e => {
      if (!start.current) return;
      const dx = e.clientX - start.current.x;
      const dy = e.clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) < 40 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
      swiped.current = true;
      onSwipe(dx < 0 ? 1 : -1);
    }}
    onClick={e => { if (swiped.current && e.detail > 0) e.preventDefault(); }}>
    <img src={file} alt={alt} width={width} height={height} decoding="async"/>
    <span className="gesture-tip" aria-hidden="true">Swipe to browse · Tap to enlarge</span>
  </a>;
}

const screens = [
  {
    name: "Home", file: "/trio-home.webp",
    alt: "TRIO+ home screen with five games and a shared leaderboard",
    caption: "Pick a game from the home screen. All five modes share one leaderboard, so the group can keep score across games."
  },
  {
    name: "Setup", file: "/trio-setup.webp",
    alt: "Mind Reader setup with three friends and all five categories selected",
    caption: "In Mind Reader, the group chooses players and categories. One person picks an answer in secret, then passes the phone around for everyone else to guess."
  },
  {
    name: "Reveal", file: "/trio-reveal.webp",
    alt: "Mind Reader results showing both players correctly guessed Concert",
    caption: "Once everyone has guessed, the game reveals the answer. Here, both friends guessed “Concert” and earned a point before the next player took the hot seat."
  }
];

export function TrioPreview() {
  const [index, setIndex] = useState(0);
  const screen = screens[index];
  return <div className="trio-preview">
    <div className="trio-controls">
      <div className="tech">TRIO+ v7 · Game screens</div>
      <div className="choices" role="group" aria-label="TRIO+ screens">
        {screens.map((s,i) => <button key={s.name} aria-pressed={i === index}
          onClick={() => setIndex(i)}>{s.name}</button>)}
      </div>
    </div>
    <Screenshot className="trio-screen" file={screen.file} alt={screen.alt} width={402} height={874}
      onSwipe={step => setIndex(i => (i + step + screens.length) % screens.length)}/>
    <div className="trio-caption">
      <p aria-live="polite">{screen.caption}</p>
      <a className="source" href={screen.file} target="_blank" rel="noopener noreferrer">Full size ↗</a>
    </div>
  </div>;
}

export function LinuxGallery() {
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
