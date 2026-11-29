import { Link, NavLink } from 'react-router-dom'

export default function Navbar({ user, onLogout }) {
  // NavLink pune singur clasa "activ" pe link-ul paginii curente
  const clasa = ({ isActive }) => (isActive ? 'activ' : '')
  return (
    <div className="navbar">
      <Link className="logo" to="/">Vlog IT</Link>
      <nav>
        <NavLink to="/vlogs" className={clasa}>Vlogs</NavLink>
        {user ? (
          <>
            <NavLink to="/profile" className={clasa}>Profil</NavLink>
            <a href="#" onClick={(e) => { e.preventDefault(); onLogout() }}>Logout</a>
          </>
        ) : (
          <>
            <NavLink to="/login" className={clasa}>Login</NavLink>
            <NavLink to="/register" className={clasa}>Register</NavLink>
          </>
        )}
      </nav>
    </div>
  )
}
