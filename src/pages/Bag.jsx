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
  return <main className="inner-page bag-page"><div className="page-intro"><span className="eyebrow">A LITTLE SOMETHING FOR YOU</span><h1>Your <em>bag.</em></h1><p>{items.length ? `${items.length} beautiful ${items.length === 1 ? 'fragrance' : 'fragrances'} selected.` : 'Your next favourite is waiting to be found.'}</p></div>{items.length ? <div className="bag-layout"><div className="bag-items">{items.map((item, index) => <article className="bag-item" key={`${item.slug}-${index}`}><div className={`bag-item-art art-${item.tone}`}><img src={item.image} alt={`${item.name} perfume bottle`} loading="lazy"/></div><div className="bag-item-copy"><span className="eyebrow">{item.type}</span><h2>{item.name}</h2><p>{item.notes}</p><button className="remove-item" onClick={() => removeItem(index)}>Remove</button></div><strong>{formatPrice(item.price)}</strong></article>)}</div><aside className="bag-summary"><span className="eyebrow">YOUR ORDER</span><div><span>Subtotal</span><strong>{formatPrice(total)}</strong></div><p>Delivery calculated when your order is confirmed.</p><a className="button button-dark whatsapp-checkout" href={whatsappUrl} target="_blank" rel="noreferrer">Message us on WhatsApp <span>↗</span></a><Link to="/shop">Continue discovering</Link></aside></div> : <div className="bag-empty"><span className="bag-empty-mark">T</span><p>A lovely scent is a good place to start.</p><Link className="button button-dark" to="/shop">Explore the collection <span>↗</span></Link></div>}</main>
}
