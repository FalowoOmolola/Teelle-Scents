import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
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

  return <main className="mx-auto max-w-[1500px] px-[7vw] py-8 text-[#E8D6C5] md:py-12">
    <div className="mb-7 flex gap-2 text-xs text-[#B98578]"><Link to="/">Home</Link><span>/</span><Link to="/shop">Shop</Link><span>/</span><span>{product.name}</span></div>
    <section className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
      <div className="relative grid min-h-[55vh] place-items-center overflow-hidden border border-[#641B2D] bg-[#390B18]/45 p-8"><img className="max-h-[52vh] w-full object-contain" src={product.image} alt={`${product.name} perfume bottle`} loading="eager"/><span className="absolute bottom-5 left-5 text-[8px] uppercase tracking-[0.2em] text-[#B98578]">TEELLE SCENT · LAGOS</span></div>
      <div className="py-4"><span className="text-[9px] uppercase tracking-[0.25em] text-[#B98578]">EAU DE PARFUM · 50 ML</span><h1 className="mt-3 font-serif text-5xl sm:text-6xl">{product.name}</h1><p className="mt-2 text-sm text-[#B98578]">{product.family}</p><p className="mt-5 font-serif text-2xl">{formatPrice(product.price)}</p><p className="mt-5 max-w-xl text-sm leading-7 text-[#B98578]">{product.description}</p><div className="mt-6 border-y border-[#641B2D] py-4"><span className="text-[9px] uppercase tracking-[0.2em] text-[#B98578]">SCENT NOTES</span><p className="mt-2 text-sm">{product.notes}</p></div><div className="mt-6 flex flex-wrap items-center gap-3"><div className="flex h-11 items-center border border-[#641B2D]"><button className="h-full px-4 text-lg" aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><span className="min-w-8 text-center text-sm">{quantity}</span><button className="h-full px-4 text-lg" aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}>+</button></div><button className="flex min-h-11 flex-1 items-center justify-between gap-6 bg-[#641B2D] px-5 text-xs transition hover:bg-[#B98578] hover:text-[#120D0E]" onClick={addToBag}>{added ? 'Added to bag ✓' : 'Add to bag'} <span>{formatPrice(product.price * quantity)}</span></button></div><p className="mt-4 text-xs text-[#B98578]">Complimentary delivery on orders over ₦75,000</p></div>
    </section>
    <section className="mt-20"><div className="mb-7"><span className="text-[9px] uppercase tracking-[0.25em] text-[#B98578]">CONTINUE DISCOVERING</span><h2 className="mt-2 font-serif text-4xl">You may also <em>love.</em></h2></div><div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">{related.map((item, index) => <ProductCard key={item.slug} product={item} index={index}/>)}</div></section>
  </main>
}
