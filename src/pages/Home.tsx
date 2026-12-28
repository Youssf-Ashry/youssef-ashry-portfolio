import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { ArrowDownRight, ArrowUpRight, Download, GitFork as Github, Contact as Linkedin, Mail, MapPin, Phone, Code2, Database, Layers3, Server, GraduationCap, Award, ExternalLink, ChevronDown, Braces, Sparkles, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { personal } from "../data/personal";
import { projects } from "../data/projects";
import type { Project } from "../data/projects";
import { certificates, certificateImage, experience, skillGroups } from "../data/content";
import { Reveal } from "../components/Reveal";
import { ImageDialog } from "../components/ImageDialog";
export const Tags = ({items}: {items:readonly string[]}) => <div className="tags">{items.map(x=><span key={x}>{x}</span>)}</div>;
function SectionTitle({label,title,copy}: {label:string;title:string;copy?:string}) {
  return <Reveal className="section-title"><p className="eyebrow">{label}</p><h2>{title}</h2>{copy&&<p className="section-copy">{copy}</p>}</Reveal>;
}
function ProjectCard({project,secondary=false}: {project:Project;secondary?:boolean}) {
  return <Reveal className={"project-card"+(secondary?" secondary":"")}><Link className="project-visual" to={"/projects/"+project.slug} aria-label={"View "+project.title+" case study"}><img src={project.image} alt={project.title+" application preview"} loading="lazy" width="960" height="540"/><span className="visual-arrow"><ArrowUpRight/></span></Link><div className="project-card-body">
    <div className="project-meta"><span>{project.category}</span><span className={project.status==="In development"?"status ongoing":"status"}>{project.status||project.year}</span></div>
    <h3><Link to={"/projects/"+project.slug}>{project.title}</Link></h3><p>{project.description}</p><Tags items={project.technologies.slice(0,secondary?4:5)}/><Link className="text-link" to={"/projects/"+project.slug}>View case study <ArrowUpRight size={17}/></Link>
  </div></Reveal>;
}
const skillIcons=[Braces,Layers3,Server,Database,Database,Code2,Sparkles,Wrench];
export default function Home() {
  const [preview,setPreview]=useState<{image:string;title:string}|null>(null);
  const [moreCerts,setMoreCerts]=useState(false);
  const [mailOpened,setMailOpened]=useState(false);
  useEffect(()=>{document.title=personal.name+" | "+personal.title},[]);
  function contact(e:FormEvent<HTMLFormElement>) {e.preventDefault(); const f=new FormData(e.currentTarget);const subject=encodeURIComponent("Portfolio contact from "+f.get("name"));const body=encodeURIComponent(String(f.get("message"))+"\n\nReply to: "+f.get("email"));window.location.href="mailto:"+personal.email+"?subject="+subject+"&body="+body;setMailOpened(true);}
  return <main id="main-content">
    <section className="hero container" id="home">
      <Reveal className="hero-copy">
        <div className="availability"><span/> Available for software engineering opportunities</div>
        <h1>Youssef<br/><em>Ashry<span>.</span></em></h1>
        <h2>Junior Software Engineer <span className="role-divider">|</span> Full-Stack Developer</h2>
        <p className="hero-description">{personal.bio}</p>
        <div className="actions"><a className="button primary" href="#projects">View projects <ArrowDownRight size={20}/></a><a className="button" href={personal.cv} download>Download CV <Download size={18}/></a></div>
        <div className="hero-links"><a href={personal.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={14}/></a><a href={personal.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={14}/></a></div>
      </Reveal>
      <Reveal className="hero-portrait" delay={0.1}><div className="portrait-frame"><img src="/images/profile.webp" alt="Professional portrait of Youssef Ashry" width="900" height="900" fetchPriority="high"/><div className="portrait-caption"><div><strong>Youssef Ashry</strong><span>Computer Science · Class of 2027</span></div><MapPin size={21}/></div></div><div className="portrait-note"><span className="portrait-line"/><span>Cairo, Egypt</span></div></Reveal>
    </section>
    <div className="stack-strip"><div className="container stack-inner"><span>Core stack</span>{["TypeScript","Node.js","NestJS","React","Angular","PostgreSQL"].map(t=><strong key={t}>{t}</strong>)}</div></div>
    <section className="section container" id="projects">
      <SectionTitle label="Selected work" title="Featured projects" copy="End-to-end applications, with a focus on backend architecture, maintainability and practical engineering decisions."/>
      <div className="project-grid">{projects.filter(p=>p.featured).map(p=><ProjectCard key={p.slug} project={p}/>)}</div>
      <Reveal className="subsection-title"><h3>More projects</h3><p>Earlier work across frontend, backend and full-stack development.</p></Reveal>
      <div className="additional-grid">{projects.filter(p=>!p.featured).map(p=><ProjectCard key={p.slug} project={p} secondary/>)}</div>
    </section>
    <section className="section section-band" id="about"><div className="container about-grid">
      <SectionTitle label="About" title="Engineering software from the data model up."/>
      <Reveal className="about-main"><p className="large-copy">I'm a Computer Science student and Junior Software Engineer specializing in full-stack development, with hands-on experience building web applications, RESTful APIs and AI-integrated software.</p><p>My approach emphasizes application architecture, database design, problem-solving and clean, maintainable code. I continuously develop my technical skills to build reliable and practical end-to-end applications.</p><div className="about-focus">{[[Server,"Backend systems"],[Database,"Data & API design"],[Layers3,"Full-stack applications"]].map(([Icon,label])=>{const I=Icon as typeof Server;return <div key={String(label)}><I size={20}/><span>{String(label)}</span></div>})}</div></Reveal>
      <Reveal className="education-card" ><GraduationCap size={29}/><div id="education"><p className="eyebrow">Education</p><h3>El Shorouk Academy</h3><p>BSc in Computer & Information Sciences — Computer Science</p><span>Sep 2023 – Expected Jun 2027 · Cairo, Egypt</span></div></Reveal>
    </div></section>
    <section className="section container" id="skills"><SectionTitle label="Technical toolkit" title="Skills & technologies" copy="A practical stack across each application layer, from interfaces and APIs to persistence and AI integration."/><div className="skills-grid">{skillGroups.map(([group,items],index)=>{const Icon=skillIcons[index];return <Reveal className="skill-group" key={group}><Icon size={24}/><h3>{group}</h3><Tags items={items}/></Reveal>})}</div></section>
    <section className="section section-band" id="experience"><div className="container experience-layout"><SectionTitle label="Experience" title="Practical experience" copy="Training and internship work, from web development and team leadership to AI integration."/><div className="timeline">{experience.map(item=><Reveal className="timeline-item" key={item.role}><span className="timeline-date">{item.date}</span><div className="timeline-content"><h3>{item.role}</h3><p className="company">{item.org}</p><ul>{item.bullets.map(b=><li key={b}>{b}</li>)}</ul><Tags items={item.tech}/>{"project" in item&&<Link className="text-link" to={"/projects/"+item.project}>Related project <ArrowUpRight size={15}/></Link>}</div></Reveal>)}</div></div></section>
    <section className="section container" id="certificates"><SectionTitle label="Credentials" title="Certifications & training" copy="Verified course and training completion records, with original certificates available to view."/><div className="certificate-grid">{certificates.filter(c=>moreCerts||!c.secondary).map(c=><Reveal className="certificate" key={c.name}><button type="button" className="certificate-preview" aria-label={"Preview "+c.name} onClick={()=>setPreview({image:certificateImage(c),title:c.name})}><img src={certificateImage(c)} alt={c.name+" certificate"} loading="lazy"/><span><ExternalLink size={18}/></span></button><div className="certificate-body"><span className="cert-meta">{c.issuer} · {c.date}</span><h3>{c.name}</h3>{c.detail&&<p>{c.detail}</p>}<button className="text-link" onClick={()=>setPreview({image:certificateImage(c),title:c.name})}>View certificate <ArrowUpRight size={15}/></button>{c.verification&&<a href={c.verification} target="_blank" className="text-link certificate-source" rel="noreferrer">Original certificate <ExternalLink size={14}/></a>}</div></Reveal>)}</div><div className="credential-bottom"><button className="button" aria-expanded={moreCerts} onClick={()=>setMoreCerts(!moreCerts)}>{moreCerts?"Show core credentials":"Show additional certificates"} <ChevronDown size={18} className={moreCerts?"rotate":""}/></button><p><Award size={17}/> Huawei professional certification and Tips Hindawi training certificate are pending.</p></div></section>
    <section className="section section-band" id="contact"><div className="container contact-grid"><div><SectionTitle label="Contact" title="Let's build something reliable." copy="Open to junior software engineering roles, internships and meaningful technical collaborations."/><div className="contact-details"><a href={"mailto:"+personal.email}><Mail/><div><span>Email</span><strong>{personal.email}</strong></div><ArrowUpRight/></a><a href={"tel:"+personal.phone}><Phone/><div><span>Phone</span><strong>{personal.phone}</strong></div><ArrowUpRight/></a><div><MapPin/><div><span>Location</span><strong>{personal.location}</strong></div></div></div></div><Reveal className="contact-form"><form onSubmit={contact}><h3>Send a message</h3><label>Name<input name="name" required autoComplete="name" placeholder="Your name"/></label><label>Email<input name="email" type="email" required autoComplete="email" placeholder="you@example.com"/></label><label>Message<textarea name="message" rows={5} required placeholder="Tell me about your opportunity or project."/></label><button className="button primary" type="submit">Open email draft <ArrowUpRight size={18}/></button><p className="form-note" role="status">{mailOpened?"Email draft requested. Send it from your email app to complete the message.":"Opens your email app with your message ready to send."}</p></form></Reveal></div></section>
    {preview&&<ImageDialog {...preview} onClose={()=>setPreview(null)}/>}
  </main>;
}
