import { Clock } from "./interactive";
import { Computer } from "./computer";
import { Header, Footer, Socials, DownloadCV, email } from "./site";
import { projects } from "./projects";

export default function Home() {
  return (
    <div className="wrap" id="top">
      <a className="skip" href="#main">Skip to content</a>
      <Header/>
      <main id="main">
        <section aria-labelledby="name" className="intro">
          <div className="bio">
            <Clock/>
            <h1 id="name">Adam Arif<span>.</span></h1>
            <p>I’m a <strong>software engineering student</strong> at UDST. I build support tools, make games for friends, and tinker with Linux.</p>
            <div className="actions">
              <a className="primary" href="#work">View projects
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 3v17m-7-7 7 7 7-7"/></svg>
              </a>
              <DownloadCV/>
            </div>
            <div className="connect">
              <a href={"mailto:" + email}>{email} ↗</a>
              <Socials/>
            </div>
          </div>
          <Computer/>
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
          <div className="projects">
            {projects.map(project => <article key={project.slug}>
              <a className={"project-open "+project.kind} href={"/work/"+project.slug}>
                <span className="cover" aria-hidden="true">
                  {project.kind==="james" && <>
                    <img loading="lazy" decoding="async" src="/jamesalgo.svg" width="208" height="116" alt=""/>
                    <span className="wordmark">James<span>Algo</span></span>
                  </>}
                  {project.kind==="admin" && <img loading="lazy" decoding="async" src="/admin.svg" width="208" height="116" alt=""/>}
                  {project.kind==="trio" && <>
                    <span className="trio-logo">TRIO<span>+</span></span>
                    <img loading="lazy" decoding="async" src="/trio-home.webp" width="402" height="874" alt=""/>
                  </>}
                  {project.kind==="linux" && <img loading="lazy" decoding="async" src="/desktop-preview.webp" width="768" height="432" alt=""/>}
                </span>
                <span className="project-title">{project.title}<span>{project.action} ↗</span></span>
              </a>
              <p>{project.summary}</p>
              <div className="tech">{project.tech}</div>
            </article>)}
          </div>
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
              <p>For <strong>TRIO+</strong>, I wanted a group of friends to be able to play with just one phone. The tricky part was keeping each person’s answer hidden while the phone changed hands.</p>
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
      <Footer/>
    </div>
  );
}
