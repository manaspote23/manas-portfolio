import {useEffect,useState} from 'react';import {motion,useMotionValue,useSpring,useReducedMotion} from 'framer-motion';
export function Btn({children,primary,...p}){const x=useSpring(useMotionValue(0)),y=useSpring(useMotionValue(0)),off=useReducedMotion(),T=p.href?motion.a:motion.button;
return <T {...p} style={{x,y}} onPointerMove={e=>{if(off||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.x-r.width/2)*.2);y.set((e.clientY-r.y-r.height/2)*.3)}} onPointerLeave={()=>{x.set(0);y.set(0)}} className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold ${primary?'bg-acc text-white':'border border-line bg-card'}`}>{children}</T>}
export function Section({id,title,children}){return <section id={id} className="mx-auto max-w-6xl px-5 py-24"><motion.h2 initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="mb-10 text-4xl font-bold md:text-5xl">{title}</motion.h2>{children}</section>}
export function Typing({words}){const off=useReducedMotion(),[s,set]=useState({i:0,n:0,d:1});
useEffect(()=>{if(off)return;const w=words[s.i],t=setTimeout(()=>set(s.d>0?(s.n<w.length?{...s,n:s.n+1}:{...s,d:-1}):(s.n?{...s,n:s.n-1}:{i:(s.i+1)%words.length,n:0,d:1})),s.d>0&&s.n===w.length?1500:60);return()=>clearTimeout(t)},[s,off,words]);
return <span aria-label={words.join(', ')} className="text-acc">{off?words.join(', '):words[s.i].slice(0,s.n)+'▍'}</span>}
export function Art({type}){const c='stroke-acc fill-none';return <svg viewBox="0 0 200 100" aria-hidden className="h-36 w-full bg-acc/10 transition-transform duration-500 group-hover:scale-105">
{type==='print'&&[8,16,24,32,40].map(r=><ellipse key={r} cx="100" cy="55" rx={r} ry={r*1.15} className={c} strokeDasharray={`${r*5} 9`} strokeWidth="2"/>)}
{type==='nodes'&&<g className={c}><path d="M40 50L90 25L130 70L165 35M90 25L85 75L130 70"/>{[[40,50],[90,25],[130,70],[165,35],[85,75]].map(([x,y])=><circle key={x} cx={x} cy={y} r="7" className="fill-bg"/>)}</g>}
{type==='orders'&&[20,45,70].map((y,i)=><g key={y} className={c}><rect x="45" y={y} width="110" height="18" rx="5"/><path d={`M55 ${y+9}h${60-i*12}`}/></g>)}
{type==='bars'&&[30,45,25,60,50,75].map((h,i)=><rect key={i} x={40+i*21} y={90-h} width="13" height={h} rx="3" className="fill-acc" opacity={.35+i*.12}/>)}</svg>}
