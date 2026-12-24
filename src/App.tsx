import { useEffect, useState } from 'react'
import { BrowserRouter, Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Home from './pages/Home'
import Contact from './pages/Contact'
import { About, Approach, Programmes, Questions } from './pages/Overview'
import { Services, Service } from './pages/Services'
import data from './content.json'
import { Action } from './components/Content'

const links = [
  ['/','Home'], ['/about','About Naavi'], ['/services','Services'],
  ['/edutech','EduTech'], ['/approach','Our Approach'], ['/programmes','Programmes']
]
const extras = [['/approach#partners','Who We Work With'], ['/about#why','Why Naavi?'], ['/faq','FAQs'], ['/contact','Contact Us']]

function Brand() {
  return <Link className="brand" to="/">
    <img src={import.meta.env.BASE_URL+'Naavi-edu-logo.png'} alt="Naavi Edu Consulting" width="675" height="212"/>
  </Link>
}

function Header() {
  const [open,setOpen] = useState(false)
  return <header onKeyDown={e=>{if(e.key==='Escape') setOpen(false)}}>
    <div className="wrap top">
      <Brand/>
      <nav id="nav" className={open?'open':''}>
        {[...links,...extras].map(([url,title]) => <NavLink key={url} to={url} onClick={()=>setOpen(false)}>{title}</NavLink>)}
      </nav>
      <Link className="button" to="/contact">Let’s Work Together <ArrowUpRight size={18}/></Link>
      <button className="toggle" aria-label="Toggle navigation" aria-expanded={open} aria-controls="nav" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
  </header>
}

function Site() {
  const {pathname,hash} = useLocation()
  useEffect(()=>{
    const title = [...links,...extras].find(([url])=>url===pathname)?.[1]
      ?? data.services.find(s=>pathname==='/services/'+s.slug)?.title
    document.title = title && pathname!=='/' ? title+' | Naavi Edu Consulting' : 'Naavi Edu Consulting'
    const target = document.getElementById(hash.slice(1))
    if(target) target.scrollIntoView()
    else window.scrollTo(0,0)
  },[pathname,hash])
  return <>
    <Header key={pathname+hash}/>
    <main>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/services/:slug" element={<Service/>}/>
        <Route path="/edutech" element={<Service tech/>}/>
        <Route path="/approach" element={<Approach/>}/>
        <Route path="/programmes" element={<Programmes/>}/>
        <Route path="/faq" element={<Questions/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/courses" element={<Navigate to="/services" replace/>}/>
        <Route path="/admissions" element={<Navigate to="/contact" replace/>}/>
        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
      {pathname!=='/contact' && <section className="band"><div className="wrap closing">
        <h2>Let’s make education better, together.</h2><Action to="/contact" text="Let’s Work Together"/>
      </div></section>}
    </main>
    <footer className="wrap">
      <div className="footer-brand"><Brand/></div>
      {[links,extras].map(group=><div className="footer-links" key={group[0][0]}>{group.map(([url,title])=><Link key={url} to={url}>{title}</Link>)}</div>)}
      <div className="footer-contact"><a href="mailto:naavieduconsulting@gmail.com">naavieduconsulting@gmail.com</a>
        <a href="tel:+919606981268">+91 9606981268</a>
        <p>© {new Date().getFullYear()} Naavi Edu Consulting</p></div>
    </footer>
  </>
}

export default function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/,'')}><Site/></BrowserRouter>
}
