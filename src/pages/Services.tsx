import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Action, Intro, FAQ } from '../components/Content'
import data from '../content.json'

export function Services() {
  return <>
    <Intro label="Our Services" copy={['Our Three Flagship Divisions',data.direction[3]]}/>
    {data.divisions.map((d,i) => <section className="wrap block split ruled" id={'division-'+i} key={d.title}>
      <div><div className="eyebrow">Division 0{i+1}</div><h2>{d.title}</h2>
        <p>{d.description}</p></div>
      <div><h3>{d.headline}</h3>{d.intro.map(p => <p key={p}>{p}</p>)}
        {d.services.map(index => <Link className="row" key={index} to={'/services/'+data.services[index].slug}>
          {data.services[index].title}<ArrowUpRight/></Link>)}
        {i===2 && <Link className="row" to="/edutech">Naavi EduTech Solutions <ArrowUpRight/></Link>}
      </div>
    </section>)}
  </>
}

export function Service({tech=false}: {tech?: boolean}) {
  const {slug} = useParams()
  const service = data.services.find(s => s.slug === (tech ? 'edutech' : slug))
  if (!service) return <Navigate to="/services" replace/>
  return <>
    <Intro label={service.title} copy={[service.headline,...service.intro]}/>
    <div className="wrap block split">
      <aside><Link to="/services">← All services</Link><h2>{service.title}</h2>
        <Action to={'/contact?service='+service.slug} text="Enquire now"/></aside>
      <div>{service.groups.map(g =>
        <section key={g.title} className="group">
          {g.items.length ? <h3>{g.title}</h3> : <h2>{g.title}</h2>}
          {g.intro.map(p => <p key={p}>{p}</p>)}
          {!!g.items.length && <ul>{g.items.map(item => <li key={item}>{item}</li>)}</ul>}
          {g.after.map(p => <p key={p}>{p}</p>)}
        </section>)}
        <h2>Frequently asked questions</h2><FAQ items={service.faq}/>
      </div>
    </div>
  </>
}
