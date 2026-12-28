import { useState } from 'react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import Icon from '../components/Icon'
import { db } from '../firebase'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const sendMessage = async (event) => {
    event.preventDefault()
    setSending(true)
    setError('')
    const form = event.currentTarget
    const formData = new FormData(form)
    try {
      await addDoc(collection(db, 'contactMessages'), {
        name: String(formData.get('name') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        topic: String(formData.get('topic') || '').trim(),
        message: String(formData.get('message') || '').trim(),
        createdAt: serverTimestamp(),
        isRead: false,
      })
      form.reset()
      setSent(true)
    } catch {
      setError('Your message could not be sent right now. Please try again in a moment.')
    } finally {
      setSending(false)
    }
  }

  return <main className="inner-page contact-page">
    <div className="page-intro"><span className="eyebrow">WE’RE HERE FOR YOU</span><h1>Let’s talk <em>scent.</em></h1><p>Need a little guidance? We’d love to help you find your next favourite.</p></div>
    <div className="contact-layout">
      <section className="contact-details"><span className="eyebrow">A PERSONAL NOTE</span><h2>Tell us what<br/>you’re looking for.</h2><p>Questions about a fragrance, a gift, or an order? Send us a note and our team will get back to you.</p><div className="contact-detail"><Icon name="headphones"/><span><b>Fragrance advice</b><small>We can help you explore notes and moods.</small></span></div><div className="contact-detail"><Icon name="truck"/><span><b>Orders and delivery</b><small>Include your order details so we can help.</small></span></div></section>
      <form className="contact-form" onSubmit={sendMessage}>
        <label>Your name<input required maxLength="120" name="name" placeholder="How should we address you?"/></label>
        <label>Email address<input required maxLength="254" type="email" name="email" placeholder="you@example.com"/></label>
        <label>What can we help with?<select name="topic"><option>Choosing a fragrance</option><option>An existing order</option><option>A gift</option><option>Something else</option></select></label>
        <label>Your message<textarea required maxLength="6000" name="message" rows="5" placeholder="Tell us a little more…"/></label>
        <button className="button button-dark" disabled={sending}>{sending ? 'Sending…' : sent ? 'Send another note' : 'Send your note'} <span aria-hidden="true">↗</span></button>
        {error && <p role="alert" className="form-error">{error}</p>}
        {sent && <p className="form-success">Thank you. Your message was sent to the Teelle Scent team.</p>}
      </form>
    </div>
  </main>
}
