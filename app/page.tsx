import { Clock, ThemeSwitch, Desktop, Projects } from "./interactive";

const github = "https://github.com/adamarifdev";
const linkedin = "https://www.linkedin.com/in/adamarifdev/";
const email = "adamarif2805@gmail.com";

function GithubIcon() {
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.09c-3.11.67-3.76-1.32-3.76-1.32-.51-1.29-1.24-1.63-1.24-1.63-1.02-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.25.93.1-.73.39-1.22.71-1.5-2.48-.28-5.1-1.24-5.1-5.53 0-1.22.44-2.23 1.15-3.01-.11-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.07-1.15 3.07-1.15.62 1.54.23 2.68.12 2.96.72.78 1.15 1.79 1.15 3.01 0 4.3-2.62 5.25-5.12 5.52.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>;
}

function Logo() {
  return <a href="#top" aria-label="Adam Arif home" className="logo">
    <svg width="56" height="30" viewBox="0 0 48 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M0 23V8h3V5h3V2h6v3h3v3h3v15h-6v-6H6v6zm6-11h6V8H6zm15 11V8h3V5h3V2h6v3h3v3h3v15h-6v-6h-6v6zm6-11h6V8h-6z"/>
      <path fill="var(--orange)" d="M42 17h6v6h-6z"/>
    </svg>
  </a>;
}

function Socials() {
  return <div className="socials">
    <a aria-label="GitHub profile" href={github} title="GitHub"><GithubIcon/></a>
    <a aria-label="LinkedIn profile" href={linkedin} title="LinkedIn">
      <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zm1.5 9H7v11.5H3.5zm1.75-5.8a2.07 2.07 0 1 0 0 4.14 2.07 2.07 0 0 0 0-4.14zM9.5 9v11.5H13v-5.7c0-1.7.49-2.95 2.2-2.95 1.74 0 1.84 1.51 1.84 3.04v5.61h3.5v-6.32c0-3.15-.7-5.47-4.13-5.47-1.69 0-2.91.94-3.52 1.94V9z"/>
      </svg>
    </a>
  </div>;
}

export default function Home() {
  return (
    <div className="wrap" id="top">
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <Logo/>
        <nav aria-label="Main navigation">
          <a href="#work">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <ThemeSwitch/>
      </header>
      <main id="main">
        <section aria-labelledby="name" className="intro">
          <div className="bio">
            <Clock/>
            <h1 id="name">Adam Arif<span>.</span></h1>
            <p>I’m a <strong>software engineering student</strong> at UDST. I build web apps, make games, and tinker with Linux.</p>
            <div className="actions">
              <a className="primary" href="#work">View projects
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 3v17m-7-7 7 7 7-7"/></svg>
              </a>
              <Socials/>
            </div>
          </div>
          <Desktop/>
        </section>
        <section id="work" aria-labelledby="work-title">
          <h2 id="work-title">
            <svg aria-hidden="true" width="31" height="27" viewBox="0 0 16 14">
              <path fill="currentColor" d="M0 1h6v1h1v1h8v2h1v3h-1v3h-1v2H0z"/>
              <path fill="#ff843c" d="M1 2h4v1h1v1h8v1H3v2H2v3H1z"/>
              <path fill="#ff6b24" d="M4 6h11v2h-1v2h-1v2H2v-2h1V8h1z"/>
              <path fill="#ffb86e" d="M4 6h11v1H4z"/>
            </svg>
            Selected projects
          </h2>
          <Projects/>
        </section>
        <section id="about" aria-labelledby="about-title" className="about">
          <h2 id="about-title">
            <svg width="27" height="27" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <path d="M4 0h6v1h1v5h-1v1H4V6H3V1h1zM2 8h10v1h1v2h1v3H0v-3h1V9h1z"/>
              <path fill="var(--orange)" d="M3 9h8v1h1v2h1v1H1v-1h1v-2h1z"/>
            </svg>
            About me
          </h2>
          <div className="details">
            <div>
              <p>I’m studying for a bachelor’s degree in software engineering at the University of Doha for Science and Technology. I’m especially interested in full-stack web development and automation.</p>
              <p>I built <strong>TRIO+</strong>, a party game that friends can play on their phones in a browser. On my own computer, I like keeping my hands on the keyboard, which explains the Linux setup above.</p>
            </div>
            <dl>
              <dt>Languages</dt><dd>TypeScript, JavaScript, Java, Python, SQL</dd>
              <dt>Web</dt><dd>React, Next.js, Node.js, Express</dd>
              <dt>Data</dt><dd>PostgreSQL, MongoDB, Supabase</dd>
              <dt>Tools</dt><dd>Git, Linux, Vercel</dd>
            </dl>
          </div>
        </section>
        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div><h2 id="contact-title">Get in touch</h2>
          <p>I’m looking for a software engineering internship.</p></div>
          <a href={"mailto:" + email}>{email} <span aria-hidden="true">↗</span></a>
        </section>
      </main>
      <footer>
        <span>© {new Date().getFullYear()} Adam Arif</span>
        <a href={github + "/adam-portfolio"}>Site source ↗</a>
        <Socials/>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
