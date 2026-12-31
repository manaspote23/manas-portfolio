import {useEffect,useState} from 'react';import {motion,AnimatePresence,useScroll} from 'framer-motion';
import {ArrowUp,ArrowDown,Download,Mail,Github,Linkedin,ExternalLink,Sun,Moon,X,Menu,Phone} from 'lucide-react';
import {me,roles,skills,jobs,projects,certs} from './data';import {Btn,Section,Typing,Art} from './ui';
const nav=['about','skills','experience','projects','research','education','contact'];
const card='rounded-2xl border border-line bg-card';
const ENDPOINT=import.meta.env.VITE_FORM_ENDPOINT, KEY=import.meta.env.VITE_WEB3FORMS_KEY;
function Links({p}){return <div className="flex gap-4 text-sm font-semibold">{p.github&&<a className="flex gap-1.5" href={p.github} target="_blank" rel="noreferrer"><Github size={18}/>GitHub</a>}{p.demo&&<a className="flex gap-1.5 text-acc" href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={18}/>Live demo</a>}</div>}
function Modal({p,close}){useEffect(()=>{const d=document.getElementById('dlg');d.showModal();return()=>d.close()},[]);
return <dialog id="dlg" onClose={close} onClick={e=>e.target===e.currentTarget&&close()} className="m-auto w-[min(92vw,36rem)] rounded-2xl border border-line bg-bg text-fg backdrop:bg-black/70">
<div className="p-7"><button onClick={close} aria-label="Close" className="float-right"><X/></button><h3 className="text-2xl font-bold">{p.name}</h3><p className="my-4 text-mute">{p.more}</p><p className="mb-5 text-sm">{p.tech.join(', ')}</p><Links p={p}/></div></dialog>}
function Contact(){const [status,set]=useState('');
async function send(e){e.preventDefault();const form=e.target,data=Object.fromEntries(new FormData(form));
if(!KEY&&!ENDPOINT){location.href=`mailto:${me.email}?subject=${encodeURIComponent('Portfolio message from '+data.name)}&body=${encodeURIComponent(data.message+'\n\n'+data.email)}`;set('Opening your email app. Press send there to deliver it.');return}
set('Sending…');try{const r=await fetch(ENDPOINT||'https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...data,access_key:KEY})});if(!r.ok)throw 0;form.reset();set('Message sent.')}catch{set(`Message not sent. Email ${me.email} instead.`)}}
const f='w-full rounded-xl border border-line bg-card p-3';
return <form onSubmit={send} className="space-y-3"><input required name="name" placeholder="Your name" aria-label="Your name" className={f}/><input required type="email" name="email" placeholder="Your email" aria-label="Your email" className={f}/><textarea required name="message" rows="5" placeholder="Your message" aria-label="Your message" className={f}/><Btn primary type="submit">Send message</Btn><p role="status" className="text-sm text-mute">{status}</p></form>}
export default function App(){
const [loading,setLoading]=useState(true),[theme,setTheme]=useState('dark'),[active,setActive]=useState(''),[menu,setMenu]=useState(false),[filter,setFilter]=useState('All'),[open,setOpen]=useState(null),[top,setTop]=useState(false);
const {scrollYProgress}=useScroll();
useEffect(()=>{const t=setTimeout(()=>setLoading(false),700);const on=()=>{setTop(scrollY>600);setActive(nav.filter(id=>document.getElementById(id)?.getBoundingClientRect().top<innerHeight/3).pop()||'')};addEventListener('scroll',on,{passive:true});return()=>{clearTimeout(t);removeEventListener('scroll',on)}},[]);
useEffect(()=>{document.documentElement.dataset.theme=theme},[theme]);
return <>
<AnimatePresence>{loading&&<motion.div exit={{opacity:0}} className="fixed inset-0 z-50 grid place-items-center bg-bg"><motion.b animate={{opacity:[.2,1,.2]}} transition={{repeat:Infinity,duration:1}} className="font-display text-4xl">MP</motion.b></motion.div>}</AnimatePresence>
<motion.div style={{scaleX:scrollYProgress}} className="fixed inset-x-0 top-0 z-40 h-0.5 origin-left bg-acc"/>
<header className="fixed inset-x-0 top-0 z-30 border-b border-line bg-bg/80 backdrop-blur"><nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5"><a href="#home" className="font-display text-lg font-bold">Manas Pote</a>
<div className={`${menu?'flex':'hidden'} absolute inset-x-0 top-16 flex-col gap-4 bg-bg p-5 lg:static lg:flex lg:flex-row lg:p-0`}>{nav.map(n=><a key={n} href={'#'+n} onClick={()=>setMenu(false)} aria-current={active===n||undefined} className={`text-sm capitalize ${active===n?'text-acc font-semibold':'text-mute'}`}>{n}</a>)}</div>
<div className="flex gap-4"><button aria-label="Toggle light or dark theme" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun size={19}/>:<Moon size={19}/>}</button><button className="lg:hidden" aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}><Menu/></button></div></nav></header>
<main>
<section id="home" className="relative flex min-h-svh items-center overflow-hidden"><div className="grid-bg absolute inset-0"/>
<div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 py-24 lg:grid-cols-[1.4fr_1fr] lg:items-center"><motion.div initial="h" animate="s" variants={{s:{transition:{staggerChildren:.12,delayChildren:.7}}}}>
{[<p className="text-lg">Hi, I’m Manas Pote.</p>,<p className="h-7 text-lg"><Typing words={roles}/></p>,<h1 className="my-5 text-5xl font-bold leading-[1.02] md:text-7xl">Building Intelligent Experiences Through Code &amp; Data.</h1>,<p className="max-w-lg text-mute">I build web applications, explore machine learning, and transform data into meaningful insights.</p>,
<div className="mt-8 flex flex-wrap gap-3"><Btn primary href="#projects">Explore my work</Btn><Btn href={me.resume} download><Download size={16}/>Download resume</Btn><Btn href="#contact"><Mail size={16}/>Contact me</Btn></div>].map((el,i)=><motion.div key={i} variants={{h:{opacity:0,y:24},s:{opacity:1,y:0}}}>{el}</motion.div>)}</motion.div>
<pre aria-hidden className={`${card} overflow-x-auto p-6 text-sm leading-7 backdrop-blur`}>{`manas = Developer(
  city="Mumbai",
  builds=["web apps", "ML models"],
  stack=["React", "Node", "Python"],
  data=["Power BI", "Zoho"],
)

manas.ship()`}</pre></div>
<a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 text-mute"><ArrowDown className="motion-safe:animate-bounce"/></a></section>
<Section id="about" title="Code on one side, data on the other"><div className="max-w-2xl space-y-4 text-lg text-mute"><p>I’m studying Electronics and Computer Science at Vidyalankar Institute of Technology in Mumbai, and I like turning practical problems into working software.</p><p>That has taken me from React and Node applications to machine learning research, with internships in data analytics at Trinetrini Quantum and market research at InternX. I’m interested in full stack, data science and AI work where those skills meet.</p></div></Section>
<Section id="skills" title="Skills"><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{Object.entries(skills).map(([k,v])=><div key={k} className={card+' p-6'}><h3 className="mb-4 text-xl font-bold">{k}</h3><ul className="flex flex-wrap gap-2">{v.map(s=><li key={s} className="rounded-full border border-line px-3 py-1 text-sm transition-colors hover:border-acc">{s}</li>)}</ul></div>)}</div></Section>
<Section id="experience" title="Experience"><ol className="relative space-y-12 pl-8"><motion.span initial={{scaleY:0}} whileInView={{scaleY:1}} viewport={{once:true}} transition={{duration:1}} className="absolute inset-y-0 left-0 w-px origin-top bg-acc"/>{jobs.map(j=><motion.li key={j.org} initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}} viewport={{once:true}}><h3 className="text-2xl font-bold">{j.role}</h3><p className="text-acc">{j.org}, {j.when}</p><ul className="mt-3 list-disc pl-5 text-mute">{j.points.map(t=><li key={t}>{t}</li>)}</ul></motion.li>)}</ol></Section>
<Section id="projects" title="Projects"><div className="mb-8 flex flex-wrap gap-2">{['All','AI/ML','Full Stack','Data Science'].map(c=><button key={c} aria-pressed={filter===c} onClick={()=>setFilter(c)} className={`rounded-full border border-line px-4 py-2 text-sm ${filter===c?'bg-fg text-bg':''}`}>{c}</button>)}</div>
<div className="grid gap-5 md:grid-cols-2">{projects.filter(p=>filter==='All'||p.cat===filter).map(p=><motion.article layout key={p.name} initial={{opacity:0}} animate={{opacity:1}} whileHover={{y:-6}} className={card+' group overflow-hidden'}><div className="overflow-hidden"><Art type={p.art}/></div><div className="space-y-4 p-6"><h3 className="text-2xl font-bold">{p.name}</h3><p className="text-mute">{p.text}</p><ul className="flex flex-wrap gap-2">{p.tech.map(t=><li key={t} className="rounded-md bg-acc/15 px-2 py-1 text-xs">{t}</li>)}</ul><button className="text-sm font-semibold underline" onClick={()=>setOpen(p)}>View details</button><Links p={p}/></div></motion.article>)}</div></Section>
<Section id="research" title="Research"><div className={card+' p-7 md:p-10'}><h3 className="max-w-3xl text-2xl font-bold">Multi-Feature Fusion and Stacking Ensemble Learning for Non-Invasive Blood Group Prediction from Fingerprint Biometrics</h3><p className="mt-4 max-w-2xl text-mute">The study extracts HOG, LBP and GLCM features from fingerprint images, selects the most useful ones, and combines SVM, Random Forest and XGBoost models in a stacking ensemble, with SHAP for explainability.</p>
<dl className="my-8 grid gap-6 sm:grid-cols-2">{[['92.25%','Primary accuracy'],['0.994','Mean AUC']].map(([v,l])=><div key={l}><dd className="font-display text-4xl font-bold text-acc">{v}</dd><dt className="text-sm text-mute">{l}</dt></div>)}</dl><p className="text-sm">Status: presented at a conference. Publication is expected soon.</p></div></Section>
<Section id="education" title="Education"><h3 className="text-2xl font-bold">B.Tech in Electronics and Computer Science</h3><p className="text-mute">Vidyalankar Institute of Technology, Mumbai. Aug 2023 to May 2027.</p>
<h2 className="mb-6 mt-20 text-3xl font-bold">Certifications and achievements</h2><ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{certs.map(([a,b])=><li key={a} className={card+' p-5'}><b>{a}</b><p className="text-sm text-mute">{b}</p></li>)}</ul></Section>
<Section id="contact" title="Get in touch"><div className="grid gap-10 md:grid-cols-2"><div className="space-y-4">{[[Mail,me.email,'mailto:'+me.email],[Phone,'+91 '+me.phone,'tel:+91'+me.phone],[Linkedin,'LinkedIn',me.linkedin],[Github,'GitHub',me.github]].map(([I,t,h])=><a key={t} href={h} className="flex items-center gap-3 hover:text-acc"><I size={20}/>{t}</a>)}</div><Contact/></div></Section>
</main>
<footer className="border-t border-line p-8 text-center text-sm text-mute">© {new Date().getFullYear()} Manas Pote</footer>
{top&&<a href="#home" aria-label="Back to top" className="fixed bottom-5 right-5 z-30 rounded-full bg-acc p-3 text-white"><ArrowUp/></a>}
{open&&<Modal p={open} close={()=>setOpen(null)}/>}
</>}
