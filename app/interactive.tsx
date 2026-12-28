"use client";

import { useEffect, useRef, useState } from "react";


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
