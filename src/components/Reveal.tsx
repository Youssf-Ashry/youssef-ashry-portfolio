import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

const staggerClasses = ['skill-group', 'timeline-item', 'feature', 'certificate'];

export function Reveal({children, className='', delay=0, x=0}: {children:ReactNode; className?:string; delay?:number; x?:number}) {
  const reduce=useReducedMotion();
  const ref=useRef<HTMLDivElement>(null);
  const [sequenceDelay,setSequenceDelay]=useState(delay);
  useEffect(()=>{
    const classNameForSequence=staggerClasses.find(name=>className.split(' ').includes(name));
    if(!classNameForSequence || !ref.current) return;
    const items=[...document.querySelectorAll(`.${classNameForSequence}`)];
    setSequenceDelay(delay+items.indexOf(ref.current)*.11);
  },[className,delay]);
  return <motion.div ref={ref} className={className} initial={reduce?false:{opacity:0,y:28,x}} whileInView={{opacity:1,y:0,x:0}} viewport={{once:true,amount:.18}} transition={{duration:reduce?0:.72,delay:reduce?0:sequenceDelay,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}
