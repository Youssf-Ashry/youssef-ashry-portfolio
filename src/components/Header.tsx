import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { personal } from "../data/personal";
const nav = [["Projects","projects"],["About","about"],["Skills","skills"],["Experience","experience"],["Credentials","certificates"],["Contact","contact"]];
export function Header() {
  const [open,setOpen] = useState(false);
  const [active,setActive] = useState("");
  const loc = useLocation();
  useEffect(() => {
    if (loc.pathname !== "/") { setActive(""); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(e => {if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:"-15% 0px -60% 0px"});
    nav.forEach(([,id]) => { const el=document.getElementById(id); if(el)observer.observe(el) });
    return () => observer.disconnect();
  },[loc.pathname]);
  useEffect(() => { if (!open) return; const close = (e: KeyboardEvent) => {if(e.key==="Escape")setOpen(false)}; window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close); },[open]);
  return <header className="site-header"><div className="header-inner">
    <Link className="brand" to="/#home" onClick={()=>setOpen(false)} aria-label="Youssef Ashry home"><span className="brand-mark">YA<span>.</span></span><span className="brand-name">Youssef Ashry</span></Link>
    <nav className={open?"main-nav is-open":"main-nav"} aria-label="Main navigation" id="main-navigation">
      {nav.map(([name,id])=><Link key={id} to={"/#"+id} className={active===id?"active":""} onClick={()=>setOpen(false)}>{name}</Link>)}
    </nav>
    <a className="header-cv" href={personal.cv} download>CV <Download size={15}/></a>
    <button className="menu icon-button" type="button" aria-label={open?"Close navigation":"Open navigation"} aria-controls="main-navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </div></header>;
}
