const github = "https://github.com/adamarifdev";

const projects = [
  {
    number: "01", type: "PERSONAL WEBSITE", title: "Adam Portfolio",
    description: "A fast, responsive portfolio built around real projects, clear technical communication and accessible design.",
    tags: ["Next.js", "TypeScript", "CSS", "Vercel"],
    href: github + "/adam-portfolio", style: "portfolio"
  },
  {
    number: "02", type: "LINUX / CONFIGURATION", title: "bspwm dotfiles",
    description: "Personal configuration files for the bspwm window manager. An exploration of lightweight desktop environments and developer workflows.",
    tags: ["Linux", "bspwm", "Configuration"],
    href: github + "/dotfiles-bspwm", style: "terminal"
  }
];

const interests = [
  { n: "01", title: "Full-stack engineering", detail: "React, Next.js, TypeScript, Node.js and REST APIs" },
  { n: "02", title: "Data & infrastructure", detail: "PostgreSQL, MongoDB, Git and cloud deployment" },
  { n: "03", title: "Software fundamentals", detail: "Data structures, algorithms, systems design and operating systems" }
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{diagonal ? <path d="M7 17 17 7M7 7h10v10"/> : <path d="M4 12h15m-6-6 6 6-6 6"/>}</svg>;
}

function GithubIcon() {
  return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.09c-3.11.67-3.76-1.32-3.76-1.32-.51-1.29-1.24-1.63-1.24-1.63-1.02-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.25.93.1-.73.39-1.22.71-1.5-2.48-.28-5.1-1.24-5.1-5.53 0-1.22.44-2.23 1.15-3.01-.11-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.07-1.15 3.07-1.15.62 1.54.23 2.68.12 2.96.72.78 1.15 1.79 1.15 3.01 0 4.3-2.62 5.25-5.12 5.52.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>;
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="header wrap">
        <a className="brand" href="#top" aria-label="Adam Arif home"><span className="mark">a<span>.</span></span><span>adam<span className="muted">arif</span></span></a>
        <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
        <a className="nav-github" href={github} aria-label="Adam Arif on GitHub"><GithubIcon/><span>GitHub</span><Arrow diagonal/></a>
      </header>
      <main id="main" className="wrap">
        <section className="hero" id="top" aria-labelledby="intro">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> SOFTWARE ENGINEERING STUDENT</div>
            <h1 id="intro">Hi, I’m Adam<span className="accent">.</span><br/><span className="hero-sub">I build for the<br className="desktop-break"/> real world.</span></h1>
            <p>Software engineering student in Qatar with a focus on full-stack development, practical tools and building software that is useful, reliable and easy to use.</p>
            <div className="actions"><a className="btn primary" href="#work">Explore my work <Arrow/></a><a className="btn secondary" href={github}><GithubIcon/> GitHub profile</a></div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-top"><span><i/> <i/> <i/></span><span>adam.dev / workspace</span></div>
            <div className="art-code"><span className="comment">// a little about me</span><br/><span className="purple">const</span> developer = {"{"}<br/>  name: <span className="green">"Adam Arif"</span>,<br/>  focus: [<br/>    <span className="green">"Engineering"</span>,<br/>    <span className="green">"Building"</span>,<br/>    <span className="green">"Learning"</span><br/>  ],<br/>  curious: <span className="purple">true</span><br/>{"}"};<br/><br/><span className="comment">// always a work in progress</span><span className="cursor">▎</span></div>
            <div className="art-bottom"><span><span className="status-dot"/> ready to build</span><span>UTF-8 &nbsp; / &nbsp; TS</span></div>
          </div>
          <div className="hero-meta"><span>BASED IN QATAR</span><span className="meta-line"/><span>DEVELOPING SINCE UNIVERSITY</span></div>
        </section>
        <section className="section" id="work" aria-labelledby="work-title">
          <div className="section-heading"><div><p className="kicker"><span>01 /</span> SELECTED WORK</p><h2 id="work-title">Things I’m building<span className="accent">.</span></h2></div><a className="text-link" href={github}>View GitHub <Arrow diagonal/></a></div>
          <div className="project-grid">
            {projects.map((p) => <article className="project" key={p.title}>
              <div className={"project-art "+p.style} aria-hidden="true"><span className="art-index">PROJECT / {p.number}</span>
                {p.style === "portfolio" ? <div className="mock-site"><div className="mock-bar"><b>a.</b><span>WORK &nbsp; ABOUT</span></div><div className="mock-content"><span>HELLO, WORLD.</span><strong>Build.<br/>Learn.<br/>Repeat<span className="accent">.</span></strong><div className="mock-button"/></div></div> : <div className="mock-terminal"><div className="mock-bar"><span>● ● ●</span><span>~/.config/bspwm</span></div><div><span className="green">adam@linux</span> <span className="comment">~</span> $ ls<br/>bspwm/ &nbsp; sxhkd/<br/><span className="green">adam@linux</span> <span className="comment">~</span> $ <span className="cursor">▎</span></div></div>}
              </div>
              <div className="project-content"><span className="project-type">{p.type}</span><h3><a href={p.href}>{p.title} <Arrow diagonal/></a></h3><p>{p.description}</p><div className="tags">{p.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div>
            </article>)}
          </div>
        </section>
        <section className="section about" id="about" aria-labelledby="about-title">
          <div><p className="kicker"><span>02 /</span> ABOUT ME</p><h2 id="about-title">Learning by<br/>building<span className="accent">.</span></h2><p>I’m pursuing a bachelor’s degree in Software Engineering at the University of Doha for Science and Technology (UDST). I enjoy understanding how things work, solving problems and turning ideas into working applications.</p><p>I’m interested in software engineering internships and opportunities to grow as a developer.</p><div className="education"><span className="status-dot"/><div><strong>University of Doha for Science and Technology</strong><small>Bachelor’s degree · Software Engineering</small></div></div></div>
          <div className="skills"><p className="kicker">TECHNICAL FOCUS</p>{interests.map(i=><div className="skill" key={i.n}><span className="skill-no">{i.n}</span><div><h3>{i.title}</h3><p>{i.detail}</p></div></div>)}</div>
        </section>
        <section className="contact" id="contact" aria-labelledby="contact-title"><div><p className="kicker"><span>03 /</span> GET IN TOUCH</p><h2 id="contact-title">Let’s build<br/>something<span className="accent">.</span></h2><p>Interested in collaborating or discussing software engineering opportunities? Find me on GitHub.</p></div><a className="btn primary" href={github}><GithubIcon/> Connect on GitHub <Arrow diagonal/></a></section>
      </main>
      <footer className="footer wrap"><span>© {new Date().getFullYear()} Adam Arif</span><span>Designed for the web. Built with Next.js.</span><a href="#top">Back to top ↑</a></footer>
    </>
  );
}
