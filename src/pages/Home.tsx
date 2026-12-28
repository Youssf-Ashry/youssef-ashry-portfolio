import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { ArrowDownRight, ArrowUpRight, Download, GitFork as Github, Contact as Linkedin, Mail, MapPin, Phone, Code2, Database, Layers3, Server, GraduationCap, Award, ExternalLink, ChevronDown, Braces, Sparkles, Wrench, Copy, Check, Users, BriefcaseBusiness, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { personal } from "../data/personal";
import { projects } from "../data/projects";
import type { Project } from "../data/projects";
import { certificates, certificateImage, experience, skillGroups } from "../data/content";
import { Reveal } from "../components/Reveal";
import { CountUp } from "../components/CountUp";
import { TechnologyIcon } from "../components/TechnologyIcon";
import { ImageDialog } from "../components/ImageDialog";
const techMarks: Record<string,string> = {"TypeScript":"TS","JavaScript":"JS","React":"React","Node.js":"Node","NestJS":"Nest","Angular":"A","PostgreSQL":"PG","Python":"Py","Docker":"Docker"};
export const Tags = ({items,showIcons=false}: {items:readonly string[];showIcons?:boolean}) => <div className={"tags"+(showIcons?" icon-tags":"")}>{items.map(x=><span key={x} className={techMarks[x]?"tech-tag":undefined}>{showIcons&&<TechnologyIcon name={x}/>} {x}</span>)}</div>;
function SectionTitle({label,title,copy}: {label:string;title:string;copy?:string}) {
  return <Reveal className="section-title"><p className="eyebrow">{label}</p><h2>{title}</h2>{copy&&<p className="section-copy">{copy}</p>}</Reveal>;
}
function ProjectCard({project,secondary=false,delay=0}: {project:Project;secondary?:boolean;delay?:number}) {
  return <Reveal className={"project-card"+(secondary?" secondary":"")} delay={delay}><Link className={"project-visual project-visual--"+project.slug} to={"/projects/"+project.slug} aria-label={"View "+project.title+" case study"}><img src={project.slug==="basira"?"/images/projects/basira-residents.webp":project.image} alt={project.title+" application preview"} loading="lazy" width="960" height="540"/><span className="visual-arrow"><ArrowUpRight/></span></Link><div className="project-card-body">
    <div className="project-meta"><span>{project.category}</span><span className={project.status==="In development"?"status ongoing":"status"}>{project.status||project.year}</span></div>
    <h3><Link to={"/projects/"+project.slug}>{project.title}</Link></h3><p className="project-role">{project.role}{project.team?" · "+project.team:""}</p><p>{project.description}</p><Tags items={project.technologies.slice(0,secondary?4:5)}/><div className="project-links"><Link className="text-link" to={"/projects/"+project.slug}>Case study <ArrowUpRight size={17}/></Link>{project.github&&<a className="text-link" href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> Code</a>}{project.demo&&<a className="text-link" href={project.demo} target="_blank" rel="noreferrer"><Globe size={16}/> Demo</a>}</div>
  </div></Reveal>;
}
const skillIcons=[Braces,Layers3,Server,Database,Database,Code2,Sparkles,Wrench];
export default function Home() {
  const [preview,setPreview]=useState<{image:string;title:string}|null>(null);
  const [moreCerts,setMoreCerts]=useState(false);
  const [mailOpened,setMailOpened]=useState(false);
  const [copied,setCopied]=useState(false);
  const [sending,setSending]=useState(false);
  const [formStatus,setFormStatus]=useState("");
  const [sendMode,setSendMode]=useState(import.meta.env.VITE_CONTACT_ENABLED==="true");
  async function copyEmail(){try{await navigator.clipboard.writeText(personal.email);setCopied(true);window.setTimeout(()=>setCopied(false),1800)}catch{setFormStatus("Copy unavailable. Select the email address to copy it.")}}
  useEffect(()=>{document.title=personal.name+" | "+personal.title;const base=location.origin+"/";const set=(s:string,v:string)=>document.querySelector(s)?.setAttribute("content",v);set('meta[name="description"]',personal.bio);set('meta[property="og:title"]',document.title);set('meta[property="og:description"]',personal.bio);set('meta[property="og:url"]',base);set('meta[property="og:image"]',base+"images/social-preview.png");document.querySelector('link[rel="canonical"]')?.setAttribute("href",base)},[]);
  async function contact(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();const form=e.currentTarget;const f=new FormData(form);
    const data={name:String(f.get("name")),email:String(f.get("email")),message:String(f.get("message")),website:String(f.get("website")||"")};
    if(sendMode){setSending(true);setFormStatus("");try{const res=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});if(!res.ok){if(res.status===503){setSendMode(false);setFormStatus("Direct sending is not configured. You can open an email draft instead.");return}throw Error("Send failed")}setFormStatus("Message sent successfully.");form.reset()}catch{setFormStatus("Could not send your message. Try again or email me directly.")}finally{setSending(false)}return}
    const subject=encodeURIComponent("Portfolio contact from "+data.name);const body=encodeURIComponent(data.message+"\n\nReply to: "+data.email);window.location.href="mailto:"+personal.email+"?subject="+subject+"&body="+body;setMailOpened(true);
  }
  return <main id="main-content">
    <div className="hero-shell"><div className="hero-glow" aria-hidden="true"/><section className="hero container" id="home">
      <div className="hero-copy hero-stagger">
        <div className="availability"><span/> Available for software engineering opportunities</div>
        <h1><span className="name-first">Youssef</span><em>Ashry<span>.</span></em></h1>
        <h2>Junior Software Engineer <span className="role-divider">|</span> Full-Stack Developer</h2>
        <p className="hero-description">{personal.bio}</p>
        <div className="actions"><a className="button primary" href="#projects">View projects <ArrowDownRight size={20}/></a><a className="button" href={personal.cv} download>Download CV <Download size={18}/></a></div>
        <div className="hero-links"><a href={personal.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={14}/></a><a href={personal.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={14}/></a></div>
      </div>
      <Reveal className="hero-portrait" delay={0.1}><div className="portrait-frame"><img src="/images/profile.webp" alt="Professional portrait of Youssef Ashry" width="900" height="900" fetchPriority="high"/><div className="portrait-caption"><div><strong>Youssef Ashry</strong><span>Computer Science · Class of 2027</span></div><MapPin size={21}/></div></div><div className="portrait-note"><span className="portrait-line"/><span>Cairo, Egypt</span></div></Reveal>
    </section></div>
    <div className="container highlights">{[[projects.length,"Software projects",Code2],[experience.length,"Training experiences",BriefcaseBusiness],[certificates.length,"Certificates",Award],[4,"Developers led",Users]].map(([value,label,Icon],i)=>{const I=Icon as typeof Code2;return <Reveal className="highlight-card" key={String(label)} delay={i*.055}><I size={23}/><CountUp value={Number(value)}/><span>{String(label)}</span></Reveal>})}</div>
    <div className="stack-strip"><div className="container stack-inner"><span>Core stack</span>{["TypeScript","Node.js","NestJS","React","Angular","PostgreSQL"].map(t=><strong key={t}><span className="stack-mark" aria-hidden="true"><TechnologyIcon name={t}/></span>{t}</strong>)}</div></div>
    <section className="section container" id="projects">
      <SectionTitle label="Selected work" title="Featured projects" copy="End-to-end applications, with a focus on backend architecture, maintainability and practical engineering decisions."/>
      <div className="project-grid">{projects.filter(p=>p.featured).map((p,i)=><ProjectCard key={p.slug} project={p} delay={(i%2)*.08}/>)}</div><div className="more-projects-jump"><a className="button" href="#additional-projects">Explore 4 more projects <ArrowDownRight size={17}/></a></div>
    </section>
    <section className="section section-band" id="experience"><div className="container experience-layout"><SectionTitle label="Experience" title="Practical experience" copy="Training and internship work, from web development and team leadership to AI integration."/><div className="timeline">{experience.map(item=><Reveal className="timeline-item" key={item.role}><span className="timeline-date">{item.date}</span><div className="timeline-content"><h3>{item.role}</h3><p className="company"><span className="issuer-mark" aria-hidden="true">{item.org.split(" ")[0].slice(0,3).toUpperCase()}</span>{item.org}</p><ul>{item.bullets.map(b=><li key={b}>{b}</li>)}</ul><Tags items={item.tech}/>{"project" in item&&<Link className="text-link" to={"/projects/"+item.project}>Related project <ArrowUpRight size={15}/></Link>}</div></Reveal>)}</div></div></section>
    <section className="section container" id="skills"><SectionTitle label="Technical toolkit" title="Skills & technologies" copy="A practical stack across each application layer, from interfaces and APIs to persistence and AI integration."/><div className="skills-grid">{skillGroups.map(([group,items],index)=>{const Icon=skillIcons[index];return <Reveal className="skill-group" key={group} delay={(index%4)*.045}><Icon size={24}/><h3>{group}</h3><Tags items={items} showIcons/></Reveal>})}</div></section>
    <section className="section container" id="additional-projects">
      <Reveal className="subsection-title"><h3>More projects</h3><p>Earlier work across frontend, backend and full-stack development.</p></Reveal>
      <div className="additional-grid">{projects.filter(p=>!p.featured).map((p,i)=><ProjectCard key={p.slug} project={p} secondary delay={(i%2)*.08}/>)}</div>
    </section>
    <section className="section section-band" id="about"><div className="container about-grid">
      <SectionTitle label="About" title="Engineering software from the data model up."/>
      <Reveal className="about-main"><p className="large-copy">I'm a Computer Science student and Junior Software Engineer specializing in full-stack development, with hands-on experience building web applications, RESTful APIs and AI-integrated software.</p><p>My approach emphasizes application architecture, database design, problem-solving and clean, maintainable code. I continuously develop my technical skills to build reliable and practical end-to-end applications.</p><div className="about-focus">{[[Server,"Backend systems"],[Database,"Data & API design"],[Layers3,"Full-stack applications"]].map(([Icon,label])=>{const I=Icon as typeof Server;return <div key={String(label)}><I size={20}/><span>{String(label)}</span></div>})}</div></Reveal>
      <Reveal className="education-card" ><GraduationCap size={29}/><div id="education"><p className="eyebrow">Education</p><h3>El Shorouk Academy</h3><p>BSc in Computer & Information Sciences — Computer Science</p><span>Sep 2023 – Expected Jun 2027 · Cairo, Egypt</span></div></Reveal>
    </div></section>
    <section className="section container" id="certificates"><SectionTitle label="Credentials" title="Certifications & training" copy="Verified course and training completion records, with original certificates available to view."/><div className="certificate-grid">{certificates.filter(c=>moreCerts||!c.secondary).map(c=><Reveal className="certificate" key={c.name}><button type="button" className="certificate-preview" aria-label={"Preview "+c.name} onClick={()=>setPreview({image:certificateImage(c),title:c.name})}><img src={certificateImage(c)} alt={c.name+" certificate"} loading="lazy"/><span><ExternalLink size={18}/></span></button><div className="certificate-body"><span className="cert-meta">{c.issuer} · {c.date}</span><h3>{c.name}</h3>{c.detail&&<p>{c.detail}</p>}<button className="text-link" onClick={()=>setPreview({image:certificateImage(c),title:c.name})}>View certificate <ArrowUpRight size={15}/></button>{c.verification&&<a href={c.verification} target="_blank" className="text-link certificate-source" rel="noreferrer">Original certificate <ExternalLink size={14}/></a>}</div></Reveal>)}</div><div className="credential-bottom"><button className="button" aria-expanded={moreCerts} onClick={()=>setMoreCerts(!moreCerts)}>{moreCerts?"Show core credentials":"Show additional certificates"} <ChevronDown size={18} className={moreCerts?"rotate":""}/></button></div></section>
    <section className="section section-band" id="contact"><div className="container contact-grid"><div><SectionTitle label="Contact" title="Let's build something reliable." copy="Open to junior software engineering roles, internships and meaningful technical collaborations."/><div className="contact-details"><a href={"mailto:"+personal.email}><Mail/><div><span>Email</span><strong>{personal.email}</strong></div><ArrowUpRight/></a><button className="copy-email text-link" type="button" onClick={copyEmail}>{copied?<Check size={15}/>:<Copy size={15}/>} {copied?"Copied!":"Copy email address"}</button><a href={"tel:"+personal.phone}><Phone/><div><span>Phone</span><strong>{personal.phone}</strong></div><ArrowUpRight/></a><div><MapPin/><div><span>Location</span><strong>{personal.location}</strong></div></div></div></div><Reveal className="contact-form"><form onSubmit={contact}><h3>Send a message</h3><label>Name<input name="name" required maxLength={100} autoComplete="name" placeholder="Your name"/></label><label>Email<input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com"/></label><label>Message<textarea name="message" rows={5} required maxLength={4000} placeholder="Tell me about your opportunity or project."/></label><label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label><button className="button primary" type="submit" disabled={sending}>{sending?"Sending…":sendMode?"Send message":"Open email draft"} <ArrowUpRight size={18}/></button><p className="form-note" role="status">{formStatus|| (sendMode?"Your message will be sent directly.":mailOpened?"Email draft requested. Send it from your email app to complete the message.":"Opens your email app with your message ready to send.")}</p></form></Reveal></div></section>
    {preview&&<ImageDialog {...preview} onClose={()=>setPreview(null)}/>}
  </main>;
}
