import data from '../content.json'
import { Entries, FAQ, Intro } from '../components/Content'

export function About() {
  return <>
    <Intro label="About Naavi" copy={data.about}/>
    <section className="wrap block"><Entries items={data.purpose}/></section>
    <section className="tint"><div className="wrap block"><h2>What Makes Naavi Different?</h2><Entries items={data.difference}/></div></section>
    <section className="wrap block" id="why"><div className="eyebrow">Why partner with Naavi?</div>
      <h2>{data.why}</h2><Entries items={data.benefits}/></section>
  </>
}

export function Approach() {
  return <>
    <Intro label="Our Approach" copy={data.approach}/>
    <section className="wrap block">
      {data.steps.map(({title,text},i) => <article className="split step" key={title}>
        <div className="eyebrow">0{i+1} · {title.split(' – ')[0]}</div>
        <div><h3>{title.split(' – ')[1]}</h3><p>{text}</p></div>
      </article>)}
      <p>{data.commitment}</p>
    </section>
    <section className="tint" id="partners"><div className="wrap block">
      <div className="eyebrow">Who We Work With</div><h2>{data.partners[0]}</h2>
      <p>{data.partners[1]}</p><Entries items={data.audiences}/>
    </div></section>
  </>
}

export function Programmes() {
  const links = [1,5,4,0,2,6,6].map(i => '/services/'+data.services[i].slug)
  return <>
    <Intro label="Naavi Programmes & Signature Initiatives" copy={data.programmes}/>
    <section className="wrap block"><Entries items={data.initiatives} links={links}/></section>
  </>
}

export function Questions() {
  return <>
    <Intro label="Frequently Asked Questions" copy={['Working with Naavi']}/>
    <section className="wrap block"><FAQ items={data.faq}/></section>
  </>
}
