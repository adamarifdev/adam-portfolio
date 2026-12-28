import { ThemeSwitch } from "./interactive";

const github = "https://github.com/adamarifdev";
const linkedin = "https://www.linkedin.com/in/adamarifdev/";
export const email = "adamarif2805@gmail.com";

function GithubIcon() {
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.09c-3.11.67-3.76-1.32-3.76-1.32-.51-1.29-1.24-1.63-1.24-1.63-1.02-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.25.93.1-.73.39-1.22.71-1.5-2.48-.28-5.1-1.24-5.1-5.53 0-1.22.44-2.23 1.15-3.01-.11-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.07-1.15 3.07-1.15.62 1.54.23 2.68.12 2.96.72.78 1.15 1.79 1.15 3.01 0 4.3-2.62 5.25-5.12 5.52.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>;
}

function Logo() {
  return <a href="/" aria-label="Adam Arif home" className="logo">
    <svg width="56" height="30" viewBox="0 0 48 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M0 23V8h3V5h3V2h6v3h3v3h3v15h-6v-6H6v6zm6-11h6V8H6zm15 11V8h3V5h3V2h6v3h3v3h3v15h-6v-6h-6v6zm6-11h6V8h-6z"/>
      <path fill="var(--orange)" d="M42 17h6v6h-6z"/>
    </svg>
  </a>;
}

export function Socials() {
  return <div className="socials">
    <a aria-label="GitHub profile" href={github} title="GitHub"><GithubIcon/></a>
    <a aria-label="LinkedIn profile" href={linkedin} title="LinkedIn">
      <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zm1.5 9H7v11.5H3.5zm1.75-5.8a2.07 2.07 0 1 0 0 4.14 2.07 2.07 0 0 0 0-4.14zM9.5 9v11.5H13v-5.7c0-1.7.49-2.95 2.2-2.95 1.74 0 1.84 1.51 1.84 3.04v5.61h3.5v-6.32c0-3.15-.7-5.47-4.13-5.47-1.69 0-2.91.94-3.52 1.94V9z"/>
      </svg>
    </a>
  </div>;
}

export function DownloadCV(){
  return <a className="cv" href="/Adam-Arif-CV.pdf" download>Download CV
    <svg width="17" height="17" viewBox="0 0 18 18" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.8"><path d="M9 1v11m-4-4 4 4 4-4M2 12v4h14v-4"/></svg>
  </a>;
}

export function Header(){
  return (
      <header>
        <Logo/>
        <nav aria-label="Main navigation">
          <a href="/#work">Projects</a>
          <a href="/#about">About</a>
          <a href="/#contact">Contact</a>
        </nav>
        <ThemeSwitch/>
      </header>
  );
}

export function Footer(){
  return (
      <footer>
        <span>© {new Date().getFullYear()} Adam Arif</span>
        <a href={github + "/adam-portfolio"}>Site source ↗</a>
        <Socials/>
        <a href="#top">Back to top ↑</a>
      </footer>
  );
}
