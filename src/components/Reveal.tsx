import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode, PointerEvent } from "react";
export function Reveal({children, className="", delay=0}: {children:ReactNode; className?:string; delay?:number}) {
  const reduce = useReducedMotion();
  const interactive=/project-card|skill-group|certificate|highlight-card|education-card|contact-form/.test(className);
  const tilt=className.includes("project-card");
  const timeline=className.includes("timeline-item");
  function move(e:PointerEvent<HTMLDivElement>){
    if(!interactive||reduce||e.pointerType!=="mouse")return;
    const el=e.currentTarget,r=el.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;
    el.style.setProperty("--spot-x",px+"px");el.style.setProperty("--spot-y",py+"px");
    if(tilt&&r.width&&r.height){
      const x=Math.max(-1,Math.min(1,px/r.width*2-1)),y=Math.max(-1,Math.min(1,py/r.height*2-1));
      el.style.setProperty("--tilt-x",String(-y));el.style.setProperty("--tilt-y",String(x));
      el.style.setProperty("--tilt-angle",Math.min(2.5,Math.hypot(x,y)*2)+"deg");
    }
  }
  function reset(e:PointerEvent<HTMLDivElement>){e.currentTarget.style.setProperty("--tilt-angle","0deg")}
  return <motion.div className={className+(interactive?" interactive-surface":"")} onPointerMove={interactive?move:undefined} onPointerLeave={tilt?reset:undefined} onViewportEnter={timeline?(entry)=>entry?.target.setAttribute("data-revealed","true"):undefined} initial={reduce ? false : {opacity:0, y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.08}} transition={{duration:reduce?0:0.46,delay:reduce?0:delay,ease:[0.22,1,0.36,1]}}>{children}</motion.div>;
}
