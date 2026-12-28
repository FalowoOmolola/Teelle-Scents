import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'

export function StoryBanner() {
  return <section className="story-banner"><div className="story-photo"/><div className="story-overlay"/><div className="story-copy"><span className="eyebrow">FEEL THE LUXURY</span><h2>Let your scent<br/>tell your <em>story.</em></h2><p>A beautiful fragrance is a memory<br/>you can carry with you.</p><Link to="/story" className="button button-light">Discover our story <Icon name="arrow"/></Link></div><div className="story-caption">A STUDY IN SOFTNESS <span>—</span> LAGOS, NIGERIA</div></section>
}

export function PromiseStrip() {
  return <section className="promise-strip"><div><Icon name="leaf"/><span><b>Thoughtfully crafted</b><small>Considered ingredients</small></span></div><i/><div><Icon name="box"/><span><b>Beautifully wrapped</b><small>A gift in every detail</small></span></div><i/><div><Icon name="truck"/><span><b>Delivered with care</b><small>Across Nigeria</small></span></div><i/><div><Icon name="headphones"/><span><b>Here to help</b><small>Personal fragrance advice</small></span></div></section>
}

const reviews = [
  { quote: <>It feels like the kind of fragrance people remember.<br/>Soft, warm, and completely <em>my own.</em></>, name: 'AMARA O.', place: 'LAGOS' },
  { quote: <>The scent is beautiful, and the whole experience feels <em>so considered.</em></>, name: 'ZAINAB A.', place: 'ABUJA' },
  { quote: <>I found the one I reach for every day. It feels like <em>me.</em></>, name: 'TOLU M.', place: 'LAGOS' },
]

export function Testimonial() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => setActive((current) => (current + 1) % reviews.length), 5200)
    return () => window.clearInterval(timer)
  }, [])

  return <section className="testimonial">
    <div className="testimonial-flower flower-left" aria-hidden="true">✳</div>
    <div className="testimonial-content w-[min(82vw,640px)]">
      <span className="eyebrow">NOTES FROM OUR COMMUNITY</span>
      <h2>Loved by fragrance lovers</h2>
      <div className="stars" aria-label="Five stars">★★★★★</div>
      <div className="overflow-hidden" aria-live="polite">
        <div className="flex transition-transform duration-700 ease-in-out motion-reduce:transition-none" style={{ transform: `translateX(-${active * 100}%)` }}>
          {reviews.map((review, index) => <div className="min-w-full" key={review.name} aria-hidden={active !== index}>
            <blockquote>{review.quote}</blockquote>
            <p className="reviewer">{review.name} <span>·</span> {review.place}</p>
          </div>)}
        </div>
      </div>
      <div className="mt-[18px] flex justify-center gap-2">{reviews.map((review, index) => <button key={review.name} type="button" className={`h-2 w-2 rounded-full transition-colors ${active === index ? 'bg-[#B98578]' : 'bg-[#641B2D]'}`} aria-label={`Show review from ${review.name}`} aria-current={active === index ? 'true' : undefined} onClick={() => setActive(index)}/>)}</div>
    </div>
    <div className="testimonial-flower flower-right" aria-hidden="true">✳</div>
  </section>
}
