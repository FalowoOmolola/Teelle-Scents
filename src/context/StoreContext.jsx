import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { collection, deleteDoc, doc, getDoc, getDocs, onSnapshot, setDoc, writeBatch } from 'firebase/firestore'
import { db } from '../firebase'
import { fragrances as initialFragrances } from '../data/fragrances'

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(initialFragrances)
  const [whatsappNumber, setWhatsappNumber] = useState('')
  const [loading, setLoading] = useState(true)
  const [storeError, setStoreError] = useState('')

  useEffect(() => {
    let productsLoaded = false
    let settingsLoaded = false
    const markLoaded = () => { if (productsLoaded && settingsLoaded) setLoading(false) }
    const unsubscribeProducts = onSnapshot(collection(db, 'products'), (snapshot) => {
      if (!snapshot.empty) setProducts(snapshot.docs.map((item) => item.data()))
      else setProducts(initialFragrances)
      productsLoaded = true
      markLoaded()
    }, (error) => { setStoreError(error.message); productsLoaded = true; markLoaded() })
    const unsubscribeSettings = onSnapshot(doc(db, 'siteSettings', 'checkout'), (snapshot) => {
      if (snapshot.exists()) setWhatsappNumber(snapshot.data().whatsappNumber || '')
      settingsLoaded = true
      markLoaded()
    }, (error) => { setStoreError(error.message); settingsLoaded = true; markLoaded() })
    return () => { unsubscribeProducts(); unsubscribeSettings() }
  }, [])

  const initializeCatalog = useCallback(async () => {
    const snapshot = await getDocs(collection(db, 'products'))
    if (!snapshot.empty) return
    const batch = writeBatch(db)
    initialFragrances.forEach((product) => batch.set(doc(db, 'products', product.slug), product))
    await batch.commit()
  }, [])

  const addProduct = useCallback(async (product) => {
    const productRef = doc(db, 'products', product.slug)
    if ((await getDoc(productRef)).exists()) throw new Error('A fragrance with this URL slug already exists.')
    await setDoc(productRef, product)
  }, [])

  const updateProduct = useCallback(async (previousSlug, product) => {
    const nextRef = doc(db, 'products', product.slug)
    if (previousSlug !== product.slug && (await getDoc(nextRef)).exists()) throw new Error('A fragrance with this URL slug already exists.')
    const batch = writeBatch(db)
    batch.set(nextRef, product)
    if (previousSlug !== product.slug) batch.delete(doc(db, 'products', previousSlug))
    await batch.commit()
  }, [])

  const deleteProduct = useCallback((slug) => deleteDoc(doc(db, 'products', slug)), [])
  const saveWhatsappNumber = useCallback(async (next) => {
    await setDoc(doc(db, 'siteSettings', 'checkout'), { whatsappNumber: next }, { merge: true })
  }, [])
  const value = useMemo(() => ({ products, addProduct, updateProduct, deleteProduct, whatsappNumber, saveWhatsappNumber, initializeCatalog, loading, storeError }), [products, addProduct, updateProduct, deleteProduct, whatsappNumber, saveWhatsappNumber, initializeCatalog, loading, storeError])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const store = useContext(StoreContext)
  if (!store) throw new Error('useStore must be used inside StoreProvider')
  return store
}
