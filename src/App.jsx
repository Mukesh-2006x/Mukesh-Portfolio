import React, { useState, useEffect, useRef } from 'react'
import { IMG } from './assets/index.js'

/* ─────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────── */
const NAV_LINKS = ['About','Achievements','Research','Projects','Technologies','Journey','Certificates','Contact']

const PROJECTS = [
  { name: 'Autonomous Underwater Vehicle',      img: IMG.projects[0], color: '#0a2a3a', link: 'https://drive.google.com/drive/folders/13Z7Eqcn2w9AAQOmeqBIg20E4InjjvbbS?usp=sharing' },
  { name: 'ML-Based Autonomous Navigation',     img: IMG.projects[1], color: '#1a2a3a', link: 'https://drive.google.com/drive/folders/1ZZs1t8MR3Pjr6Add14eeEDaIzJtvn3Oi?usp=drive_link' },
  { name: 'AMR — QR & Color Detection Sorting', img: IMG.projects[2], color: '#1a3a2a', link: 'https://drive.google.com/drive/folders/1vAziuZT5K_V4brgZfmTeHPt3qorMeg6g?usp=drive_link' },
  { name: 'Apple-Picking Bot',                  img: IMG.projects[3], color: '#2a2a1a', link: 'https://drive.google.com/drive/folders/101eJZRHePQJuLOtHcIsC2s6uErcVMVrW?usp=drive_link' },
  { name: 'Fine-Tuned LLM Chatbot',             img: IMG.projects[4], color: '#1a1a3a', link: 'https://drive.google.com/drive/folders/1CS8mfG3wJ4ZIFy8xo-dBgO0YZzqZmDRc?usp=drive_link' },
  { name: 'Quadruped Robot Leg CAD',            img: IMG.projects[5], color: '#2a2a2a', link: 'https://drive.google.com/drive/folders/10nccGBqSC792r15FMEn7WWh6gRunP7U_?usp=drive_link' },
  { name: 'Snake Reinforcement Learning',       img: IMG.projects[6], color: '#1a3a1a', link: 'https://drive.google.com/drive/folders/1MfvcjCcduH95QZ0pkjY9lqK7OF6yQIvR?usp=sharing' },
]

const ACHIEVEMENTS = [
  { title: 'IndiaSkills 2025 — Bronze Medal',                             img: IMG.achievements[0], desc: 'Awarded Bronze Medal in Autonomous Mobile Robotics at IndiaSkills 2025 Regional Competition (South Zone) by Skill India & NSDC.' },
  { title: 'IndiaSkills 2025 — Bronze Medal',              img: IMG.achievements[1], desc: "Awarded Bronze Medal in Autonomous Mobile Robotics at IndiaSkills 2025 Regional Competition (South Zone) by Skill India & NSDC." },
  { title: 'Aqua Vision Challenge 2025 — IIT Madras',                                           img: IMG.achievements[3], desc: 'Received Certificate of Excellence and trophy at the Aqua Vision competition for outstanding performance in autonomous underwater robotics.' },
  { title: 'State Gold in AMR',                    img: IMG.achievements[4], desc: 'Felicitated on stage at the Tamil Nadu Skill Development event by TN Skill, Naan Mudhalvan & Vetrri Nichayam for excellence in robotics.' },
  { title: 'RoboAI Industrial Training — Endorsement',                     img: IMG.achievements[2], desc: "Endorsed by Tech Analogy COO for successful completion of 45-day Robotics & AI Industrial Training Program (RoboAI) by My Equation." },
  { title: 'Robotics Workshop — IIT Guwahati',                     img: IMG.achievements[6], desc: 'Participated and received certificate at a national-level robotics workshop alongside peers, demonstrating hands-on skills in autonomous systems.' },
  { title: 'Aqua Vision — Certificate of Excellence',                           img: IMG.achievements[5], desc: 'Received Certificate of Excellence and trophy at the Aqua Vision competition for outstanding performance in autonomous underwater robotics.' },
]

const CERTIFICATES = [
  { title: 'State Gold — Autonomous Mobile Robotics',                   org: 'TN Skills',                           year: '2025', img: IMG.certificates[0], color: '#3a2e0a', link: 'https://drive.google.com/file/d/1gOpOh-esBVgXFWXg_a_EIMSY1IzPm_Ov/view?usp=sharing' },
  { title: 'South Regional Bronze — AMR',                               org: 'NSDC / IndiaSkills',                  year: '2026', img: IMG.certificates[1], color: '#1a2a3a', link: 'https://drive.google.com/file/d/166MUQizx3_kRNWj8k9SRJu1POWy6smoE/view?usp=sharing' },
  { title: 'Letter of Recommendation — RoboAI Training',               org: 'Tech Analogy / My Equation',          year: '2025', img: IMG.certificates[2], color: '#1a3a2a', link: 'https://drive.google.com/file/d/1UAlpZF6Q47namygAb0gFS91msl9cGNao/view?usp=sharing' },
  { title: 'Certificate of Appreciation — Robotics & AI Industrial',   org: 'My Equation (ROBO AI)',               year: '2025', img: IMG.certificates[3], color: '#1a3a5c', link: 'https://drive.google.com/file/d/1mcXLJdlxwz8cpebv8oCmHb1q9Sz7b-B2/view?usp=sharing' },
  { title: 'Internship Certificate — Full Stack Development',           org: "Crayon'd",                            year: '2025', img: IMG.certificates[4], color: '#2a1a3a', link: 'https://drive.google.com/file/d/159tL4xptoiNYuwrLv25lTeOUC8zF9TO4/view?usp=sharing' },
  { title: 'Certificate of Appreciation — Excellence in Algorithm Dev',org: 'IIT Madras / IEEE OES (AquaVision)',  year: '2025', img: IMG.certificates[5], color: '#0a2a3a', link: 'https://drive.google.com/file/d/1VE7NSM9p2-qpIQNw2CRxkhqfNdJ3gxoM/view?usp=drive_link' },
  { title: 'Certificate of Excellence — AquaVision 2025 Winner',      org: 'IIT Madras / IEEE OES',               year: '2025', img: IMG.certificates[6], color: '#1a3a38', link: 'https://drive.google.com/file/d/1qdtatGW-QnFwiM4i3fq6mP5LgIH0RTj8/view?usp=sharing' },
]

