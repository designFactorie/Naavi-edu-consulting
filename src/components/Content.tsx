import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

type Pair = { title: string; text: string }

export function Intro({label, copy}: {label: string; copy: string[]}) {
  return <section className="intro">
    <div className="wrap">
      <div className="eyebrow">{label}</div>
      <h1>{copy[0]}</h1>
      {copy.slice(1).map(p => <p key={p}>{p}</p>)}
    </div>
  </section>
}

export function Entries({items, links}: {items: Pair[]; links?: string[]}) {
  return <div className="entries">{items.map(({title,text},i) =>
    <article key={title}>
      <h3>{links ? <Link to={links[i]}>{title} <ArrowUpRight size={20}/></Link> : title}</h3>
      <p>{text}</p>
    </article>)}</div>
}

export function FAQ({items}: {items: Pair[]}) {
  return <div className="questions">{items.map(({title,text}) =>
    <details key={title}><summary>{title}<Plus size={21}/></summary><p>{text}</p></details>)}</div>
}

export function Action({to, text}: {to: string; text: string}) {
  return <Link className="button" to={to}>{text}<ArrowRight size={18}/></Link>
}
