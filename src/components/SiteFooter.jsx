import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function SiteFooter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  return <footer id="footer"><div className="footer-main">
    <div className="footer-brand"><Link className="wordmark footer-wordmark" to="/"><span className="wordmark-mark">T</span><span className="wordmark-name">TEELLE<small>S C E N T</small></span></Link><p>Scents that stay with you.<br/>Stories that stay forever.</p><div className="social-links"><a href="https://instagram.com" aria-label="Instagram">ig</a><a href="https://pinterest.com" aria-label="Pinterest">p</a><a href="https://tiktok.com" aria-label="TikTok">tk</a></div></div>
    <div className="footer-column"><h3>DISCOVER</h3><Link to="/shop">Shop all</Link><Link to="/shop?for=her">For her</Link><Link to="/shop?for=him">For him</Link><Link to="/shop">Discovery sets</Link></div>
    <div className="footer-column"><h3>THE HOUSE</h3><Link to="/story">Our story</Link><Link to="/journal">Journal</Link><Link to="/contact">Find your scent</Link><Link to="/contact">Get in touch</Link></div>
    <div className="newsletter"><h3>A NOTE FROM TEELLE SCENT</h3><p>New scents, little rituals, and a first look at what’s coming.</p><form onSubmit={(event) => { event.preventDefault(); if (email.trim()) setSubscribed(true) }}><label className="sr-only" htmlFor="newsletter-email">Your email address</label><input id="newsletter-email" type="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} required/><button aria-label="Subscribe">↗</button></form>{subscribed && <span className="subscribe-success">You’re on the list. See you in your inbox.</span>}</div>
  </div><div className="footer-bottom"><span>© 2026 TEELLE SCENT</span><span>MADE WITH INTENTION IN LAGOS</span><div><a href="#footer">Privacy</a><a href="#footer">Terms</a></div></div></footer>
}