const JOURNEY = [
  { year: '2019',     side: 'right', status: 'past',    title: 'The First Spark',        desc: 'Won my first award in 8th standard at Dr. Dasarathan International School (ICSE) science exhibition for building an earthquake alarm. That is where my interest in robotics truly started.' },
  { year: '2020',     side: 'left',  status: 'past',    title: 'Lockdown Creator',       desc: 'COVID lockdown hit. I was bored of playing the same games, so I started building my own games and 3D models with Unity and Blender. That is where my creativity started to grow.' },
  { year: '2024',     side: 'right', status: 'past',    title: 'College Begins',         desc: 'Completed schooling and joined Bannari Amman Institute of Technology, Sathyamangalam, Tamil Nadu. Joined the Aquatech Innovation Special Lab, where we explore underwater technologies.' },
  { year: '2025',     side: 'left',  status: 'past',    title: 'Year of Exploration',    desc: 'A full year of building and competing. Went to IIT Guwahati, IIT Madras, and Technoxian 2025 World Cup. Won a few competitions, lost many — but my knowledge never stopped growing.' },
  { year: '2025 Oct', side: 'right', status: 'past',    title: 'WorldSkills Decision',   desc: 'End of October — I asked myself what the next level is. With big dreams for India on the world stage, I decided to join AMR in the WorldSkills League, starting from TN Skills state level.' },
  { year: '2026',     side: 'left',  status: 'past',    title: 'State Gold 🥇',          desc: 'Won State Gold in Autonomous Mobile Robotics across all of Tamil Nadu. Proved my skills statewide and received an award from the Deputy Chief Minister of Tamil Nadu.' },
  { year: '2026',     side: 'right', status: 'past',    title: 'South India Bronze 🥉',  desc: 'Represented Tamil Nadu across South India — 5 states and 2 union territories. My journey to WorldSkills stopped here with a Bronze Medal this year. But not next time.' },
  { year: '2026',     side: 'left',  status: 'past',    title: 'Thinking Big',           desc: 'My wish is to join Indian Defence and develop robotics for defence and space like ISRO — and build a startup so India can develop its own defence systems without depending on others.' },
  { year: '2026',     side: 'right', status: 'present', title: 'Industry Internship',    desc: 'Joining a small robotics company as an intern to gain real-time experience in industrial robotics and emerging technologies. Building my resume and skills, one step at a time.' },
  { year: '2027',     side: 'left',  status: 'future',  title: 'Research & Patent',      desc: 'Will publish a research paper and build a patentable project that helps me get admission to Carnegie Mellon University (CMU), Pittsburgh — world-renowned for AI leadership — as a fellowship student.' },
  { year: '2029',     side: 'right', status: 'future',  title: 'CMU Fellowship',         desc: 'Join Carnegie Mellon University as a fellowship student. Work on a most valuable research project, build global connections, and secure funding for my startup initiative back in India.' },
  { year: '2031',     side: 'left',  status: 'future',  title: 'India\'s Defence Startup 🚀', desc: 'After securing funding, lay the foundation of India\'s world-leading defence tech company — the most advanced robotics and AI defence systems. Make India a fully self-developed nation.' },
  { year: '2036',     side: 'right', status: 'future',  title: 'The Farmhouse Dream 🌴', desc: 'After all of it — sitting relaxed in my farmhouse swimming pool, drinking coconut juice, watching the sunset. The reward for every sacrifice, every sleepless night, every big dream.' },
]

const TECH_TAGS = [
  { label: 'ROS2',             cat: 'robotics' }, { label: 'Gazebo',           cat: 'robotics' },
  { label: 'Nav2',             cat: 'robotics' }, { label: 'RViz',             cat: 'robotics' },
  { label: 'OpenCV',           cat: 'robotics' }, { label: 'YOLO',             cat: 'robotics' },
  { label: 'LoRA Fine-Tuning', cat: 'ai'       }, { label: 'RAG',              cat: 'ai'       },
  { label: 'LLM Quantization', cat: 'ai'       }, { label: 'GenAI',            cat: 'ai'       },
  { label: 'Agentic AI',       cat: 'ai'       }, { label: 'Python',           cat: 'language' },
  { label: 'C++',              cat: 'language' }, { label: 'Jetson AGX Orin',  cat: 'hardware' },
  { label: 'Pixhawk',          cat: 'hardware' }, { label: 'Raspberry Pi',     cat: 'hardware' },
  { label: 'LiDAR',            cat: 'hardware' }, { label: 'Docker',           cat: 'tools'    },
  { label: 'Git',              cat: 'tools'    }, { label: 'Linux',            cat: 'tools'    },
  { label: 'CMake',            cat: 'tools'    }, { label: 'VSCode',           cat: 'tools'    },
  { label: 'Full Stack',       cat: 'other'    }, { label: 'Game Development', cat: 'other'    },
  { label: '3D Modeling',      cat: 'other'    },
]

const CAT_COLORS = {
  robotics: { bg:'rgba(74,158,255,0.08)',  border:'rgba(74,158,255,0.35)',  text:'#4a9eff',  label:'Robotics'  },
  ai:       { bg:'rgba(160,100,255,0.08)', border:'rgba(160,100,255,0.35)', text:'#a064ff',  label:'AI / LLM'  },
  language: { bg:'rgba(245,197,24,0.08)',  border:'rgba(245,197,24,0.35)',  text:'#f5c518',  label:'Languages' },
  hardware: { bg:'rgba(255,100,100,0.08)', border:'rgba(255,100,100,0.35)', text:'#ff6464',  label:'Hardware'  },
  tools:    { bg:'rgba(80,200,120,0.08)',  border:'rgba(80,200,120,0.35)',  text:'#50c878',  label:'Tools'     },
  other:    { bg:'rgba(255,160,50,0.08)',  border:'rgba(255,160,50,0.35)',  text:'#ffa032',  label:'Other'     },
}

// TODO: fill when published
const PAPERS  = []
const PATENTS = []

