import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'

export function StoryBanner() {
  return <section className="relative flex min-h-[370px] items-center overflow-hidden bg-[#390B18] px-[8vw] text-[#E8D6C5] md:min-h-[460px]">
    <img className="absolute inset-0 h-full w-full object-cover opacity-50" src="/images/hero-soft.jpg" alt="Soft perfume and flower still life"/>
    <div className="absolute inset-0 bg-gradient-to-r from-[#120D0E]/95 via-[#390B18]/70 to-transparent"/>
    <div className="relative max-w-md"><span className="text-[8px] uppercase tracking-[0.25em] text-[#B98578]">FEEL THE LUXURY</span><h2 className="mt-4 font-serif text-5xl leading-[.95]">Let your scent<br/>tell your <em className="text-[#B98578]">story.</em></h2><p className="mt-4 text-sm leading-6 text-[#E8D6C5]">A beautiful fragrance is a memory<br/>you can carry with you.</p><Link to="/story" className="mt-6 inline-flex items-center gap-3 bg-[#E8D6C5] px-5 py-3 text-xs text-[#120D0E]">Discover our story <Icon name="arrow"/></Link></div>
    <div className="absolute bottom-6 right-[7vw] text-[8px] tracking-[0.15em] text-[#E8D6C5]/70">A STUDY IN SOFTNESS <span className="mx-2 text-[#B98578]">—</span> LAGOS, NIGERIA</div>
  </section>
}

export function PromiseStrip() {
  const promises = [['leaf', 'Thoughtfully crafted', 'Considered ingredients'], ['box', 'Beautifully wrapped', 'A gift in every detail'], ['truck', 'Delivered with care', 'Across Nigeria'], ['headphones', 'Here to help', 'Personal fragrance advice']]
  return <section className="grid grid-cols-2 gap-5 border-y border-[#641B2D] bg-[#390B18] px-[7vw] py-7 text-[#E8D6C5] md:grid-cols-4 md:gap-4 md:py-8">{promises.map(([icon, heading, caption], index) => <div key={heading} className={`flex items-center gap-3 ${index > 0 ? 'md:border-l md:border-[#641B2D] md:pl-5' : ''}`}><Icon name={icon} className="h-6 w-6 shrink-0 md:h-7 md:w-7"/><span className="flex flex-col gap-1"><b className="font-serif text-sm">{heading}</b><small className="text-[8px] text-[#B98578]">{caption}</small></span></div>)}</section>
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

  return <section className="relative grid min-h-[280px] place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#390B18,#120D0E_70%)] px-5 py-12 text-center text-[#E8D6C5] sm:min-h-[300px] sm:py-16">
    <div className="pointer-events-none absolute -bottom-12 -left-1 text-[150px] text-[#641B2D]/50">✳</div><div className="pointer-events-none absolute -right-1 -top-12 text-[150px] text-[#641B2D]/50">✳</div>
    <div className="relative w-[min(82vw,640px)]"><span className="text-[8px] uppercase tracking-[0.25em] text-[#B98578]">NOTES FROM OUR COMMUNITY</span><h2 className="mt-3 font-serif text-2xl sm:text-3xl">Loved by fragrance lovers</h2><div className="my-4 text-xs tracking-[4px] text-[#B98578] sm:text-sm" aria-label="Five stars">★★★★★</div><div className="overflow-hidden" aria-live="polite"><div className="flex transition-transform duration-700 ease-in-out motion-reduce:transition-none" style={{ transform: `translateX(-${active * 100}%)` }}>{reviews.map((review, index) => <div className="min-w-full" key={review.name} aria-hidden={active !== index}><blockquote className="font-serif text-base leading-relaxed sm:text-lg">{review.quote}</blockquote><p className="mt-4 text-[8px] tracking-[0.15em] text-[#B98578]">{review.name} <span className="mx-1 text-[#E8D6C5]">·</span> {review.place}</p></div>)}</div></div><div className="mt-5 flex justify-center gap-2">{reviews.map((review, index) => <button key={review.name} type="button" className={`h-2 w-2 rounded-full transition-colors ${active === index ? 'bg-[#B98578]' : 'bg-[#641B2D]'}`} aria-label={`Show review from ${review.name}`} aria-current={active === index ? 'true' : undefined} onClick={() => setActive(index)}/>)}</div></div>
  </section>
}
