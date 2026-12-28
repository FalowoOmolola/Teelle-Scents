import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/CartContext'
import { useStore } from '../context/StoreContext'

export default function Shop() {
  const [filter, setFilter] = useState('all')
  const { addItem } = useCart()
  const { products } = useStore()
  const visible = useMemo(() => filter === 'all' ? products : products.filter((item) => item.tone === filter), [filter, products])
  return <main className="mx-auto min-h-[70vh] max-w-[1500px] px-[7vw] py-14 text-[#E8D6C5] md:py-20"><div className="mx-auto mb-12 max-w-3xl text-center"><span className="text-[9px] uppercase tracking-[0.28em] text-[#B98578]">THE TEELLE SCENT HOUSE</span><h1 className="mt-4 font-serif text-5xl leading-none sm:text-6xl">Find your <em>fragrance.</em></h1><p className="mt-4 text-sm text-[#B98578]">Considered scents for every mood, moment, and memory.</p></div><div className="mb-6 flex flex-col gap-4 border-y border-[#641B2D] py-4 text-xs text-[#B98578] sm:flex-row sm:items-center sm:justify-between"><span>{visible.length} fragrances</span><label className="flex items-center gap-3">Explore by mood<select className="border border-[#641B2D] bg-[#120D0E] px-3 py-2 text-[#E8D6C5] outline-[#B98578]" value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">All fragrances</option><option value="amber">Warm &amp; amber</option><option value="noir">Woody &amp; spiced</option><option value="rose">Floral &amp; soft</option><option value="ocean">Fresh &amp; citrus</option></select></label></div><div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">{visible.map((item, index) => <ProductCard key={item.slug} product={item} index={index} onAdd={addItem} />)}</div></main>
}
