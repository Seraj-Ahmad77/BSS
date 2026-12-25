import { useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import { courses, teachers } from './data.js'
import { card, cta } from './ui.js'

const label = 'grid gap-[5px] font-semibold'
const field = 'w-full rounded-[3px] border border-[#d8cfb6] bg-white p-3 font-normal focus:border-gold focus:outline-3 focus:outline-[#ead9ae]'

const empty = { name: '', mobile: '', course: courses[0].title, message: '', to: teachers[0].phone }

export default function EnquiryForm() {
  const [form, setForm] = useState(empty)
  const [note, setNote] = useState('')
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const text = `Admission Enquiry\nNaam: ${form.name}\nMobile: ${form.mobile}\nCourse: ${form.course}\nSandesh: ${form.message}`
    window.open(`https://wa.me/91${form.to}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    setNote('WhatsApp khul raha hai. Wahan "Send" dabana zaroori hai.')
  }

  return (
    <form className={`${card} mx-auto grid max-w-[520px] gap-3.5`} onSubmit={submit}>
      <label className={label}>Student ka naam
        <input className={field} name="name" value={form.name} onChange={change} required />
      </label>
      <label className={label}>Mobile number
        <input className={field} name="mobile" type="tel" pattern="[6-9][0-9]{9}" title="10 ank ka mobile number" value={form.mobile} onChange={change} required />
      </label>
      <label className={label}>Course
        <select className={field} name="course" value={form.course} onChange={change}>
          {courses.map((c) => <option key={c.title}>{c.title}</option>)}
        </select>
      </label>
      <label className={label}>Kise bhejein
        <select className={field} name="to" value={form.to} onChange={change}>
          {teachers.map((t) => <option key={t.phone} value={t.phone}>{t.name} ({t.subjects.join(', ')})</option>)}
        </select>
      </label>
      <label className={label}>Sandesh (optional)
        <textarea className={field} name="message" rows="3" value={form.message} onChange={change} />
      </label>
      <button className={cta} type="submit"><FaWhatsapp /> WhatsApp par bhejein</button>
      {note && <p className="my-2" role="status">{note}</p>}
    </form>
  )
}
