import { useState } from 'react'

export default function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const onChange = (e) => setValues(v => ({ ...v, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!values.name || !values.email || !values.message) return alert('Please fill all fields.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return alert('Enter a valid email.')
    setStatus('loading')
    // simulate POST
    await new Promise(r => setTimeout(r, 800))
    setStatus('success')
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3" aria-labelledby="contact-heading">
      <div>
        <label className="block text-sm text-slate-700" htmlFor="name">Name</label>
        <input id="name" name="name" value={values.name} onChange={onChange} className="mt-1 w-full rounded bg-white border border-slate-300 px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm text-slate-700" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={values.email} onChange={onChange} className="mt-1 w-full rounded bg-white border border-slate-300 px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm text-slate-700" htmlFor="message">Message</label>
        <textarea id="message" name="message" value={values.message} onChange={onChange} rows="4" className="mt-1 w-full rounded bg-white border border-slate-300 px-3 py-2" />
      </div>
      <button type="submit" disabled={status==='loading'} className="rounded bg-accent px-4 py-2 text-white hover:opacity-90 disabled:opacity-60">
        {status==='success' ? 'Sent ✅' : status==='loading' ? 'Sending…' : 'Send'}
      </button>
    </form>
  )
}