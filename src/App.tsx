import { useEffect, useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";
import { personal } from "./data/personal";
import { ArrowUp, Mail, GitFork as Github, Contact as Linkedin } from "lucide-react";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if(hash) {
      const frame=requestAnimationFrame(()=>document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}));
      return()=>cancelAnimationFrame(frame);
    }
    window.scrollTo({top:0,behavior:"instant"});
  },[pathname,hash]);
  return null;
}
function Footer() {
  const [show,setShow] = useState(false);
  useEffect(()=>{const onScroll=()=>setShow(window.scrollY>600);onScroll();window.addEventListener("scroll",onScroll,{passive:true}); return()=>window.removeEventListener("scroll",onScroll)},[]);
  return <><footer className="site-footer"><div className="footer-inner">
    <div><Link to="/#home" aria-label="Home"><img className="brand-logo" src="/images/favicon.svg" width="48" height="48" alt=""/></Link><p>Youssef Ashry · Software Engineering</p></div>
    <small>© {new Date().getFullYear()} Youssef Ashry</small>
    <div className="social"><a href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a><a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href={"mailto:"+personal.email} aria-label="Email"><Mail /></a></div>
  </div></footer>{show&&<button className="to-top icon-button" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}><ArrowUp/></button>}</>;
}
export default function App() {
  const {pathname}=useLocation();
  useEffect(()=>{if(import.meta.env.VITE_ANALYTICS_ENABLED!=="true")return;const script=document.createElement("script");script.defer=true;script.src="/_vercel/insights/script.js";document.head.appendChild(script);return()=>script.remove()},[]);
  return <><a className="skip-link" href="#main-content">Skip to content</a><Header/><ScrollManager/><Routes key={pathname}><Route path="/" element={<Home/>}/><Route path="/projects/:slug" element={<ProjectDetail/>}/><Route path="*" element={<main className="notfound" id="main-content"><h1>Page not found.</h1><Link className="button primary" to="/">Return home</Link></main>}/></Routes><Footer/></>;
}
