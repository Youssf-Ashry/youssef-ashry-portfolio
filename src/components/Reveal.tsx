import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode, PointerEvent } from "react";
export function Reveal({children, className="", delay=0}: {children:ReactNode; className?:string; delay?:number}) {
  const reduce = useReducedMotion();
  const interactive=/project-card|skill-group|certificate|highlight-card|education-card|contact-form/.test(className);
  function move(e:PointerEvent<HTMLDivElement>){if(!interactive||reduce||e.pointerType!=="mouse")return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--spot-x",e.clientX-r.left+"px");e.currentTarget.style.setProperty("--spot-y",e.clientY-r.top+"px")}
  return <motion.div className={className+(interactive?" interactive-surface":"")} onPointerMove={interactive?move:undefined} initial={reduce ? false : {opacity:0, y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.08}} transition={{duration:reduce?0:0.42,delay:reduce?0:delay,ease:[0.22,1,0.36,1]}}>{children}</motion.div>;
}
