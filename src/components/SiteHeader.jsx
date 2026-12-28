import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAdminAuth } from '../context/AdminAuthContext'

const links = [['Home', '/'], ['Shop', '/shop'], ['Our story', '/story'], ['Journal', '/journal'], ['Contact', '/contact']]

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { count } = useCart()
  const { isSignedIn, signOut } = useAdminAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const isAdminPage = location.pathname.startsWith('/admin')
  const closeMenu = () => setMenuOpen(false)

  return <header className={`relative z-50 mx-[10px] mt-1 grid h-[68px] items-center gap-2 rounded-t-xl border border-[#641B2D] bg-[#120D0E] px-3 text-[#E8D6C5] md:mx-[1.7vw] md:mt-px md:h-[88px] md:gap-8 md:rounded-t-[17px] md:px-[4vw] ${isAdminPage ? 'grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,1fr)_auto]' : 'grid-cols-[34px_minmax(0,1fr)_auto] md:grid-cols-[minmax(170px,1fr)_auto_minmax(170px,1fr)]'}`}>
    {!isAdminPage && <button className="col-start-1 row-start-1 flex h-9 w-8 flex-col justify-center gap-1.5 px-1 text-[#E8D6C5] md:hidden" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span className="h-px w-full bg-current"/><span className="h-px w-full bg-current"/></button>}
    <Link className={`flex min-w-0 flex-col leading-none text-[#E8D6C5] ${isAdminPage ? 'col-start-1 justify-self-start' : 'col-start-2 justify-self-center md:col-start-1 md:justify-self-start'}`} to="/" aria-label="Teelle Scent home" onClick={closeMenu}><span className="font-serif text-[19px] tracking-wide md:text-2xl">TEELLE</span><span className="mt-1.5 text-[6px] tracking-[0.32em] text-[#B98578] md:text-[7px]">S C E N T</span></Link>
    {!isAdminPage && <nav className={`${menuOpen ? 'flex' : 'hidden'} absolute left-[-1px] right-[-1px] top-[calc(100%+1px)] z-50 flex-col border border-t-0 border-[#641B2D] bg-[#120D0E] px-5 py-3 shadow-xl md:static md:col-start-2 md:flex md:flex-row md:items-center md:justify-center md:gap-[clamp(18px,3vw,44px)] md:border-0 md:bg-transparent md:p-0 md:shadow-none`} aria-label="Main navigation">{links.map(([label, path]) => <NavLink end={path === '/'} to={path} key={path} onClick={closeMenu} className={({ isActive }) => `border-b border-[#641B2D]/50 py-3 text-[9px] uppercase tracking-[0.12em] transition hover:text-[#E8D6C5] md:border-0 md:py-2 ${isActive ? 'text-[#E8D6C5]' : 'text-[#B98578]'}`}>{label}</NavLink>)}</nav>}
    <div className={`flex items-center justify-end ${isAdminPage ? 'col-start-2' : 'col-start-3'}`}>{isAdminPage ? (isSignedIn && <button className="border border-[#641B2D] bg-[#390B18] px-4 py-3 text-[9px] uppercase tracking-widest text-[#E8D6C5] transition hover:border-[#B98578] hover:text-[#B98578]" onClick={() => { signOut(); navigate('/admin/sign-in', { replace: true }) }}>Log out</button>) : <Link aria-label={`Shopping bag, ${count} items`} className="flex min-h-10 min-w-[67px] items-center justify-between gap-2 border border-[#641B2D] px-2 text-[#E8D6C5] md:min-h-12 md:min-w-[136px] md:gap-4 md:px-4" to="/bag"><span className="text-[8px] tracking-[0.12em] md:text-[9px]">BAG</span><i className="grid h-[22px] w-[22px] place-items-center rounded-full bg-[#B98578] text-[7px] not-italic text-[#120D0E] md:h-[27px] md:w-[27px] md:text-[8px]">{String(count).padStart(2, '0')}</i></Link>}</div>
  </header>
}
