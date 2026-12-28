import { notFound } from "next/navigation";
import { Header, Footer, email } from "../../site";
import { projects } from "../../projects";
import { AdminPreview, LinuxGallery, TrioPreview } from "../../project-previews";
import { Delivery, MindReader, Tiling } from "../../demos";

type Props = {params: Promise<{slug:string}>};
export function generateStaticParams() {
  return projects.map(({slug})=>({slug}));
}
async function findProject(params:Props["params"]){
  const {slug}=await params;
  return projects.find(p=>p.slug===slug) ?? notFound();
}
export async function generateMetadata({params}:Props){
  const p=await findProject(params);
  const title=p.title+" — Adam Arif";
  return {title,description:p.summary,openGraph:{title,description:p.summary}};
}

export default async function Study({params}:Props) {
  const p=await findProject(params);
  const next=projects[(projects.indexOf(p)+1)%projects.length];
  return <div className="wrap" id="top">
    <a className="skip" href="#main">Skip to content</a>
    <Header/>
    <main id="main" className={"study study-"+p.kind}>
      <a className="back" href="/#work">← All projects</a>
      <div className="tech">{p.label}</div>
      <h1>{p.title}<span>.</span></h1>
      <p className="lede">{p.summary}</p>
      <div className="tech">{p.tech}</div>
      <div className="case-layout">
        <section className="demo" aria-label={p.demo}>
          <h2>{p.demo}</h2>
          {p.kind==="james" && <Delivery/>}
          {p.kind==="admin" && <AdminPreview/>}
          {p.kind==="linux" && <Tiling/>}
          {p.kind==="trio" && <MindReader/>}
        </section>
        <section className="story">
          <h2>{p.heading}</h2>
          {p.story.map(([title,body])=><div key={title}><h3>{title}</h3><p>{body}</p></div>)}
          {p.kind==="james" && <a className="source" href="https://jamesalgo.com">Visit JamesAlgo ↗</a>}
        </section>
      </div>
      {p.kind==="trio" && <section className="screens"><h2>Inside TRIO+</h2><TrioPreview/></section>}
      {p.kind==="linux" && <section className="screens"><h2>My desktop</h2><LinuxGallery/></section>}
      <div className="case-links">
        <a href={"mailto:"+email+"?subject="+encodeURIComponent(p.title)}>Email me ↗</a>
        <a href={"/work/"+next.slug}>Next · {next.title} →</a>
      </div>
    </main>
    <Footer/>
  </div>;
}
