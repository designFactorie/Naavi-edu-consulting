import { useSearchParams } from 'react-router-dom'
import { useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import data from '../content.json'
import { Intro } from '../components/Content'

const email = 'naavieduconsulting@gmail.com'
const autocomplete = ['name','organization','organization-title','email','tel','address-level2']
export default function Contact() {
  const [params] = useSearchParams()
  const index = data.services.findIndex(s => s.slug === params.get('service'))
  const [draft,setDraft] = useState('')
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const body = data.fields.map(label => label+': '+fields.get(label)).join('\n')
    setDraft(body)
    window.location.href = 'mailto:'+email+'?subject='+encodeURIComponent('Enquiry – '+fields.get(data.fields[6]))+'&body='+encodeURIComponent(body)
  }
  return <>
    <Intro label="Contact Us" copy={data.contact.slice(0,3)}/>
    <section className="wrap block split">
      <div><h2>{data.contact[3]}</h2><h3>Naavi Edu Consulting</h3>
        <p>Karnataka, India</p>
        <a className="row" href={'mailto:'+email}>{email}<ArrowUpRight/></a>
        <a className="row" href="tel:+919606981268">+91 9606981268 <ArrowUpRight/></a>
        <a className="row" href="https://www.naavieduconsulting.com">www.naavieduconsulting.com <ArrowUpRight/></a>
      </div>
      <div><h2>Institutional Enquiry Form</h2>
        <form onSubmit={prepare} onChange={()=>setDraft('')}>
          {data.fields.map((label,i) => <label key={label}>{label}
            {i===6 ? <select required name={label} defaultValue={data.interests[[0,1,4,2,3,5,6,8][index]] || ''}>
              <option disabled value="">Select an area</option>
              {data.interests.map(x => <option key={x}>{x}</option>)}
            </select> : i===7 ? <textarea required rows={5} name={label}/> :
              <input type={i===3?'email':i===4?'tel':'text'} autoComplete={autocomplete[i]} required={[0,3].includes(i)} name={label}/>}
          </label>)}
          <p>Include your name, email, area of interest and requirements. Your email app will open so you can review and send your enquiry.</p>
          <button className="button">Submit Enquiry <ArrowUpRight size={18}/></button>
          {draft && <div role="status"><p>Send the draft in your email app. If it didn’t open, copy the details below and email {email}.</p>
            <textarea aria-label="Enquiry draft" readOnly rows={9} value={draft} onFocus={e=>e.target.select()}/></div>}
        </form>
      </div>
    </section>
  </>
}
