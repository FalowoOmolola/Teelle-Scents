import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/fragrances'
import { useStore } from '../context/StoreContext'

export default function Bag() {
  const { items, removeItem } = useCart()
  const { whatsappNumber } = useStore()
  const total = items.reduce((sum, item) => sum + item.price, 0)
  const orderLines = Object.values(items.reduce((groups, item) => {
    const existing = groups[item.slug]
    if (existing) existing.quantity += 1
    else groups[item.slug] = { ...item, quantity: 1 }
    return groups
  }, {}))
  const message = ['Hello Teelle Scent, I would like to place this order:', '', ...orderLines.map((item) => `${item.quantity} × ${item.name} — ${formatPrice(item.price * item.quantity)}`), '', `Order total: ${formatPrice(total)}`, 'Please let me know the delivery details.'].join('\n')
  const number = whatsappNumber.replace(/\D/g, '')
  const whatsappUrl = `https://wa.me/${number}?text=${encodeURIComponent(message)}`
  return <main className="mx-auto min-h-[70vh] max-w-[1300px] px-[7vw] py-12 text-[#E8D6C5] md:py-16"><div className="mb-10 text-center"><span className="text-[9px] uppercase tracking-[0.25em] text-[#B98578]">A LITTLE SOMETHING FOR YOU</span><h1 className="mt-3 font-serif text-5xl">Your <em>bag.</em></h1><p className="mt-3 text-sm text-[#B98578]">{items.length ? `${items.length} beautiful ${items.length === 1 ? 'fragrance' : 'fragrances'} selected.` : 'Your next favourite is waiting to be found.'}</p></div>{items.length ? <div className="grid gap-8 lg:grid-cols-[1.5fr_.8fr]"><div className="divide-y divide-[#641B2D]">{items.map((item, index) => <article className="grid grid-cols-[100px_1fr_auto] items-center gap-4 py-5 sm:grid-cols-[140px_1fr_auto] sm:gap-6" key={`${item.slug}-${index}`}><div className="grid h-28 place-items-center bg-[#390B18]/60 p-2 sm:h-36"><img className="h-full w-full object-contain" src={item.image} alt={`${item.name} perfume bottle`} loading="lazy"/></div><div><span className="text-[8px] uppercase tracking-[0.18em] text-[#B98578]">{item.type}</span><h2 className="mt-1 font-serif text-xl sm:text-2xl">{item.name}</h2><p className="mt-1 text-xs text-[#B98578]">{item.notes}</p><button className="mt-3 text-xs text-[#B98578] underline" onClick={() => removeItem(index)}>Remove</button></div><strong className="text-xs sm:text-sm">{formatPrice(item.price)}</strong></article>)}</div><aside className="h-fit border border-[#641B2D] bg-[#390B18]/35 p-5 sm:p-7"><span className="text-[9px] uppercase tracking-[0.2em] text-[#B98578]">YOUR ORDER</span><div className="mt-5 flex justify-between border-b border-[#641B2D] pb-4 text-sm"><span>Subtotal</span><strong>{formatPrice(total)}</strong></div><p className="my-4 text-xs leading-5 text-[#B98578]">Delivery calculated when your order is confirmed.</p><a className="flex items-center justify-between gap-3 bg-[#641B2D] px-4 py-3 text-xs transition hover:bg-[#B98578] hover:text-[#120D0E]" href={whatsappUrl} target="_blank" rel="noreferrer">Message us on WhatsApp <span>↗</span></a><Link className="mt-4 block text-xs text-[#B98578] underline" to="/shop">Continue discovering</Link></aside></div> : <div className="grid justify-items-center gap-5 py-12 text-center"><span className="grid h-16 w-16 place-items-center rounded-full border border-[#B98578] font-serif text-4xl">T</span><p className="text-sm text-[#B98578]">A lovely scent is a good place to start.</p><Link className="bg-[#641B2D] px-5 py-3 text-xs" to="/shop">Explore the collection ↗</Link></div>}</main>
}
