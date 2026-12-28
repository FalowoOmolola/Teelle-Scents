import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import { collection, deleteDoc as deleteMessageDoc, doc, onSnapshot, orderBy, query, updateDoc } from 'firebase/firestore'
import { storage } from '../firebase'
import { db } from '../firebase'
import { useStore } from '../context/StoreContext'

const blankProduct = { name: '', slug: '', type: 'Eau de Parfum · 50 ml', price: '', tone: 'amber', image: '', notes: '', description: '', family: '' }
const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export default function Admin() {
  const { products, addProduct, updateProduct, deleteProduct, whatsappNumber, saveWhatsappNumber, initializeCatalog, storeError } = useStore()
  const [form, setForm] = useState(blankProduct)
  const [editingSlug, setEditingSlug] = useState(null)
  const [saved, setSaved] = useState('')
  const [formError, setFormError] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [saving, setSaving] = useState(false)
  const [messages, setMessages] = useState([])
  const [inboxError, setInboxError] = useState('')
  const [inboxLoading, setInboxLoading] = useState(true)
  const [numberDraft, setNumberDraft] = useState(whatsappNumber)
  const sortedProducts = useMemo(() => [...products].sort((a, b) => a.name.localeCompare(b.name)), [products])

  useEffect(() => { setNumberDraft(whatsappNumber) }, [whatsappNumber])
  useEffect(() => { initializeCatalog().catch((error) => setFormError(error.message)) }, [initializeCatalog])
  useEffect(() => onSnapshot(query(collection(db, 'contactMessages'), orderBy('createdAt', 'desc')), (snapshot) => {
    setMessages(snapshot.docs.map((message) => ({ id: message.id, ...message.data() })))
    setInboxLoading(false)
  }, (error) => { setInboxError(error.message); setInboxLoading(false) }), [])
  useEffect(() => {
    if (!imageFile) { setImagePreview(''); return undefined }
    const previewUrl = URL.createObjectURL(imageFile)
    setImagePreview(previewUrl)
    return () => URL.revokeObjectURL(previewUrl)
  }, [imageFile])

  const startEdit = (product) => {
    setForm({ ...product, price: String(product.price) })
    setEditingSlug(product.slug)
    setSaved('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const resetForm = () => { setForm(blankProduct); setEditingSlug(null); setImageFile(null); setSaved('') }
  const handleSubmit = async (event) => {
    event.preventDefault()
    setFormError('')
    setSaving(true)
    const slug = slugify(form.slug || form.name)
    try {
      let image = form.image
      if (imageFile) {
        const extension = imageFile.name.split('.').pop()?.replace(/[^a-z0-9]/gi, '') || 'image'
        const uploaded = await uploadBytes(ref(storage, `product-images/${slug}-${Date.now()}.${extension}`), imageFile, { contentType: imageFile.type })
        image = await getDownloadURL(uploaded.ref)
      }
      const product = { ...form, slug, image, price: Number(form.price) }
      if (editingSlug) await updateProduct(editingSlug, product)
      else await addProduct(product)
      setSaved(editingSlug ? 'Fragrance updated.' : 'Fragrance added.')
      setForm(blankProduct)
      setImageFile(null)
      setEditingSlug(null)
    } catch (error) { setFormError(error.message) }
    finally { setSaving(false) }
  }
  const handleDelete = async (slug) => {
    setFormError('')
    try {
      await deleteProduct(slug)
      if (editingSlug === slug) resetForm()
    } catch (error) { setFormError(error.message) }
  }
  const markMessageRead = async (messageId) => {
    try { await updateDoc(doc(db, 'contactMessages', messageId), { isRead: true }) }
    catch (error) { setInboxError(error.message) }
  }
  const removeMessage = async (messageId) => {
    try { await deleteMessageDoc(doc(db, 'contactMessages', messageId)) }
    catch (error) { setInboxError(error.message) }
  }

  return <main className="min-h-screen bg-[#120D0E] px-5 py-14 text-[#E8D6C5] sm:px-10 lg:px-[8vw]">
    <div className="mx-auto max-w-6xl">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div><span className="text-[9px] uppercase tracking-[0.25em] text-[#B98578]">TEELLE SCENT HOUSE</span><h1 className="mt-3 font-serif text-5xl">Store <em className="text-[#B98578]">admin.</em></h1><p className="mt-3 max-w-xl text-sm text-[#B98578]">Manage the fragrances shown in the shop and collection. Changes sync through Firestore.</p></div>
        <Link className="inline-flex items-center justify-center border border-[#B98578] px-5 py-3 text-xs text-[#E8D6C5] transition hover:bg-[#B98578] hover:text-[#120D0E]" to="/shop">View shop ↗</Link>
      </div>

      <section className="mb-10 rounded border border-[#641B2D] bg-[#390B18]/40 p-5 sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-4"><h2 className="font-serif text-3xl">{editingSlug ? 'Edit fragrance' : 'Add a fragrance'}</h2>{editingSlug && <button className="text-sm text-[#B98578] underline" onClick={resetForm}>Cancel edit</button>}</div>
        <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-2 text-xs text-[#B98578] [&>input]:w-full [&>input]:border [&>input]:border-[#641B2D] [&>input]:bg-[#120D0E] [&>input]:px-3 [&>input]:py-3 [&>input]:text-sm [&>input]:text-[#E8D6C5] [&>select]:w-full [&>select]:border [&>select]:border-[#641B2D] [&>select]:bg-[#120D0E] [&>select]:px-3 [&>select]:py-3 [&>select]:text-sm [&>select]:text-[#E8D6C5] [&>textarea]:w-full [&>textarea]:border [&>textarea]:border-[#641B2D] [&>textarea]:bg-[#120D0E] [&>textarea]:px-3 [&>textarea]:py-3 [&>textarea]:text-sm [&>textarea]:text-[#E8D6C5]">Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value, slug: editingSlug ? form.slug : slugify(e.target.value) })}/></label>
          <label className="flex flex-col gap-2 text-xs text-[#B98578] [&>input]:w-full [&>input]:border [&>input]:border-[#641B2D] [&>input]:bg-[#120D0E] [&>input]:px-3 [&>input]:py-3 [&>input]:text-sm [&>input]:text-[#E8D6C5] [&>select]:w-full [&>select]:border [&>select]:border-[#641B2D] [&>select]:bg-[#120D0E] [&>select]:px-3 [&>select]:py-3 [&>select]:text-sm [&>select]:text-[#E8D6C5] [&>textarea]:w-full [&>textarea]:border [&>textarea]:border-[#641B2D] [&>textarea]:bg-[#120D0E] [&>textarea]:px-3 [&>textarea]:py-3 [&>textarea]:text-sm [&>textarea]:text-[#E8D6C5]">URL slug <span className="text-[10px] text-[#B98578]/75">Short web address for this product, such as amber-grace.</span><input required value={form.slug} onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })}/></label>
          <label className="flex flex-col gap-2 text-xs text-[#B98578] [&>input]:w-full [&>input]:border [&>input]:border-[#641B2D] [&>input]:bg-[#120D0E] [&>input]:px-3 [&>input]:py-3 [&>input]:text-sm [&>input]:text-[#E8D6C5] [&>select]:w-full [&>select]:border [&>select]:border-[#641B2D] [&>select]:bg-[#120D0E] [&>select]:px-3 [&>select]:py-3 [&>select]:text-sm [&>select]:text-[#E8D6C5] [&>textarea]:w-full [&>textarea]:border [&>textarea]:border-[#641B2D] [&>textarea]:bg-[#120D0E] [&>textarea]:px-3 [&>textarea]:py-3 [&>textarea]:text-sm [&>textarea]:text-[#E8D6C5]">Price in NGN<input required min="0" step="100" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}/></label>
          <label className="flex flex-col gap-2 text-xs text-[#B98578] [&>input]:w-full [&>input]:border [&>input]:border-[#641B2D] [&>input]:bg-[#120D0E] [&>input]:px-3 [&>input]:py-3 [&>input]:text-sm [&>input]:text-[#E8D6C5] [&>select]:w-full [&>select]:border [&>select]:border-[#641B2D] [&>select]:bg-[#120D0E] [&>select]:px-3 [&>select]:py-3 [&>select]:text-sm [&>select]:text-[#E8D6C5] [&>textarea]:w-full [&>textarea]:border [&>textarea]:border-[#641B2D] [&>textarea]:bg-[#120D0E] [&>textarea]:px-3 [&>textarea]:py-3 [&>textarea]:text-sm [&>textarea]:text-[#E8D6C5]">Product image file <span className="text-[10px] text-[#B98578]/75">Choose a PNG, JPG, or WebP image up to 5 MB.</span><input className="file:mr-3 file:border-0 file:bg-[#641B2D] file:px-3 file:py-2 file:text-xs file:text-[#E8D6C5]" required={!form.image && !imageFile} type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => { const selected = event.target.files?.[0] || null; if (selected && selected.size > 5 * 1024 * 1024) { setFormError('Choose an image smaller than 5 MB.'); event.target.value = ''; return } setFormError(''); setImageFile(selected) }}/>{(imagePreview || form.image) && <img className="mt-2 max-h-48 w-fit max-w-full border border-[#641B2D] object-contain" src={imagePreview || form.image} alt="Selected perfume product"/>}</label>
          <label className="flex flex-col gap-2 text-xs text-[#B98578] [&>input]:w-full [&>input]:border [&>input]:border-[#641B2D] [&>input]:bg-[#120D0E] [&>input]:px-3 [&>input]:py-3 [&>input]:text-sm [&>input]:text-[#E8D6C5] [&>select]:w-full [&>select]:border [&>select]:border-[#641B2D] [&>select]:bg-[#120D0E] [&>select]:px-3 [&>select]:py-3 [&>select]:text-sm [&>select]:text-[#E8D6C5] [&>textarea]:w-full [&>textarea]:border [&>textarea]:border-[#641B2D] [&>textarea]:bg-[#120D0E] [&>textarea]:px-3 [&>textarea]:py-3 [&>textarea]:text-sm [&>textarea]:text-[#E8D6C5]">Product type<input required value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}/></label>
          <label className="flex flex-col gap-2 text-xs text-[#B98578] [&>input]:w-full [&>input]:border [&>input]:border-[#641B2D] [&>input]:bg-[#120D0E] [&>input]:px-3 [&>input]:py-3 [&>input]:text-sm [&>input]:text-[#E8D6C5] [&>select]:w-full [&>select]:border [&>select]:border-[#641B2D] [&>select]:bg-[#120D0E] [&>select]:px-3 [&>select]:py-3 [&>select]:text-sm [&>select]:text-[#E8D6C5] [&>textarea]:w-full [&>textarea]:border [&>textarea]:border-[#641B2D] [&>textarea]:bg-[#120D0E] [&>textarea]:px-3 [&>textarea]:py-3 [&>textarea]:text-sm [&>textarea]:text-[#E8D6C5]">Card tone <span className="text-[10px] text-[#B98578]/75">Sets the product card’s visual style and shop filter category.</span><select value={form.tone} onChange={(e) => setForm({ ...form, tone: e.target.value })}><option value="amber">Amber</option><option value="noir">Noir</option><option value="rose">Rose</option><option value="ocean">Ocean</option></select></label>
          <label className="flex flex-col gap-2 text-xs text-[#B98578] [&>input]:w-full [&>input]:border [&>input]:border-[#641B2D] [&>input]:bg-[#120D0E] [&>input]:px-3 [&>input]:py-3 [&>input]:text-sm [&>input]:text-[#E8D6C5] [&>select]:w-full [&>select]:border [&>select]:border-[#641B2D] [&>select]:bg-[#120D0E] [&>select]:px-3 [&>select]:py-3 [&>select]:text-sm [&>select]:text-[#E8D6C5] [&>textarea]:w-full [&>textarea]:border [&>textarea]:border-[#641B2D] [&>textarea]:bg-[#120D0E] [&>textarea]:px-3 [&>textarea]:py-3 [&>textarea]:text-sm [&>textarea]:text-[#E8D6C5]">Notes<input required value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}/></label>
          <label className="flex flex-col gap-2 text-xs text-[#B98578] [&>input]:w-full [&>input]:border [&>input]:border-[#641B2D] [&>input]:bg-[#120D0E] [&>input]:px-3 [&>input]:py-3 [&>input]:text-sm [&>input]:text-[#E8D6C5] [&>select]:w-full [&>select]:border [&>select]:border-[#641B2D] [&>select]:bg-[#120D0E] [&>select]:px-3 [&>select]:py-3 [&>select]:text-sm [&>select]:text-[#E8D6C5] [&>textarea]:w-full [&>textarea]:border [&>textarea]:border-[#641B2D] [&>textarea]:bg-[#120D0E] [&>textarea]:px-3 [&>textarea]:py-3 [&>textarea]:text-sm [&>textarea]:text-[#E8D6C5]">Fragrance family<input required value={form.family} onChange={(e) => setForm({ ...form, family: e.target.value })}/></label>
          <label className="flex flex-col gap-2 text-xs text-[#B98578] sm:col-span-2 [&>input]:w-full [&>input]:border [&>input]:border-[#641B2D] [&>input]:bg-[#120D0E] [&>input]:px-3 [&>input]:py-3 [&>input]:text-sm [&>input]:text-[#E8D6C5] [&>textarea]:w-full [&>textarea]:border [&>textarea]:border-[#641B2D] [&>textarea]:bg-[#120D0E] [&>textarea]:px-3 [&>textarea]:py-3 [&>textarea]:text-sm [&>textarea]:text-[#E8D6C5]">Description<textarea required rows="4" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}/></label>
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2"><button className="inline-flex items-center justify-center gap-3 bg-[#641B2D] px-5 py-3 text-xs text-[#E8D6C5] transition hover:bg-[#B98578] hover:text-[#120D0E] disabled:cursor-wait disabled:opacity-60" type="submit" disabled={saving}>{saving ? 'Saving…' : editingSlug ? 'Save changes' : 'Add fragrance'}</button>{saved && <span className="text-sm text-[#E8D6C5]">{saved}</span>}{formError && <span className="text-sm text-[#E8D6C5]" role="alert">{formError}</span>}{storeError && <span className="text-sm text-[#E8D6C5]" role="alert">Firestore: {storeError}</span>}</div>
        </form>
      </section>

      <section className="mb-10">
        <div className="mb-4 flex items-end justify-between"><h2 className="font-serif text-3xl">Fragrances</h2><span className="text-xs text-[#B98578]">{products.length} total</span></div>
        <div className="overflow-x-auto rounded border border-[#641B2D]">
          <table className="w-full min-w-[620px] text-left text-sm"><thead className="bg-[#390B18]"><tr><th className="p-4">Product</th><th className="p-4">Price</th><th className="p-4">Slug</th><th className="p-4">Actions</th></tr></thead><tbody>{sortedProducts.map((product) => <tr className="border-t border-[#641B2D]" key={product.slug}><td className="p-4"><span className="font-serif text-lg">{product.name}</span><span className="mt-1 block text-xs text-[#B98578]">{product.notes}</span></td><td className="p-4">₦{Number(product.price).toLocaleString('en-NG')}</td><td className="p-4 text-[#B98578]">{product.slug}</td><td className="p-4"><div className="flex gap-3"><button className="underline" onClick={() => startEdit(product)}>Edit</button><button className="text-[#B98578] underline" onClick={() => handleDelete(product.slug)}>Delete</button></div></td></tr>)}</tbody></table>
        </div>
      </section>

      <section className="mb-10">
        <div className="mb-4 flex items-end justify-between gap-3"><div><span className="text-[9px] uppercase tracking-[0.25em] text-[#B98578]">CUSTOMER NOTES</span><h2 className="mt-2 font-serif text-3xl">Contact inbox</h2></div><span className="text-xs text-[#B98578]">{messages.filter((message) => !message.isRead).length} unread</span></div>
        {inboxLoading ? <p className="text-sm text-[#B98578]">Loading messages…</p> : messages.length === 0 ? <p className="rounded border border-[#641B2D] p-5 text-sm text-[#B98578]">No customer messages yet.</p> : <div className="grid gap-4">{messages.map((message) => <article key={message.id} className={`rounded border p-5 ${message.isRead ? 'border-[#641B2D] bg-[#120D0E]' : 'border-[#B98578] bg-[#390B18]/40'}`}><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-serif text-xl">{message.name}</h3><a className="mt-1 block text-sm text-[#B98578] underline" href={`mailto:${message.email}`}>{message.email}</a><p className="mt-2 text-xs text-[#B98578]">{message.topic} · {message.createdAt?.toDate?.()?.toLocaleString() || 'Just received'}</p></div><span className="text-xs uppercase tracking-wider text-[#B98578]">{message.isRead ? 'Read' : 'New'}</span></div><p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-[#E8D6C5]">{message.message}</p><div className="mt-4 flex gap-4 text-xs"><a className="text-[#E8D6C5] underline" href={`mailto:${message.email}?subject=${encodeURIComponent('Your message to Teelle Scent')}`}>Reply by email</a>{!message.isRead && <button className="text-[#B98578] underline" onClick={() => markMessageRead(message.id)}>Mark read</button>}<button className="text-[#B98578] underline" onClick={() => removeMessage(message.id)}>Delete</button></div></article>)}</div>}
        {inboxError && <p role="alert" className="mt-3 text-sm text-[#B98578]">Inbox: {inboxError}</p>}
      </section>

      <section className="rounded border border-[#641B2D] bg-[#390B18]/40 p-5 sm:p-8">
        <h2 className="font-serif text-3xl">WhatsApp checkout</h2><p className="mb-5 mt-2 text-sm text-[#B98578]">Enter the store number with country code, for example 2348012345678. The checkout message will include each item and the order total.</p>
        <form className="flex flex-col gap-3 sm:flex-row" onSubmit={async (event) => { event.preventDefault(); try { await saveWhatsappNumber(numberDraft); setSaved('WhatsApp number saved.') } catch (error) { setFormError(error.message) } }}>
          <input aria-label="WhatsApp business number" className="w-full border border-[#641B2D] bg-[#120D0E] px-3 py-3 text-sm text-[#E8D6C5] outline-[#B98578] placeholder:text-[#B98578] sm:max-w-md" inputMode="tel" placeholder="2348012345678" value={numberDraft} onChange={(event) => setNumberDraft(event.target.value)}/><button className="inline-flex items-center justify-center gap-3 bg-[#641B2D] px-5 py-3 text-xs text-[#E8D6C5] transition hover:bg-[#B98578] hover:text-[#120D0E] disabled:cursor-wait disabled:opacity-60" type="submit">Save number</button>
        </form>
        {saved === 'WhatsApp number saved.' && <p className="mt-3 text-sm">{saved}</p>}
      </section>
    </div>
  </main>
}
