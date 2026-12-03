import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar({ user, onLogout }) {
  const [isOpen, setIsOpen] = useState(false)
  const clasa = ({ isActive }) => (isActive ? 'activ' : '')
  const inchide = () => setIsOpen(false)

  return (
    <div className="navbar">
      <Link className="logo" to="/" onClick={inchide}>Vlog IT</Link>

      <button className="hamburger" onClick={() => setIsOpen(!isOpen)} aria-label="Meniu">
        <svg width="32" height="32" viewBox="0 0 32 32" stroke="#fff" strokeWidth="2">
          <line x1="3" y1="9" x2="29" y2="9" />
          <line x1="3" y1="16" x2="29" y2="16" />
          <line x1="3" y1="23" x2="29" y2="23" />
        </svg>
      </button>

      <nav className={isOpen ? 'deschis' : ''}>
        <NavLink to="/vlogs" className={clasa} onClick={inchide}>Search</NavLink>
        {user ? (
          <>
            <NavLink to="/profile" className={clasa} onClick={inchide}>Profil</NavLink>
            <a href="#" onClick={(e) => { e.preventDefault(); onLogout(); inchide() }}>Logout</a>
          </>
        ) : (
          <>
            <NavLink to="/login" className={clasa} onClick={inchide}>Login</NavLink>
            <NavLink to="/register" className={clasa} onClick={inchide}>Register</NavLink>
          </>
        )}
      </nav>
    </div>
  )
}