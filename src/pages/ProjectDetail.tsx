import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, GitFork as Github, Maximize2, ExternalLink } from "lucide-react";
import { projects } from "../data/projects";
import { EngineeringDetails } from "../components/EngineeringDetails";
import { ImageDialog } from "../components/ImageDialog";
const evaluation = [["Fully correct answers",70,40],["Valid JSON output",80,100],["Expected page cited",90,100],["Only expected pages cited",40,100]] as const;
export default function ProjectDetail(){
  const {slug}=useParams();
  const p=projects.find(x=>x.slug===slug);
  const [preview,setPreview]=useState<{image:string;title:string}|null>(null);
  useEffect(()=>{
    document.title=p?p.title+" | Youssef Ashry":"Project not found | Youssef Ashry";setPreview(null);
    const set=(selector:string,value:string)=>document.querySelector(selector)?.setAttribute("content",value);
    if(p){set('meta[name="description"]',p.description);set('meta[property="og:title"]',document.title);set('meta[property="og:description"]',p.description);set('meta[property="og:image"]',location.origin+p.image);set('meta[property="og:url"]',location.origin+"/projects/"+p.slug);document.querySelector('link[rel="canonical"]')?.setAttribute("href",location.origin+"/projects/"+p.slug)}
  },[p]);
  if(!p)return <main className="container notfound" id="main-content"><h1>Project not found.</h1><Link className="button primary" to="/#projects">Return to projects</Link></main>;
  return <main className="container project-page" id="main-content">
    <Link className="back text-link" to="/#projects"><ArrowLeft size={18}/> All projects</Link>
    <div className="detail-heading"><div><div className="project-meta"><span className="eyebrow">{p.category}</span><span className="status">{p.status||p.year}</span></div><h1>{p.title}</h1><p>{p.longDescription}</p></div><div className="actions detail-actions">{p.github&&<a className="button" href={p.github} target="_blank" rel="noreferrer"><Github size={18}/> Source code <ArrowUpRight size={16}/></a>}{p.demo&&<a className="button primary" href={p.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={18}/></a>}</div></div>
    <button className="detail-image" onClick={()=>setPreview({image:p.image,title:p.title+" preview"})} aria-label="Enlarge project screenshot"><img src={p.image} alt={p.title+" application screenshot"}/><span><Maximize2 size={20}/></span></button>
    <div className="detail-grid"><aside className="project-sidebar"><h2>Project details</h2><dl><dt>Role</dt><dd>{p.role}</dd><dt>Year</dt><dd>{p.year}</dd><dt>Status</dt><dd>{p.status||"Project"}</dd>{p.team&&<><dt>Team</dt><dd>{p.team}</dd></>}</dl><h3>Technology stack</h3><div className="tags">{p.technologies.map(t=><span key={t}>{t}</span>)}</div></aside>
    <article className="case-study"><h2>Problem & approach</h2><p>{p.problem||p.description}</p>{p.solution&&<p>{p.solution}</p>}<EngineeringDetails slug={p.slug}/>{p.contributions&&<><h2>My contributions</h2><ul>{p.contributions.map(c=><li key={c}>{c}</li>)}</ul></>}<h2>Implemented features</h2><div className="feature-grid">{p.features.map(f=><div key={f}>{f}</div>)}</div>
    {p.gallery&&<><h2>Project visuals</h2><div className="gallery">{p.gallery.map(g=><figure key={g.image}><button onClick={()=>setPreview({image:g.image,title:g.caption})} aria-label={"Enlarge "+g.caption}><img src={g.image} alt={g.caption} loading="lazy"/><Maximize2 size={20}/></button><figcaption>{g.caption}</figcaption></figure>)}</div></>}
    {p.evaluation&&<><h2>Model evaluation</h2><p>Ten unseen questions, identical retrieval and generation settings. The results are limited to this evaluation and are not a general Mistral benchmark.</p><div className="eval-table"><table><thead><tr><th>Metric</th><th>Base + RAG</th><th>Fine-tuned + RAG</th></tr></thead><tbody>{evaluation.map(([m,b,f])=><tr key={m}><th scope="row">{m}</th><td>{b}%</td><td>{f}%</td></tr>)}</tbody></table></div><p className="callout">Fine-tuning improved structured output and citation precision, but the base model achieved more fully correct answers.</p></>}
    {p.learnings&&<><h2>Lessons learned</h2><ul>{p.learnings.map(l=><li key={l}>{l}</li>)}</ul></>}{p.slug==="basira"&&<p className="callout">Development is ongoing. Production deployment, full operational readiness and mobile frontend ownership are not claimed.</p>}</article></div>
    <div className="detail-bottom"><Link className="button" to="/#projects"><ArrowLeft size={18}/> Back to all projects</Link>{projects[projects.indexOf(p)+1]&&<Link className="text-link" to={"/projects/"+projects[projects.indexOf(p)+1].slug}>Next project <ArrowUpRight size={18}/></Link>}</div>{preview&&<ImageDialog {...preview} onClose={()=>setPreview(null)}/>}
  </main>;
}
