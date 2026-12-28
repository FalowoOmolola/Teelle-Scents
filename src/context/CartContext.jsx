import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(window.localStorage.getItem('teelle-cart') || '[]') } catch { return [] }
  })
  const updateItems = (change) => setItems((current) => {
    const next = typeof change === 'function' ? change(current) : change
    window.localStorage.setItem('teelle-cart', JSON.stringify(next))
    return next
  })
  const addItem = (product) => updateItems((current) => [...current, product])
  const removeItem = (index) => updateItems((current) => current.filter((_, itemIndex) => itemIndex !== index))
  const value = useMemo(() => ({ items, count: items.length, addItem, removeItem }), [items])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('useCart must be used inside CartProvider')
  return cart
}
