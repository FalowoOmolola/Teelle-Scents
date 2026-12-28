import { useState } from 'react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import Icon from '../components/Icon'
import { db } from '../firebase'

const inputClass = 'w-full border border-[#641B2D] bg-[#120D0E] px-3 py-3 text-sm text-[#E8D6C5] outline-[#B98578] placeholder:text-[#B98578]/70'
const labelClass = 'flex flex-col gap-2 text-xs text-[#B98578]'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const sendMessage = async (event) => {
    event.preventDefault(); setSending(true); setError('')
    const form = event.currentTarget
    const formData = new FormData(form)
    try {
      await addDoc(collection(db, 'contactMessages'), { name: String(formData.get('name') || '').trim(), email: String(formData.get('email') || '').trim(), topic: String(formData.get('topic') || '').trim(), message: String(formData.get('message') || '').trim(), createdAt: serverTimestamp(), isRead: false })
      form.reset(); setSent(true)
    } catch { setError('Your message could not be sent right now. Please try again in a moment.') }
    finally { setSending(false) }
  }
  return <main className="mx-auto max-w-[1300px] px-[7vw] py-12 text-[#E8D6C5] md:py-16"><div className="mb-12 text-center"><span className="text-[9px] uppercase tracking-[0.25em] text-[#B98578]">WE’RE HERE FOR YOU</span><h1 className="mt-3 font-serif text-5xl">Let’s talk <em>scent.</em></h1><p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#B98578]">Need a little guidance? We’d love to help you find your next favourite.</p></div><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16"><section className="border border-[#641B2D] bg-[#390B18]/35 p-6 sm:p-8"><span className="text-[9px] uppercase tracking-[0.25em] text-[#B98578]">A PERSONAL NOTE</span><h2 className="mt-3 font-serif text-3xl">Tell us what<br/>you’re looking for.</h2><p className="mt-4 text-sm leading-6 text-[#B98578]">Questions about a fragrance, a gift, or an order? Send us a note and our team will get back to you.</p><div className="mt-7 grid gap-5"><div className="flex items-center gap-3"><Icon name="headphones"/><span><b className="block text-sm">Fragrance advice</b><small className="text-xs text-[#B98578]">We can help you explore notes and moods.</small></span></div><div className="flex items-center gap-3"><Icon name="truck"/><span><b className="block text-sm">Orders and delivery</b><small className="text-xs text-[#B98578]">Include your order details so we can help.</small></span></div></div></section><form className="grid content-start gap-5" onSubmit={sendMessage}><label className={labelClass}>Your name<input className={inputClass} required maxLength="120" name="name" placeholder="How should we address you?"/></label><label className={labelClass}>Email address<input className={inputClass} required maxLength="254" type="email" name="email" placeholder="you@example.com"/></label><label className={labelClass}>What can we help with?<select className={inputClass} name="topic"><option>Choosing a fragrance</option><option>An existing order</option><option>A gift</option><option>Something else</option></select></label><label className={labelClass}>Your message<textarea className={inputClass} required maxLength="6000" name="message" rows="5" placeholder="Tell us a little more…"/></label><button className="flex w-fit items-center gap-5 bg-[#641B2D] px-5 py-3 text-xs transition hover:bg-[#B98578] hover:text-[#120D0E]" disabled={sending}>{sending ? 'Sending…' : sent ? 'Send another note' : 'Send your note'} <span aria-hidden="true">↗</span></button>{error && <p role="alert" className="text-sm text-[#E8D6C5]">{error}</p>}{sent && <p className="text-sm text-[#B98578]">Thank you. Your message was sent to the Teelle Scent team.</p>}</form></div></main>
}
