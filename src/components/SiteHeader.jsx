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

  return <>
    <header className={`site-header ${isAdminPage ? 'admin-header' : ''}`}>
      {!isAdminPage && <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span/><span/></button>}
      <Link className="wordmark" to="/" aria-label="Teelle Scent home" onClick={closeMenu}><span className="wordmark-mark">T</span><span className="wordmark-name">TEELLE<small>S C E N T</small></span></Link>
      {!isAdminPage && <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">{links.map(([label, path]) => <NavLink end={path === '/'} to={path} key={path} onClick={closeMenu}>{label}</NavLink>)}</nav>}
      <div className="header-actions">{isAdminPage ? (isSignedIn && <button className="admin-logout" onClick={() => { signOut(); navigate('/admin/sign-in', { replace: true }) }}>Log out</button>) : <Link aria-label={`Shopping bag, ${count} items`} className="bag-button" to="/bag"><span>BAG</span><i>{String(count).padStart(2, '0')}</i></Link>}</div>
    </header>
  </>
}
