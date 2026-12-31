import { lazy, Suspense, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import ProductCard from '../components/ProductCard'
import { PromiseStrip, Testimonial } from '../components/StoreSections'
import { useCart } from '../context/CartContext'
import { useStore } from '../context/StoreContext'

const HeroBottle = lazy(() => import('../HeroBottle.jsx'))
const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

export default function Home() {
  const { addItem } = useCart()
  const { products } = useStore()
  const flowRef = useRef(null)
  const sceneRef = useRef(null)
  const sceneFadeRef = useRef(null)
  const progressRef = useRef(0)
  const heroVisualRef = useRef(null)
  const heroTargetRef = useRef(null)
  const fragranceVisualRef = useRef(null)
  const fragranceTargetRef = useRef(null)
  const ingredientVisualRef = useRef(null)
  const ingredientTargetRef = useRef(null)
  const firstVisualRef = useRef(null)
  const collectionTargetRef = useRef(null)

  useEffect(() => {
    const updateProgress = () => {
      if (!flowRef.current) return
      const flowTop = flowRef.current.getBoundingClientRect().top + window.scrollY
      const progress = clamp((window.scrollY - flowTop) / window.innerHeight, 0, 3)
      progressRef.current = progress
      if (sceneRef.current) {
        const aboveCollection = progress >= 2.65
        const collectionHandoff = clamp((progress - 2.84) / 0.16, 0, 1)
        sceneRef.current.style.zIndex = aboveCollection ? '3' : '1'
        sceneRef.current.style.background = aboveCollection ? 'transparent' : ''
        sceneRef.current.style.opacity = `${1 - collectionHandoff}`
        if (sceneFadeRef.current) sceneFadeRef.current.style.opacity = aboveCollection ? '0' : '1'
      }
      const heroVisual = heroVisualRef.current
      if (heroVisual) {
        const rect = heroVisual.getBoundingClientRect()
        heroTargetRef.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, width: rect.width, height: rect.height }
      }
      const fragranceVisual = fragranceVisualRef.current
      if (fragranceVisual) {
        const rect = fragranceVisual.getBoundingClientRect()
        fragranceTargetRef.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, width: rect.width, height: rect.height }
      }
      if (ingredientVisualRef.current) {
        const rect = ingredientVisualRef.current.getBoundingClientRect()
        ingredientTargetRef.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, width: rect.width, height: rect.height }
      }
      const firstVisual = firstVisualRef.current
      if (firstVisual) {
        const rect = firstVisual.getBoundingClientRect()
        collectionTargetRef.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, width: rect.width, height: rect.height }
        const productImage = firstVisual.querySelector('img')
        if (productImage) {
          const leavingForBottle = clamp((progress - 2.65) / 0.19, 0, 1)
          const returningStaticImage = clamp((progress - 2.84) / 0.16, 0, 1)
          productImage.style.opacity = `${progress < 2.65 ? 1 : progress < 2.84 ? 1 - leavingForBottle : returningStaticImage}`
        }
      }
    }
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return <>
    <div ref={flowRef} className="relative isolate overflow-clip bg-[#120D0E] text-[#E8D6C5]">
      <div ref={sceneRef} className="pointer-events-none sticky top-0 z-[1] -mb-[100svh] h-[100svh] min-h-[580px] overflow-hidden bg-[radial-gradient(ellipse_at_50%_48%,#390B18_0%,#120D0E_56%,#120D0E_100%)]" aria-hidden="true">
        <Suspense fallback={<div className="absolute inset-0 bg-[#120D0E]"/>}>
          <HeroBottle progressRef={progressRef} heroTargetRef={heroTargetRef} fragranceTargetRef={fragranceTargetRef} ingredientTargetRef={ingredientTargetRef} collectionTargetRef={collectionTargetRef}/>
        </Suspense>
        <div ref={sceneFadeRef} className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#120D0E] to-transparent"/>
      </div>

      <section className="pointer-events-none relative z-[2] min-h-[100svh] px-[5vw] pb-24 pt-12 md:flex md:items-center md:pt-16">
        <div ref={heroVisualRef} aria-hidden="true" className="pointer-events-none absolute bottom-[8%] left-[12vw] h-[38svh] w-[76vw] max-[499px]:bottom-[28%] max-[499px]:left-[8vw] max-[499px]:h-[42svh] max-[499px]:w-[84vw] min-[500px]:max-[767px]:bottom-auto min-[500px]:max-[767px]:left-auto min-[500px]:max-[767px]:right-[3vw] min-[500px]:max-[767px]:top-[-10%] min-[500px]:max-[767px]:h-[50vh] min-[500px]:max-[767px]:w-[40vw] md:bottom-auto md:left-auto md:right-[13vw] md:top-[8%] md:h-[56vh] md:w-[38vw]"/>
        <div className="pointer-events-auto relative z-[2] w-full max-w-[680px] min-[500px]:max-[767px]:w-[56%] min-[500px]:max-[767px]:max-w-none min-[500px]:max-[767px]:pr-2 md:w-[58%]">
          <h1 className="font-serif text-[clamp(2.8rem,5.1vw,4.4rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-[#E8D6C5] max-[767px]:text-[clamp(2rem,6vw,2.45rem)] max-[767px]:leading-[.98]">Sculpting <em className="text-[#E8D6C5]">Dreams in a</em><br/><span className="max-[767px]:hidden">Bottle Elysian Scents’ Art</span><span className="hidden max-[767px]:inline">Bottle Elysian<br/>Scents’ Art</span><br/>of Perfumery</h1>
          <p className="mt-5 max-w-[570px] text-[13px] leading-6 text-[#B98578] max-[767px]:text-[12px] max-[767px]:leading-[1.55]">Uncover the secrets of our timeless designs; where the exquisite marriage of form and fragrance elevates each bottle into a work of art.</p>
          <Link className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#390B18] py-1.5 pl-1.5 pr-5 text-[11px] text-[#E8D6C5] ring-1 ring-[#641B2D]/40 transition hover:ring-[#B98578]/60" to="/shop"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#B98578] text-lg text-[#120D0E]">→</span>View All Products</Link>
        </div>
        <aside className="pointer-events-none absolute right-[4vw] top-[31%] z-[2] hidden w-[118px] space-y-4 md:block">
          <div className="border-b border-[#641B2D]/50 pb-3"><b className="block font-serif text-3xl text-[#E8D6C5]">100k+</b><span className="text-[9px] text-[#B98578]">Trusted Clients</span></div>
          <div className="border-b border-[#641B2D]/50 pb-3"><b className="block font-serif text-3xl text-[#E8D6C5]">80K+</b><span className="text-[9px] text-[#B98578]">Luxury Perfume</span></div>
          <div><b className="block font-serif text-3xl text-[#E8D6C5]">10y+</b><span className="text-[9px] text-[#B98578]">Years of Service</span></div>
        </aside>
        <div className="pointer-events-none absolute bottom-[13%] left-[5vw] z-[2] hidden sm:block"><b className="font-serif text-2xl text-[#E8D6C5]">100+</b><p className="mt-1 text-[9px] text-[#B98578]">Experts always working for you</p></div>
        <a className="pointer-events-auto absolute bottom-[14%] left-[54%] z-[2] hidden -translate-x-1/2 items-center gap-3 rounded-full border border-[#641B2D]/40 bg-[#390B18]/90 px-5 py-2 text-[9px] text-[#E8D6C5] transition hover:border-[#B98578]/60 md:inline-flex" href="#about"><span className="text-[#B98578]">←</span>Explore Luxury<span className="text-[#B98578]">→</span></a>
      </section>

      <section id="about" aria-label="Notes from nature" className="pointer-events-none relative z-[2] flex min-h-[100svh] items-start px-[8vw] pb-[35svh] pt-16 min-[500px]:max-[767px]:items-center min-[500px]:max-[767px]:pb-24 md:items-center md:pb-24">
        <div ref={ingredientVisualRef} aria-hidden="true" className="pointer-events-none absolute bottom-[5%] left-[5vw] h-[28svh] w-[90vw] rounded-[1.5rem] border border-[#B98578]/35 bg-[radial-gradient(ellipse_at_50%_55%,rgba(185,133,120,0.1),transparent_70%)] min-[500px]:max-[767px]:bottom-auto min-[500px]:max-[767px]:left-[6vw] min-[500px]:max-[767px]:top-[17%] min-[500px]:max-[767px]:h-[60vh] min-[500px]:max-[767px]:w-[42vw] md:bottom-auto md:left-[5vw] md:top-[17%] md:h-[66vh] md:w-[42vw]"/>
        <div className="pointer-events-auto relative z-10 w-full max-w-[500px] min-[500px]:max-[767px]:ml-auto min-[500px]:max-[767px]:w-[43%] min-[500px]:max-[767px]:max-w-none md:ml-auto md:w-[43%]">
          <span className="text-[9px] uppercase tracking-[0.28em] text-[#B98578]">The fragrance story</span>
          <h2 className="mt-5 font-serif text-[clamp(2.5rem,4.8vw,4.4rem)] leading-[0.94] tracking-[-0.04em] text-[#E8D6C5]">A memory, made<br/><em className="text-[#B98578]">wearable.</em></h2>
          <p className="mt-6 max-w-[430px] text-sm leading-7 text-[#B98578]">Every fragrance opens with a first impression, then unfolds into something closer and more personal. Amber, woods, and delicate florals make a story that changes as it settles.</p>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[8px] uppercase tracking-[0.18em] text-[#E8D6C5]"><span>Top · bright</span><span>Heart · intimate</span><span>Base · lasting</span></div>
        </div>
      </section>

      <section aria-label="The fragrance story" className="pointer-events-none relative z-[2] flex min-h-[100svh] flex-col-reverse justify-center gap-6 px-[7vw] py-12 min-[500px]:max-[767px]:flex-row min-[500px]:max-[767px]:items-center min-[500px]:max-[767px]:justify-between min-[500px]:max-[767px]:gap-4 min-[500px]:max-[767px]:px-[3vw] md:flex-row md:items-center md:justify-between md:gap-8 md:py-16">
        <div className="pointer-events-auto relative z-10 w-full max-w-[510px] min-[500px]:max-[767px]:w-[43%] min-[500px]:max-[767px]:max-w-none md:w-[41%]">
          <span className="text-[9px] uppercase tracking-[0.28em] text-[#B98578]">Notes from nature</span>
          <h2 className="mt-5 font-serif text-[clamp(2.7rem,5vw,4.8rem)] leading-[0.94] tracking-[-0.04em] text-[#E8D6C5]">Ingredients with<br/><em className="text-[#B98578]">a point of view.</em></h2>
          <p className="mt-6 max-w-[430px] text-sm leading-7 text-[#B98578]">Citrus gives way to soft petals and the quiet warmth of vanilla. Each note has room to breathe, creating a fragrance with depth and an easy, natural finish.</p>
          <div className="mt-7 grid max-w-[340px] grid-cols-3 border-y border-[#B98578]/25 py-4 text-[8px] uppercase tracking-[0.16em] text-[#E8D6C5]"><span>Citrus peel</span><span>Soft petals</span><span>Vanilla</span></div>
        </div>
        <div className="pointer-events-none relative h-[25svh] w-full max-w-[1100px] min-[500px]:max-[767px]:h-[54vh] min-[500px]:max-[767px]:w-[48vw] min-[500px]:max-[767px]:max-w-none md:h-[62vh] md:w-[52vw]">
          <div ref={fragranceVisualRef} className="absolute left-[24%] top-[5%] z-0 grid h-[90%] w-[52%] place-items-center overflow-hidden border border-[#B98578]/50 bg-transparent">
          </div>
          <img src="/images/hero-flowers.jpg" alt="Fragrance flowers and ingredients" className="absolute left-[4%] top-[37%] z-10 h-[42%] w-[25%] border-[7px] border-[#390B18] object-cover shadow-2xl md:left-[4%] md:top-[37%] md:h-[42%] md:w-[25%]" loading="lazy"/>
          <img src="/images/noir-bottle.jpg" alt="Noir fragrance bottle" className="absolute right-[6%] top-[8%] z-20 h-[36%] w-[22%] border-[7px] border-[#390B18] object-cover shadow-2xl" loading="lazy"/>
        </div>
      </section>

      <section id="collection" className="pointer-events-none relative z-[2] flex min-h-[100svh] flex-col justify-center px-[7vw] pb-20 pt-16">
        <div className="pointer-events-auto mb-7 w-full">
          <span className="text-[9px] uppercase tracking-[0.28em] text-[#B98578]">04 · The collection</span>
          <h2 className="mt-3 font-serif text-[clamp(2.8rem,4.5vw,4rem)] leading-none tracking-[-0.04em] text-[#E8D6C5]">Find your <em className="text-[#E8D6C5]">signature.</em></h2>
          <p className="mt-3 text-xs text-[#B98578]">Explore the fragrances and find the one that feels like yours.</p>
        </div>
        <div className="pointer-events-auto grid w-full grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-4 md:gap-x-5">
          {products.map((item, index) => <ProductCard key={item.slug} product={item} index={index} visualRef={index === 0 ? firstVisualRef : undefined} onAdd={addItem}/>) }
        </div>
        <Link className="pointer-events-auto mt-7 inline-flex w-fit items-center gap-4 border-b border-[#641B2D] pb-2 text-[10px] text-[#E8D6C5] transition hover:border-[#E8D6C5] hover:text-[#E8D6C5]" to="/shop">View all fragrances <Icon name="arrow"/></Link>
        <span className="absolute bottom-7 right-[7vw] text-[8px] tracking-[0.22em] text-[#641B2D]">04 / YOUR NEXT FAVOURITE</span>
      </section>
    </div>

    <PromiseStrip/><Testimonial/>
    <section className="grid min-h-[42svh] place-items-center border-t border-[#641B2D] bg-[#120D0E] px-6 py-20 text-center md:min-h-[60svh] md:py-24">
      <div><span className="text-[8px] uppercase tracking-[0.35em] text-[#B98578]">Teelle Scent House</span><div className="mx-auto my-5 grid h-16 w-16 place-items-center rounded-full border border-[#B98578] font-serif text-4xl text-[#E8D6C5]">T</div><h2 className="font-serif text-3xl tracking-[0.22em] text-[#E8D6C5]">TEELLE</h2><p className="mt-3 text-[8px] uppercase tracking-[0.34em] text-[#641B2D]">S C E N T · L A G O S</p></div>
    </section>
  </>
}
