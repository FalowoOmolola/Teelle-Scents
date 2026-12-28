import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/fragrances'
import { useStore } from '../context/StoreContext'

export default function ProductDetail() {
  const { slug } = useParams()
  const { products } = useStore()
  const product = products.find((item) => item.slug === slug)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()
  if (!product) return <Navigate to="/shop" replace/>
  const addToBag = () => { for (let index = 0; index < quantity; index += 1) addItem(product); setAdded(true) }
  const related = products.filter((item) => item.slug !== product.slug).slice(0, 3)

  return <main className="inner-page product-page"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to="/shop">Shop</Link><span>/</span><span>{product.name}</span></div><section className="product-detail"><div className={`detail-art art-${product.tone}`}><img className="detail-photo" src={product.image} alt={`${product.name} perfume bottle`} loading="eager"/><span className="product-tag">TEELLE SCENT · LAGOS</span></div><div className="detail-copy"><span className="eyebrow">EAU DE PARFUM · 50 ML</span><h1>{product.name}</h1><p className="detail-family">{product.family}</p><p className="detail-price">{formatPrice(product.price)}</p><p className="detail-description">{product.description}</p><div className="detail-notes"><span>SCENT NOTES</span><p>{product.notes}</p></div><div className="detail-buy"><div className="quantity-control"><button aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><span>{quantity}</span><button aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}>+</button></div><button className="button button-dark" onClick={addToBag}>{added ? 'Added to bag ✓' : 'Add to bag'} <span>{formatPrice(product.price * quantity)}</span></button></div><p className="detail-delivery">Complimentary delivery on orders over ₦75,000</p></div></section><section className="related-products"><div className="section-heading"><span className="eyebrow">CONTINUE DISCOVERING</span><h2>You may also <em>love</em></h2></div><div className="product-grid">{related.map((item, index) => <article className="product-card" key={item.slug}><Link className={`product-art art-${item.tone}`} to={`/shop/${item.slug}`}><img className="detail-photo" src={item.image} alt={`${item.name} perfume bottle`} loading="lazy"/><span className="product-number">0{index + 1}</span><span className="product-tag">EAU DE PARFUM</span></Link><div className="product-info"><h3><Link to={`/shop/${item.slug}`}>{item.name}</Link></h3><span className="product-price">{formatPrice(item.price)}</span></div></article>)}</div></section></main>
}
