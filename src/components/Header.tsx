import { useEffect, useState } from "react";
import { Menu, X, Download, Moon, Sun } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { personal } from "../data/personal";
const nav = [["Projects","projects"],["Experience","experience"],["Skills","skills"],["About","about"],["Credentials","certificates"],["Contact","contact"]];
export function Header() {
  const [open,setOpen] = useState(false);
  const [active,setActive] = useState("");
  const [theme,setTheme] = useState(()=>document.documentElement.dataset.theme==="light"?"light":"dark");
  const [progress,setProgress] = useState(0);
  const loc = useLocation();
  useEffect(()=>{document.documentElement.dataset.theme=theme;document.querySelector('meta[name="theme-color"]')?.setAttribute("content",theme==="light"?"#f4f7fc":"#080f1e");try{localStorage.setItem("portfolio-theme",theme)}catch{}},[theme]);
  useEffect(()=>{if(!document.documentElement.classList.contains("theme-changing"))return;const timer=window.setTimeout(()=>document.documentElement.classList.remove("theme-changing"),380);return()=>clearTimeout(timer)},[theme]);
  useEffect(()=>{const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;setProgress(max>0?Math.min(100,scrollY/max*100):0)};update();window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);return()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update)}},[loc.pathname]);
  useEffect(() => {
    if (loc.pathname !== "/") { setActive(""); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(e => {if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:"-15% 0px -60% 0px"});
    nav.forEach(([,id]) => { const el=document.getElementById(id); if(el)observer.observe(el) });
    const home=document.getElementById("home");if(home){const homeObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))setActive("")},{rootMargin:"-15% 0px -60% 0px"});homeObserver.observe(home);return()=>{observer.disconnect();homeObserver.disconnect()}}
    return () => observer.disconnect();
  },[loc.pathname]);
  useEffect(() => { if (!open) return; const close = (e: KeyboardEvent) => {if(e.key==="Escape")setOpen(false)}; window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close); },[open]);
  return <header className="site-header"><div className="header-inner">
    <Link className="brand" to="/#home" onClick={()=>setOpen(false)} aria-label="Youssef Ashry home"><img className="brand-logo" src="/images/favicon.svg" width="48" height="48" alt=""/><span className="brand-name">Youssef Ashry</span></Link>
    <nav className={open?"main-nav is-open":"main-nav"} aria-label="Main navigation" id="main-navigation">
      {nav.map(([name,id])=><Link key={id} to={"/#"+id} className={active===id?"active":""} onClick={()=>setOpen(false)}>{name}</Link>)}
    </nav>
    <div className="header-actions"><button className="theme-toggle icon-button" type="button" onClick={()=>{document.documentElement.classList.add("theme-changing");setTheme(theme==="dark"?"light":"dark")}} aria-label={theme==="dark"?"Switch to light mode":"Switch to dark mode"} title={theme==="dark"?"Light mode":"Dark mode"}><span className="theme-icon" key={theme}>{theme==="dark"?<Sun size={20}/>:<Moon size={20}/>}</span></button>
    <a className="header-cv" href={personal.cv} download>CV <Download size={15}/></a>
    <button className="menu icon-button" type="button" aria-label={open?"Close navigation":"Open navigation"} aria-controls="main-navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
  </div><div className="scroll-progress" aria-hidden="true" style={{width:progress+"%"}}/></header>;
}
