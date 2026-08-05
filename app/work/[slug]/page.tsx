import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "../../SiteHeader";
import { getProject, projects } from "../../project-data";
import ProcessStory from "./ProcessStory";

export function generateStaticParams(){ return projects.map(({slug})=>({slug})); }
export default async function ProjectPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const p=getProject(slug); if(!p) notFound();
 const index=projects.findIndex(project=>project.slug===slug); const next=projects[(index+1)%projects.length];
 return <main className="case"><SiteHeader close/>
 <section className="case-hero shell reveal is-visible">
  <div className="case-meta"><span>{p.no} / Selected work</span><span>{p.type}</span><span>{p.year}</span></div>
  <div className="case-intro"><div className="case-title"><h1>{p.slug === "rocks-and-deepspace" ? <><span>Rocks &amp;</span><span>Deepspace</span></> : p.title}</h1><p>{p.description}</p></div><figure className="case-cover"><img src={p.image} alt={`${p.title} project preview`}/><figcaption>{p.type} · {p.year}</figcaption></figure></div>
 </section>
 <section className="case-overview shell reveal"><div><p className="eyebrow">Overview</p><h2>Designed with curiosity<br/>and clear intention.</h2></div><div><dl><dt>My role</dt><dd>{p.role}</dd><dt>Tools</dt><dd>{p.tools.join(" · ")}</dd></dl><ul>{p.highlights.map(x=><li key={x}>{x}</li>)}</ul>{p.links&&<div className="case-links">{p.links.map(l=><a href={l.href} target="_blank" rel="noreferrer" key={l.label}>{l.label} ↗</a>)}</div>}</div></section>
 <section className="process shell"><div className="section-head compact"><p>Design process</p><h2>From thought<br/>to experience.</h2><span>({String(p.process.length).padStart(2,"0")})</span></div><ProcessStory steps={p.process}/></section>
 <section className="next-project"><Link className="next-card shell" href={`/work/${next.slug}`}><div><p>Continue exploring</p><span>Next project · {next.no}</span></div><h2>{next.title}</h2><b aria-hidden="true">↗</b></Link></section></main>
}