/* ─────────────────────────────────────────────────────────
   SHARED STYLES / HELPERS
───────────────────────────────────────────────────────── */
const YELLOW = '#f5c518'
const BG     = '#050810'
const BG2    = '#070c1a'
const BORDER = '#1a2744'
const MONO   = "'Space Mono', monospace"
const BEBAS  = "'Bebas Neue', cursive"

function useInView(threshold = 0.15) {
  const ref  = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, inView]
}

/* ─────────────────────────────────────────────────────────
   COMPONENTS
───────────────────────────────────────────────────────── */

/** Generic image with grid overlay + fallback icon */
function ImgBox({ src, bg = '#0a1a2a', h = 130, alt = '' }) {
  const [err, setErr] = useState(false)
  return (
    <div style={{ position:'relative', height:h, borderRadius:8, overflow:'hidden', background:`radial-gradient(circle at 40% 35%, ${bg}, ${BG})`, border:`1px solid ${BORDER}`, flexShrink:0 }}>
      {/* grid overlay */}
      <div style={{ position:'absolute', inset:0, opacity:0.05, backgroundImage:`linear-gradient(${YELLOW} 1px,transparent 1px),linear-gradient(90deg,${YELLOW} 1px,transparent 1px)`, backgroundSize:'18px 18px', zIndex:1, pointerEvents:'none' }} />
      {!err
        ? <img src={src} alt={alt} onError={()=>setErr(true)} style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', objectPosition:'center', display:'block', zIndex:2 }} />
        : <div style={{ position:'absolute', inset:0, zIndex:2, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:8 }}>
            <span style={{ fontSize:22 }}>📷</span>
            <span style={{ fontFamily:MONO, fontSize:8, color:'rgba(245,197,24,0.4)', letterSpacing:'0.1em', textTransform:'uppercase', textAlign:'center', padding:'0 8px' }}>ADD IMAGE</span>
          </div>
      }
    </div>
  )
}

/** Section heading block */
function SectionHead({ num, tag, title }) {
  return (
    <>
      <div style={{ fontFamily:MONO, fontSize:10, letterSpacing:'0.3em', color:YELLOW, marginBottom:8 }}>{num} / {tag}</div>
      <h2 style={{ fontFamily:BEBAS, fontSize:'clamp(40px,7vw,72px)', color:'#e2e8f0', margin:0, letterSpacing:'0.04em', lineHeight:1 }}>{title}</h2>
      <div style={{ width:56, height:3, background:YELLOW, margin:'14px 0 48px', boxShadow:'0 0 10px rgba(245,197,24,0.5)' }} />
    </>
  )
}

