import ContactForm from '../components/ContactForm.jsx'

export default function Contact() {
  return (
    <main className="container py-10">
      <h1 id="contact-heading" className="text-3xl font-bold">Contact</h1>
      <p className="mt-2 text-slate-600">Drop a message and we’ll get back.</p>
      <div className="mt-6 max-w-xl">
        <ContactForm />
      </div>
    </main>
  )
}