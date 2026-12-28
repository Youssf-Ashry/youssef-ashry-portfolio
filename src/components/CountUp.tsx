import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export function CountUp({value}:{value:number}) {
  const ref=useRef<HTMLSpanElement>(null);
  const visible=useInView(ref,{once:true,amount:0.65});
  const reduce=useReducedMotion();
  const [display,setDisplay]=useState(0);
  useEffect(()=>{
    if(!visible||reduce)return;
    let frame=0;let first:number|undefined;const duration=760;
    const tick=(now:number)=>{
      first??=now;const progress=Math.min(1,(now-first)/duration);
      setDisplay(Math.round(value*(1-Math.pow(1-progress,3))));
      if(progress<1)frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
    return()=>cancelAnimationFrame(frame);
  },[visible,reduce,value]);
  const format=(n:number)=>String(n).padStart(2,"0");
  return <strong className="count-up"><span className="sr-only">{format(value)}</span><span ref={ref} aria-hidden="true">{format(reduce?value:display)}</span></strong>;
}