/* ── Lightbox ── */
function Lightbox({ item, onClose }) {
  useEffect(() => {
    const h = e => { if (e.key==='Escape') onClose() }
    document.addEventListener('keydown', h)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', h); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, zIndex:999, background:'rgba(0,0,0,0.88)', backdropFilter:'blur(10px)', display:'flex', alignItems:'center', justifyContent:'center', padding:24, animation:'fadeIn .2s ease' }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:'linear-gradient(135deg,#0d1526,#080d1a)', border:`1px solid ${YELLOW}`, borderRadius:12, overflow:'hidden', maxWidth:720, width:'100%', boxShadow:'0 0 80px rgba(245,197,24,0.2)', animation:'popIn .3s cubic-bezier(.34,1.56,.64,1)', position:'relative' }}>
        <button onClick={onClose} style={{ position:'absolute', top:14, right:14, zIndex:10, background:'rgba(5,8,16,0.85)', border:`1px solid ${YELLOW}`, color:YELLOW, width:32, height:32, borderRadius:'50%', cursor:'pointer', fontFamily:MONO, fontSize:14, display:'flex', alignItems:'center', justifyContent:'center' }}>✕</button>
        <div style={{ width:'100%', height:380, position:'relative', overflow:'hidden' }}>
          <img src={item.img} alt={item.title} style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center', display:'block' }} />
          <div style={{ position:'absolute', bottom:0, left:0, right:0, height:120, background:'linear-gradient(to top,#0d1526,transparent)' }} />
        </div>
        <div style={{ padding:'24px 28px 28px' }}>
          <h2 style={{ fontFamily:BEBAS, fontSize:28, color:'#e2e8f0', margin:'0 0 10px', letterSpacing:'0.05em' }}>{item.title}</h2>
          <p  style={{ fontFamily:MONO, fontSize:12, color:'#a0aec0', lineHeight:'1.9', margin:0 }}>{item.desc}</p>
        </div>
      </div>
      <style>{`@keyframes fadeIn{from{opacity:0}to{opacity:1}} @keyframes popIn{from{opacity:0;transform:scale(.88)}to{opacity:1;transform:scale(1)}}`}</style>
    </div>
  )
}

/* ── Achievements Carousel ── */
function AchievementsCarousel() {
  const [paused, setPaused] = useState(false)
  const [lightbox, setLightbox]   = useState(null)
  const tripled = [...ACHIEVEMENTS, ...ACHIEVEMENTS, ...ACHIEVEMENTS]
  const STEP = 320 // card 300 + gap 20

  return (
    <>
      {lightbox && <Lightbox item={lightbox} onClose={()=>setLightbox(null)} />}
      <div style={{ position:'relative', overflow:'hidden' }} onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>
        {/* fade edges */}
        <div style={{ position:'absolute', left:0,  top:0, bottom:0, width:80, background:`linear-gradient(to right,${BG},transparent)`,  zIndex:2, pointerEvents:'none' }} />
        <div style={{ position:'absolute', right:0, top:0, bottom:0, width:80, background:`linear-gradient(to left,${BG},transparent)`,   zIndex:2, pointerEvents:'none' }} />

        <div style={{ display:'flex', gap:20, width:'max-content', animation:`scroll ${ACHIEVEMENTS.length*4}s linear infinite`, animationPlayState:paused?'paused':'running' }}>
          {tripled.map((item, i) => (
            <div key={i} style={{ width:300, flexShrink:0, background:'linear-gradient(160deg,#0d1526,#080d1a)', border:`1px solid ${BORDER}`, borderRadius:12, overflow:'hidden', transition:'border-color .3s,box-shadow .3s', cursor:'default' }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=YELLOW;e.currentTarget.style.boxShadow='0 8px 30px rgba(245,197,24,0.15)'}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=BORDER;e.currentTarget.style.boxShadow='none'}}>
              <div style={{ position:'relative', cursor:'zoom-in' }} onClick={()=>setLightbox(ACHIEVEMENTS[i%ACHIEVEMENTS.length])}>
                <ImgBox src={item.img} bg={['#1a3a5c','#1a3a2a','#3a2a1a','#2a1a3a'][i%4]} h={180} alt={item.title} />
                <div style={{ position:'absolute', inset:0, zIndex:6, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(0,0,0,0)', transition:'background .25s' }}
                  onMouseEnter={e=>e.currentTarget.style.background='rgba(0,0,0,0.3)'}
                  onMouseLeave={e=>e.currentTarget.style.background='rgba(0,0,0,0)'}>
                  <span style={{ fontSize:20, opacity:0, transition:'opacity .2s' }}
                    onMouseEnter={e=>e.currentTarget.style.opacity='1'}
                    onMouseLeave={e=>e.currentTarget.style.opacity='0'}>🔍</span>
                </div>
              </div>
              <div style={{ padding:'16px 18px 18px' }}>
                <h3 style={{ fontFamily:BEBAS, fontSize:18, color:'#e2e8f0', margin:'0 0 6px', letterSpacing:'0.05em', lineHeight:1.1 }}>{item.title}</h3>
                <p  style={{ fontFamily:MONO, fontSize:10, color:'#718096', lineHeight:'1.7', margin:0 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <style>{`@keyframes scroll{0%{transform:translateX(0)}100%{transform:translateX(-${ACHIEVEMENTS.length*STEP}px)}}`}</style>
      </div>
    </>
  )
}

/* ── Project Card ── */
function ProjectCard({ p, i }) {
  const [ref, inView] = useInView(0.1)
  const [hov, setHov] = useState(false)
  return (
    <div ref={ref} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ background:'linear-gradient(160deg,#0d1526,#080d1a)', border:`1px solid ${hov?YELLOW:BORDER}`, borderRadius:16, padding:14, display:'flex', flexDirection:'column', gap:10, opacity:inView?1:0, transform:inView?'translateY(0) scale(1)':'translateY(28px) scale(.97)', transition:`opacity .5s ease ${i*.07}s,transform .5s ease ${i*.07}s,border-color .2s,box-shadow .2s`, boxShadow:hov?'0 8px 32px rgba(245,197,24,0.12)':'none' }}>
      <div style={{ fontFamily:MONO, fontSize:11, letterSpacing:'0.12em', color:hov?YELLOW:'#a0aec0', textAlign:'center', textTransform:'uppercase', transition:'color .2s' }}>{p.name}</div>
      <ImgBox src={p.img} bg={p.color} h={130} alt={p.name} />
      <button onClick={()=>window.open(p.link,'_blank')} style={{ fontFamily:MONO, fontSize:10, letterSpacing:'0.15em', textTransform:'uppercase', color:hov?BG:YELLOW, background:hov?YELLOW:'transparent', border:`1px solid ${YELLOW}`, borderRadius:6, padding:'9px 0', width:'100%', cursor:'pointer', transition:'all .2s', fontWeight:700 }}>View Project</button>
    </div>
  )
}

/* ── Certificate Card ── */
function CertCard({ c, i }) {
  const [ref, inView] = useInView(0.1)
  const [hov, setHov] = useState(false)
  return (
    <div ref={ref} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ background:'linear-gradient(160deg,#0d1526,#080d1a)', border:`1px solid ${hov?YELLOW:BORDER}`, borderRadius:16, padding:14, display:'flex', flexDirection:'column', gap:10, opacity:inView?1:0, transform:inView?'translateY(0) scale(1)':'translateY(28px) scale(.97)', transition:`opacity .5s ease ${i*.07}s,transform .5s ease ${i*.07}s,border-color .2s,box-shadow .2s`, boxShadow:hov?'0 8px 32px rgba(245,197,24,0.12)':'none' }}>
      <div style={{ fontFamily:MONO, fontSize:10, letterSpacing:'0.1em', color:hov?YELLOW:'#a0aec0', textAlign:'center', textTransform:'uppercase', transition:'color .2s', lineHeight:1.4 }}>{c.title}</div>
      <div style={{ position:'relative' }}>
        <ImgBox src={c.img} bg={c.color} h={130} alt={c.title} />
        <div style={{ position:'absolute', top:8, right:8, fontFamily:MONO, fontSize:8, color:YELLOW, border:'1px solid rgba(245,197,24,0.4)', padding:'2px 6px', background:'rgba(5,8,16,0.85)', zIndex:5 }}>{c.year}</div>
        <div style={{ position:'absolute', bottom:8, left:8, fontFamily:MONO, fontSize:8, color:'#718096', background:'rgba(5,8,16,0.75)', padding:'2px 6px', zIndex:5 }}>{c.org}</div>
      </div>
      <button onClick={()=>window.open(c.link,'_blank')} style={{ fontFamily:MONO, fontSize:10, letterSpacing:'0.15em', textTransform:'uppercase', color:hov?BG:YELLOW, background:hov?YELLOW:'transparent', border:`1px solid ${YELLOW}`, borderRadius:6, padding:'9px 0', width:'100%', cursor:'pointer', transition:'all .2s', fontWeight:700 }}>View Certificate</button>
    </div>
  )
}

/* ── Research Card ── */
function ResearchCard({ item, i, type }) {
  const [ref, inView] = useInView(0.1)
  const [hov, setHov] = useState(false)
  const accent = type==='paper' ? '#4a9eff' : YELLOW
  const rgba   = type==='paper' ? '74,158,255' : '245,197,24'
  return (
    <div ref={ref} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} onClick={()=>window.open(item.link,'_blank')}
      style={{ background:hov?'linear-gradient(135deg,#0d1e38,#0a1428)':'linear-gradient(135deg,#0a1020,#070c18)', border:`1px solid ${hov?accent:BORDER}`, borderLeft:`3px solid ${accent}`, borderRadius:6, padding:'14px 18px', cursor:'pointer', opacity:inView?1:0, transform:inView?'translateX(0)':'translateX(-20px)', transition:`opacity .45s ease ${i*.1}s,transform .45s ease ${i*.1}s,border-color .2s,background .2s,box-shadow .2s`, boxShadow:hov?`0 4px 20px rgba(${rgba},.12)`:'none', display:'flex', alignItems:'center', justifyContent:'space-between', gap:12 }}>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontFamily:MONO, fontSize:11, fontWeight:700, color:hov?'#e2e8f0':'#a0aec0', letterSpacing:'0.03em', lineHeight:'1.5', marginBottom:6, transition:'color .2s', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.title}</div>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ fontFamily:MONO, fontSize:9, color:accent, opacity:.85 }}>{type==='paper'?item.journal:item.office}</span>
          <span style={{ width:3, height:3, borderRadius:'50%', background:'#2d3748' }} />
          <span style={{ fontFamily:MONO, fontSize:9, color:'#4a5568' }}>{item.year}</span>
        </div>
      </div>
      <div style={{ width:28, height:28, flexShrink:0, border:`1px solid ${hov?accent:BORDER}`, borderRadius:4, display:'flex', alignItems:'center', justifyContent:'center', color:hov?accent:'#2d3748', fontSize:13, transition:'all .2s', background:hov?`rgba(${rgba},.08)`:'transparent' }}>↗</div>
    </div>
  )
}

