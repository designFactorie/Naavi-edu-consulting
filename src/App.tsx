import { useEffect, useState } from 'react'
import { BrowserRouter, Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Home from './pages/Home'
import Contact from './pages/Contact'
import { About, Approach, Programmes, Questions } from './pages/Overview'
import { Services, Service } from './pages/Services'
import { metadata, pages } from './seo'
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

export function Site() {
  const {pathname,hash} = useLocation()
  const path = pathname.replace(/\/*$/, '/')
  useEffect(()=>{
    if (pages[path]) {
      const {title, description, url} = metadata(path)
      document.title = title
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
      for (const [key, value] of Object.entries({description, 'og:title': title, 'og:description': description, 'og:url': url})) {
        document.querySelector('meta[name="'+key+'"],meta[property="'+key+'"]')?.setAttribute('content', value)
      }
    }
    const target = document.getElementById(hash.slice(1))
    if(target) target.scrollIntoView()
    else window.scrollTo(0,0)
  },[path,hash])
  return <>
    <Header key={pathname+hash}/>
    <main>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/services/edutech" element={<Navigate to="/edutech/" replace/>}/>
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
      {path!=='/contact/' && <section className="band"><div className="wrap closing">
        <h2>Let’s make education better, together.</h2><Action to="/contact" text="Let’s Work Together"/>
      </div></section>}
    </main>
    <footer className="wrap">
      <div className="footer-brand"><Brand/></div>
      {[links,extras].map(group=><div className="footer-links" key={group[0][0]}>{group.map(([url,title])=><Link key={url} to={url}>{title}</Link>)}</div>)}
      <div className="footer-contact"><a href="mailto:naavieduconsulting@gmail.com">naavieduconsulting@gmail.com</a>
        <a href="tel:+919606981268">+91-9606981268</a>
        <p>© {new Date().getFullYear()} Naavi Edu Consulting</p></div>
    </footer>
  </>
}

export default function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/,'')}><Site/></BrowserRouter>
}
export { pages, metadata, origin, brand } from './seo'
