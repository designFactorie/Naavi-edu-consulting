import { Link } from 'react-router-dom'
import { BookOpen, Landmark, Sprout, ArrowUpRight } from 'lucide-react'
import photo from '../assets/faculty-workshop.webp'
import data from '../content.json'
import { Action, Entries, FAQ } from '../components/Content'

const icons = [BookOpen, Landmark, Sprout]
const paths = ['faculty-training','curriculum','leadership','school-improvement','school-setup'].map(s => '/services/'+s).concat('/edutech')

export default function Home() {
  return <>
    <section className="hero wrap">
      <div>
        <div className="eyebrow">Naavi Edu Consulting</div>
        <h1>Better People.<br/>Stronger Institutions.<br/><em>Meaningful Education.</em></h1>
        <p>We work with schools, colleges and educational organisations to develop educators, strengthen leadership and improve the way institutions work.</p>
        <div className="actions">
          <Action to="/services" text="Explore Our Services"/>
          <Link className="secondary" to="/about">About Naavi <ArrowUpRight size={19}/></Link>
        </div>
      </div>
      <div className="portrait">
        <img src={photo} alt="A facilitator uses a flip chart to lead a workshop for educators"/>
        <span className="tiles" aria-hidden="true"/>
      </div>
    </section>
    <section className="band" aria-label="Our three flagship divisions">
      <div className="wrap divisions">{data.divisions.map((d,i) => {
        const Icon = icons[i]
        return <Link key={d.title} to={'/services#division-'+i}>
          <Icon size={37} strokeWidth={1.45}/>
          <div><h3>{d.title}</h3><p>{d.summary}</p></div>
          <ArrowUpRight size={18}/>
        </Link>
      })}</div>
    </section>
    <section className="wrap block split">
      <h2>{data.home[0]}</h2>
      <div>{data.home.slice(1).map(p => <p key={p}>{p}</p>)}</div>
    </section>
    <section className="tint"><div className="wrap block">
      <div className="eyebrow">What We Do</div>
      <h2>{data.direction[0]}</h2>
      {data.direction.slice(1).map(p => <p key={p}>{p}</p>)}
      <Entries items={data.areas} links={paths}/>
    </div></section>
    <section className="wrap block split">
      <div><h2>Frequently asked questions</h2><Action to="/faq" text="All questions"/></div>
      <FAQ items={data.faq.slice(0,4)}/>
    </section>
  </>
}
