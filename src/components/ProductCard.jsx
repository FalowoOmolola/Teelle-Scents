import { Link } from 'react-router-dom'
import { formatPrice } from '../data/fragrances'

export default function ProductCard({ product, index, onAdd, onSelect, selected = false, visualRef }) {
  const visualClass = `group relative block aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#390B18] text-left ring-1 ring-inset ring-[#B98578]/25 transition duration-500 hover:ring-[#B98578]/70 ${selected ? 'ring-[#B98578]/80' : ''}`
  const imageContent = <>
    <img className="absolute inset-0 h-full w-full object-cover grayscale-[0.12] transition duration-700 group-hover:scale-[1.04] group-hover:grayscale-0" src={product.image} alt={`${product.name} perfume bottle`} loading="lazy" />
    <span className="absolute left-3 top-3 rounded-full bg-[#120D0E]/80 px-2 py-1 text-[8px] tracking-[0.14em] text-[#E8D6C5]">0{index + 1}</span>
    <span className="absolute bottom-3 left-3 text-[7px] uppercase tracking-[0.2em] text-[#E8D6C5]/80">Eau de parfum</span>
  </>
  return <article className="group/card min-w-0">
    <div className="relative">
      {onSelect
        ? <button ref={visualRef} type="button" className={visualClass} onClick={() => onSelect(product)} aria-label={`Preview ${product.name}`} aria-pressed={selected}>{imageContent}</button>
        : <Link ref={visualRef} className={visualClass} to={`/shop/${product.slug}`} aria-label={`View ${product.name}`}>{imageContent}</Link>}
      <button className="absolute bottom-3 right-3 grid h-8 w-8 place-items-center rounded-full border border-[#B98578]/50 bg-[#120D0E]/80 text-lg text-[#E8D6C5] transition hover:bg-[#B98578] hover:text-[#120D0E]" onClick={() => onAdd(product)} aria-label={`Add ${product.name} to bag`}>+</button>
    </div>
    <div className="mt-3 flex items-start justify-between gap-2 text-[#E8D6C5]">
      <div className="min-w-0"><h3 className="truncate font-serif text-lg leading-tight">{product.name}</h3><p className="mt-1 text-[9px] text-[#B98578]">{product.type}</p></div>
      <span className="shrink-0 pt-1 text-[10px] text-[#E8D6C5]">{formatPrice(product.price)}</span>
    </div>
    <p className="mt-2 truncate text-[9px] text-[#641B2D]">{product.notes}</p>
    <button className="mt-2 text-[9px] text-[#B98578] underline decoration-[#641B2D] underline-offset-4 transition hover:text-[#E8D6C5]" onClick={() => onAdd(product)}>Add to bag <span aria-hidden="true">↗</span></button>
  </article>
}
