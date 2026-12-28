import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/CartContext'
import { useStore } from '../context/StoreContext'

export default function Shop() {
  const [filter, setFilter] = useState('all')
  const { addItem } = useCart()
  const { products } = useStore()
  const visible = useMemo(() => filter === 'all' ? products : products.filter((item) => item.tone === filter), [filter, products])
  return <main className="inner-page shop-page"><div className="page-intro"><span className="eyebrow">THE TEELLE SCENT HOUSE</span><h1>Find your <em>fragrance.</em></h1><p>Considered scents for every mood, moment, and memory.</p></div><div className="shop-toolbar"><span>{visible.length} fragrances</span><label>Explore by mood<select value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">All fragrances</option><option value="amber">Warm &amp; amber</option><option value="noir">Woody &amp; spiced</option><option value="rose">Floral &amp; soft</option><option value="ocean">Fresh &amp; citrus</option></select></label></div><div className="product-grid">{visible.map((item, index) => <ProductCard key={item.slug} product={item} index={index} onAdd={addItem}/>)}</div></main>
}
