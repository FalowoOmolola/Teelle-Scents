import { useEffect } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import { CartProvider } from './context/CartContext'
import { AdminAuthProvider, useAdminAuth } from './context/AdminAuthContext'
import { StoreProvider } from './context/StoreContext'
import Admin from './pages/Admin'
import AdminSignIn from './pages/AdminSignIn'
import Bag from './pages/Bag'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Journal from './pages/Journal'
import OurStory from './pages/OurStory'
import ProductDetail from './pages/ProductDetail'
import Shop from './pages/Shop'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [pathname])
  return null
}

function NotFound() {
  return <main className="grid min-h-[70vh] content-center justify-items-start gap-5 px-[7vw] py-16 text-[#E8D6C5]"><span className="text-[9px] uppercase tracking-[0.28em] text-[#B98578]">A NOTE FROM THE HOUSE</span><h1 className="font-serif text-5xl">This page wandered <em>off.</em></h1><p>Let’s find you something lovely.</p><Link className="inline-flex items-center gap-3 bg-[#641B2D] px-5 py-3 text-xs text-[#E8D6C5]" to="/">Back to home <span>↗</span></Link></main>
}

function AdminRoute() {
  const { isSignedIn, loading } = useAdminAuth()
  const location = useLocation()
  if (loading) return <main className="grid min-h-[60vh] place-items-center bg-[#120D0E] text-[#B98578]">Checking admin session…</main>
  return isSignedIn ? <Admin/> : <Navigate to="/admin/sign-in" replace state={{ from: location.pathname }}/>
}

function SiteRoutes() {
  const location = useLocation()
  const isAdminArea = location.pathname.startsWith('/admin')
  return <><ScrollToTop/><SiteHeader/><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/shop/:slug" element={<ProductDetail/>}/><Route path="/story" element={<OurStory/>}/><Route path="/journal" element={<Journal/>}/><Route path="/contact" element={<Contact/>}/><Route path="/bag" element={<Bag/>}/><Route path="/admin/sign-in" element={<AdminSignIn/>}/><Route path="/admin" element={<AdminRoute/>}/><Route path="*" element={<NotFound/>}/></Routes>{!isAdminArea && <SiteFooter/>}</>
}

export default function App() {
  return <BrowserRouter><AdminAuthProvider><StoreProvider><CartProvider><SiteRoutes/></CartProvider></StoreProvider></AdminAuthProvider></BrowserRouter>
}