/* ── Journey Timeline ── */
function JourneyTimeline() {
  const ITEM_H = 160, GAP = 28, VISIBLE = 4
  const containerH = ITEM_H * VISIBLE + GAP * (VISIBLE - 1)
  return (
    <div style={{ position:'relative' }}>
      <div style={{ position:'absolute', top:0, left:0, right:0, height:40, background:`linear-gradient(to bottom,${BG2},transparent)`, zIndex:2, pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:60, background:`linear-gradient(to top,${BG2},transparent)`, zIndex:2, pointerEvents:'none' }} />
      <style>{`.jscroll::-webkit-scrollbar{display:none}`}</style>
      <div className="jscroll" style={{ height:containerH, overflowY:'scroll', scrollbarWidth:'none', position:'relative' }}>
        <div style={{ position:'absolute', left:'50%', top:0, bottom:0, width:2, transform:'translateX(-50%)', background:`linear-gradient(to bottom,transparent,${YELLOW} 10%,rgba(245,197,24,0.3) 80%,transparent)` }} className="tl-line" />
        <div style={{ display:'flex', flexDirection:'column', gap:GAP }}>
          {JOURNEY.map((item, i) => {
            const left  = item.side==='left'
            const color = item.status==='past'?'#4a9eff':item.status==='present'?YELLOW:'#555'
            const label = item.status==='future'?'PLANNED':item.status==='present'?'NOW':'DONE'
            return (
              <div key={i} className="tl-item" style={{ display:'flex', justifyContent:left?'flex-start':'flex-end', position:'relative', minHeight:ITEM_H }}>
                <div style={{ width:'calc(50% - 36px)', background:'linear-gradient(135deg,#0d1526,#0a0f1e)', border:`1px solid ${item.status==='present'?YELLOW:BORDER}`, borderRadius:4, padding:'20px 24px', position:'relative', boxShadow:item.status==='present'?'0 0 20px rgba(245,197,24,0.15)':'none' }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 }}>
                    <span style={{ fontFamily:BEBAS, fontSize:28, color }}>{item.year}</span>
                    <span style={{ fontFamily:MONO, fontSize:9, color, border:`1px solid ${color}`, padding:'2px 6px', letterSpacing:'0.1em' }}>{label}</span>
                  </div>
                  <h3 style={{ fontFamily:BEBAS, fontSize:20, color:'#e2e8f0', margin:'0 0 8px', letterSpacing:'0.05em' }}>{item.title}</h3>
                  <p  style={{ fontFamily:MONO, fontSize:11, color:'#718096', lineHeight:'1.7', margin:0 }}>{item.desc}</p>
                  <div className="timeline-dot" style={{ position:'absolute', top:24, [left?'right':'left']:'-41px', width:12, height:12, borderRadius:'50%', background:color, boxShadow:`0 0 12px ${color}`, border:`2px solid ${BG2}` }} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ── Tech Tags ── */
function TechTags() {
  const [ref, inView] = useInView(0.1)
  const [filter, setFilter] = useState('all')
  const cats     = ['all', ...Object.keys(CAT_COLORS)]
  const filtered = filter==='all' ? TECH_TAGS : TECH_TAGS.filter(t=>t.cat===filter)
  return (
    <section id="technologies" style={{ borderTop:`1px solid ${BORDER}`, background:BG }}>
      <div style={{ maxWidth:1200, margin:'0 auto', padding:'100px 6% 80px' }}>
        <SectionHead num="05" tag="STACK" title="EXPERIENCED TECHNOLOGIES" />
        <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:36, marginTop:-24 }}>
          {cats.map(cat => {
            const active = filter===cat
            const c = cat==='all' ? null : CAT_COLORS[cat]
            return (
              <button key={cat} onClick={()=>setFilter(cat)} style={{ fontFamily:MONO, fontSize:9, letterSpacing:'0.15em', textTransform:'uppercase', padding:'6px 14px', cursor:'pointer', border:`1px solid ${active?(c?c.border:YELLOW):BORDER}`, background:active?(c?c.bg:'rgba(245,197,24,0.08)'):'transparent', color:active?(c?c.text:YELLOW):'#4a5568', borderRadius:4, transition:'all .2s' }}>
                {cat==='all'?'All':CAT_COLORS[cat].label}
              </button>
            )
          })}
        </div>
        <div ref={ref} style={{ display:'flex', flexWrap:'wrap', gap:10 }}>
          {filtered.map((tag, i) => {
            const c = CAT_COLORS[tag.cat]
            return (
              <div key={tag.label} style={{ fontFamily:MONO, fontSize:11, letterSpacing:'0.1em', color:c.text, background:c.bg, border:`1px solid ${c.border}`, padding:'7px 16px', borderRadius:4, opacity:inView?1:0, transform:inView?'scale(1)':'scale(.85)', transition:`opacity .4s ease ${i*.03}s,transform .4s ease ${i*.03}s`, cursor:'default' }}
                onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px) scale(1.04)'}}
                onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0) scale(1)'}}>
                {tag.label}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────────────────────
   APP
───────────────────────────────────────────────────────── */
export default function App() {
  const [activeNav, setActiveNav] = useState('About')
  const [menuOpen,  setMenuOpen]  = useState(false)
  const [scrollY,   setScrollY]   = useState(0)
  const [heroRef,   heroInView]   = useInView(0.05)

  useEffect(() => {
    const fn = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = id => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior:'smooth' })
    setMenuOpen(false)
  }

  return (
    <div style={{ background:BG, color:'#e2e8f0', minHeight:'100vh', fontFamily:MONO, overflowX:'hidden' }}>
      <style>{`
        .nav-link{font-family:${MONO};font-size:11px;letter-spacing:.12em;color:#718096;cursor:pointer;border-bottom:2px solid transparent;padding-bottom:2px;transition:color .2s,border-color .2s}
        .nav-link:hover,.nav-link.active{color:${YELLOW};border-bottom-color:${YELLOW}}
        .btn-primary{background:${YELLOW};color:${BG};border:none;font-family:${MONO};font-size:11px;letter-spacing:.15em;font-weight:700;padding:14px 32px;cursor:pointer;text-transform:uppercase;transition:all .2s}
        .btn-primary:hover{background:#ffd700;transform:translateY(-2px);box-shadow:0 8px 20px rgba(245,197,24,.3)}
        .btn-outline{background:transparent;color:${YELLOW};border:1px solid ${YELLOW};font-family:${MONO};font-size:11px;letter-spacing:.15em;padding:14px 32px;cursor:pointer;text-transform:uppercase;transition:all .2s}
        .btn-outline:hover{background:rgba(245,197,24,.08);transform:translateY(-2px)}
        .social-a{display:inline-flex;align-items:center;gap:10px;font-family:${MONO};font-size:11px;letter-spacing:.12em;color:#a0aec0;border:1px solid ${BORDER};padding:14px 28px;text-decoration:none;transition:all .2s}
        .social-a:hover{border-color:${YELLOW};color:${YELLOW};background:rgba(245,197,24,.05)}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes heroFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
        @keyframes glow{0%,100%{opacity:.7}50%{opacity:1}}
        @keyframes fp{0%,100%{transform:translate(-50%,-50%) scale(1);opacity:.8}50%{transform:translate(-50%,-50%) scale(1.3);opacity:1}}
        .tl-line,.timeline-dot{transition:none}
        @media(max-width:900px){.hero-grid{grid-template-columns:1fr!important}.hero-img{display:none!important}.proj-grid{grid-template-columns:repeat(2,1fr)!important}.cert-grid{grid-template-columns:1fr 1fr!important}}
        @media(max-width:600px){.desktop-nav{display:none!important}.mob-btn{display:block!important}.cert-grid{grid-template-columns:1fr!important}.tl-item{justify-content:center!important}.tl-item>div{width:90%!important}.tl-line,.timeline-dot{display:none!important}}
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{ position:'fixed', top:0, left:0, right:0, zIndex:100, background:scrollY>60?'rgba(5,8,16,.98)':'rgba(5,8,16,.82)', backdropFilter:'blur(16px)', borderBottom:`1px solid ${BORDER}`, padding:'0 6%', display:'flex', alignItems:'center', justifyContent:'space-between', height:62, transition:'background .3s' }}>
        <div style={{ fontFamily:BEBAS, fontSize:22, letterSpacing:'0.2em', color:YELLOW, cursor:'pointer' }} onClick={()=>go('about')}>
          MUKESH <span style={{ fontSize:'0.7em' }}>PORTFOLIO</span>
        </div>
        <ul className="desktop-nav" style={{ display:'flex', gap:28, listStyle:'none', margin:0, padding:0 }}>
          {NAV_LINKS.map(l=>(
            <li key={l}><span className={`nav-link${activeNav===l?' active':''}`} onClick={()=>{setActiveNav(l);go(l)}}>{l}</span></li>
          ))}
        </ul>
        <button className="mob-btn" style={{ display:'none', background:'none', border:`1px solid ${BORDER}`, color:YELLOW, padding:'8px 14px', cursor:'pointer', fontFamily:MONO, fontSize:14 }} onClick={()=>setMenuOpen(o=>!o)}>
          {menuOpen?'✕':'☰'}
        </button>
      </nav>

      {menuOpen && (
        <div style={{ position:'fixed', top:62, left:0, right:0, background:BG2, borderBottom:`1px solid ${BORDER}`, zIndex:99, padding:'12px 6%' }}>
          {NAV_LINKS.map(l=>(
            <div key={l} style={{ padding:'14px 0', borderBottom:`1px solid #0d1526`, cursor:'pointer' }} onClick={()=>{setActiveNav(l);go(l)}}>
              <span className="nav-link" style={{ fontSize:13 }}>{l}</span>
            </div>
          ))}
        </div>
      )}

      {/* ── HERO ── */}
      <section id="about" style={{ paddingTop:62, minHeight:'100vh', display:'flex', alignItems:'center', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, opacity:.035, backgroundImage:`linear-gradient(${YELLOW} 1px,transparent 1px),linear-gradient(90deg,${YELLOW} 1px,transparent 1px)`, backgroundSize:'56px 56px' }} />
        <div style={{ position:'absolute', top:'10%', right:'5%', width:500, height:500, background:'radial-gradient(circle,rgba(245,197,24,0.05) 0%,transparent 65%)', pointerEvents:'none' }} />

        <div ref={heroRef} style={{ maxWidth:1200, margin:'0 auto', padding:'60px 6% 80px', width:'100%' }}>
          <div className="hero-grid" style={{ display:'grid', gridTemplateColumns:'1fr 380px', gap:40, alignItems:'flex-end' }}>

            {/* Left text */}
            <div style={{ opacity:heroInView?1:0, transform:heroInView?'translateX(0)':'translateX(-40px)', transition:'opacity .9s ease,transform .9s ease' }}>
              <div style={{ fontFamily:MONO, fontSize:10, letterSpacing:'0.35em', color:YELLOW, marginBottom:20, display:'flex', alignItems:'center', gap:10 }}>
                <span style={{ display:'inline-block', width:30, height:1, background:YELLOW }} /> ROBOT SOFTWARE DEVELOPER
              </div>
              <h1 style={{ fontFamily:BEBAS, fontSize:'clamp(56px,10vw,110px)', lineHeight:.88, margin:'0 0 4px', letterSpacing:'0.02em' }}>
                <span style={{ color:'#a0aec0', fontSize:'0.55em', display:'block', letterSpacing:'0.08em' }}>HI, I AM</span>
                <span style={{ color:'#e2e8f0' }}>MUKESH S</span>
              </h1>
              <div style={{ height:3, width:80, background:YELLOW, margin:'12px 0 20px', boxShadow:'0 0 12px rgba(245,197,24,.6)' }} />
              <div style={{ fontFamily:MONO, fontSize:13, color:'#718096', letterSpacing:'0.05em', marginBottom:28 }}>
                Using AI is common. Building robotics and automation with AI is different.
              </div>
              <p style={{ fontFamily:MONO, fontSize:12, color:'#a0aec0', lineHeight:'2', maxWidth:520, marginBottom:40 }}>
                Building the bridge between intelligent algorithms and physical machines. Focus on <span style={{ color:YELLOW }}>Robot Software Development</span>, autonomous systems, AI & automation. From SLAM to deep learning — I make robots think.
              </p>
              <div style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
                <button className="btn-primary"  onClick={()=>go('journey')}>My Journey ↓</button>
                <button className="btn-outline" onClick={()=>go('contact')}>Contact Me</button>
              </div>
            </div>

            {/* Right — profile photo with orbit rings */}
            <div className="hero-img" style={{ opacity:heroInView?1:0, transform:heroInView?'translateY(0)':'translateY(40px)', transition:'opacity 1.1s ease .3s,transform 1.1s ease .3s', display:'flex', justifyContent:'center', alignItems:'center' }}>
              <div style={{ position:'relative', display:'flex', justifyContent:'center', alignItems:'center', width:340, height:340 }}>
                {/* orbit rings */}
                <div style={{ position:'absolute', inset:-30, borderRadius:'50%', border:'1px dashed rgba(245,197,24,0.25)', animation:'spin 20s linear infinite', pointerEvents:'none' }} />
                <div style={{ position:'absolute', inset:-14, borderRadius:'50%', border:'1px dashed rgba(74,158,255,0.15)', animation:'spin 30s linear infinite reverse', pointerEvents:'none' }} />
                <div style={{ position:'absolute', inset:-46, borderRadius:'50%', border:'3px solid transparent', borderTop:'3px solid rgba(245,197,24,0.5)', borderRight:'3px solid rgba(245,197,24,0.15)', animation:'spin 8s linear infinite', pointerEvents:'none' }} />
                {/* glow */}
                <div style={{ position:'absolute', inset:0, borderRadius:'50%', background:'radial-gradient(circle,rgba(245,197,24,0.12) 0%,transparent 70%)', animation:'glow 3s ease-in-out infinite' }} />
                {/* particles */}
                {[{s:4,a:40,r:190,d:'0s',t:'4s'},{s:3,a:130,r:185,d:'1.2s',t:'5s'},{s:5,a:220,r:192,d:'2s',t:'3.5s'},{s:3,a:310,r:188,d:'.6s',t:'6s'}].map((p,i)=>{
                  const rad = p.a * Math.PI / 180
                  return <div key={i} style={{ position:'absolute', left:`calc(50% + ${Math.cos(rad)*p.r/2}px)`, top:`calc(50% + ${Math.sin(rad)*p.r/2}px)`, width:p.s, height:p.s, borderRadius:'50%', background:YELLOW, animation:`fp ${p.t} ease-in-out ${p.d} infinite`, boxShadow:`0 0 8px ${YELLOW}`, transform:'translate(-50%,-50%)' }} />
                })}
                {/* profile photo circle */}
                <div style={{ width:300, height:300, borderRadius:'50%', border:`3px solid ${YELLOW}`, overflow:'hidden', position:'relative', zIndex:2, boxShadow:'0 0 40px rgba(245,197,24,.25),0 0 80px rgba(245,197,24,.08)', animation:'heroFloat 6s ease-in-out infinite', flexShrink:0 }}>
                  <img src={IMG.profile} alt="Mukesh S" style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center top', display:'block' }} />
                  <div style={{ position:'absolute', inset:0, borderRadius:'50%', background:'radial-gradient(circle at center,transparent 60%,rgba(5,8,16,.35))', pointerEvents:'none' }} />
                </div>
                {/* floating chips */}
                {[{t:'ROS2',top:'10px',left:'-20px'},{t:'AI',top:'50%',right:'-36px',tf:'translateY(-50%)'},{t:'SLAM',bottom:'20px',left:'-10px'},{t:'CV',top:'18%',right:'-20px'}].map((c,i)=>(
                  <div key={c.t} style={{ position:'absolute', top:c.top, bottom:c.bottom, left:c.left, right:c.right, transform:c.tf, background:'rgba(5,8,16,.92)', border:`1px solid ${YELLOW}`, padding:'4px 12px', fontFamily:MONO, fontSize:9, color:YELLOW, letterSpacing:'0.12em', zIndex:4, backdropFilter:'blur(4px)', animation:`fp ${3.5+i*.8}s ease-in-out ${i*.4}s infinite`, boxShadow:`0 0 10px rgba(245,197,24,.1)` }}>{c.t}</div>
                ))}
              </div>
            </div>
          </div>

          {/* Overview box */}
          <div style={{ marginTop:64, padding:'36px 40px', background:'linear-gradient(135deg,#0d1526,#080d1a)', border:`1px solid ${BORDER}`, borderLeft:`3px solid ${YELLOW}`, borderRadius:4, maxWidth:820 }}>
            <div style={{ fontFamily:MONO, fontSize:9, letterSpacing:'0.3em', color:YELLOW, marginBottom:14 }}>OVERVIEW</div>
            <p style={{ fontFamily:MONO, fontSize:13, color:'#a0aec0', lineHeight:'2.1', margin:0 }}>
              I'm a <span style={{ color:'#e2e8f0' }}>Robot Software Developer</span> with a deep passion for building intelligent autonomous systems. Currently a <span style={{ color:YELLOW }}>3rd year B.Tech IT student</span> at Bannari Amman Institute of Technology, Coimbatore, Tamil Nadu. My work sits at the intersection of robotics, artificial intelligence, and automation — designing software that gives machines the ability to perceive, reason, and act in the real world. From low-level embedded firmware to high-level AI pipelines, I engineer the full stack of a robot's mind. I believe the future belongs to machines that <span style={{ color:YELLOW }}>think, adapt, and collaborate</span> — and I'm here to build it.
            </p>
          </div>
        </div>
      </section>

      {/* ── ACHIEVEMENTS ── */}
      <section id="achievements" style={{ borderTop:`1px solid ${BORDER}`, overflow:'hidden' }}>
        <div style={{ padding:'100px 0 80px' }}>
          <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 6%' }}>
            <SectionHead num="02" tag="MILESTONES" title="ACHIEVEMENTS" />
          </div>
          <AchievementsCarousel />
        </div>
      </section>

      {/* ── RESEARCH ── 
      <section id="research" style={{ borderTop:`1px solid ${BORDER}` }}>
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'100px 6% 80px' }}>
          <SectionHead num="03" tag="RESEARCH" title="RESEARCH" />
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1px 1fr', gap:'0 40px' }}>
            
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:24 }}>
                <div style={{ width:8, height:8, borderRadius:'50%', background:'#4a9eff', boxShadow:'0 0 8px #4a9eff' }} />
                <span style={{ fontFamily:MONO, fontSize:11, letterSpacing:'0.2em', color:'#4a9eff', textTransform:'uppercase' }}>Papers Published</span>
                <span style={{ fontFamily:BEBAS, fontSize:20, color:'#4a9eff', marginLeft:4 }}>{PAPERS.length}</span>
              </div>
              {PAPERS.length>0 ? PAPERS.map((p,i)=><ResearchCard key={i} item={p} i={i} type="paper"/>) : <div style={{ fontFamily:MONO, fontSize:10, color:'#2d3748', letterSpacing:'0.12em', padding:'18px 0', borderLeft:`2px solid ${BORDER}`, paddingLeft:16 }}>— NONE YET —</div>}
            </div>
           
            <div style={{ background:BORDER, width:1 }} />
            
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:24 }}>
                <div style={{ width:8, height:8, borderRadius:'50%', background:YELLOW, boxShadow:`0 0 8px ${YELLOW}` }} />
                <span style={{ fontFamily:MONO, fontSize:11, letterSpacing:'0.2em', color:YELLOW, textTransform:'uppercase' }}>Patents</span>
                <span style={{ fontFamily:BEBAS, fontSize:20, color:YELLOW, marginLeft:4 }}>{PATENTS.length}</span>
              </div>
              {PATENTS.length>0 ? PATENTS.map((p,i)=><ResearchCard key={i} item={p} i={i} type="patent"/>) : <div style={{ fontFamily:MONO, fontSize:10, color:'#2d3748', letterSpacing:'0.12em', padding:'18px 0', borderLeft:`2px solid ${BORDER}`, paddingLeft:16 }}>— NONE YET —</div>}
            </div>
          </div>
        </div>
      </section> 
      */}

      {/* ── PROJECTS ── */}
      <section id="projects" style={{ background:BG2, borderTop:`1px solid ${BORDER}` }}>
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'100px 6% 80px' }}>
          <SectionHead num="04" tag="PROJECTS" title="PROJECTS" />
          <div className="proj-grid" style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16 }}>
            {PROJECTS.map((p,i)=><ProjectCard key={p.name} p={p} i={i} />)}
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGIES ── */}
      <TechTags />

      {/* ── JOURNEY ── */}
      <section id="journey" style={{ background:BG2, borderTop:`1px solid ${BORDER}` }}>
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'100px 6% 80px' }}>
          <SectionHead num="06" tag="STORY" title="MY JOURNEY" />
          <JourneyTimeline />
        </div>
      </section>

      {/* ── CERTIFICATES ── */}
      <section id="certificates" style={{ borderTop:`1px solid ${BORDER}` }}>
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'100px 6% 80px' }}>
          <SectionHead num="07" tag="CREDENTIALS" title="CERTIFICATES" />
          <div className="cert-grid" style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14 }}>
            {CERTIFICATES.map((c,i)=><CertCard key={i} c={c} i={i} />)}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ background:BG2, borderTop:`1px solid ${BORDER}` }}>
        <div style={{ maxWidth:700, margin:'0 auto', padding:'100px 6% 80px', textAlign:'center' }}>
          <SectionHead num="08" tag="CONNECT" title="CONTACT" />
          <p style={{ fontFamily:MONO, fontSize:12, color:'#718096', lineHeight:'2', marginBottom:48, marginTop:-24 }}>
            Open to collaborations, research partnerships, and building the next generation of intelligent robots. Let's connect.
          </p>
          <div style={{ display:'flex', justifyContent:'center', gap:12, flexWrap:'wrap', marginBottom:40 }}>
            <a className="social-a" href="https://www.linkedin.com/in/mukesh-s-861a67326" target="_blank" rel="noreferrer">💼 LINKEDIN</a>
            <a className="social-a" href="https://github.com/Mukesh-2006x/" target="_blank" rel="noreferrer">🐙 GITHUB</a>
            <a className="social-a" href="https://drive.google.com/file/d/1JjhLpDgTdXccPXKlNv0WgbASmbFFUnRH/view?usp=sharing" target="_blank" rel="noreferrer">🐙 Download Resume</a>
          </div>
          <button className="btn-primary" style={{ fontSize:12, padding:'16px 48px' }} onClick={()=>window.location.href='mailto:mukesh2006xorg@gmail.com'}>
            INITIATE CONTACT →
          </button>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop:`1px solid ${BORDER}`, padding:'22px 6%', display:'flex', justifyContent:'center' }}>
        <div style={{ fontFamily:BEBAS, fontSize:17, color:YELLOW, letterSpacing:'0.2em' }}>MUKESH PORTFOLIO</div>
      </footer>
    </div>
  )
}
