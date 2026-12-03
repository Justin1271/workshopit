import { useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Api from './api'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Vlogs from './pages/Vlogs'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'

export default function App() {
  const [user, setUser] = useState(Api.getUser())
  const { pathname } = useLocation()

  const logout = () => { Api.logout(); setUser(null) }

  return (
    <>
      <Navbar user={user} onLogout={logout} />
      <div className={pathname === '/' ? '' : 'fundal-pagini'}>
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/vlogs" element={<Vlogs user={user} />} />
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={user ? <Profile user={user} /> : <Navigate to="/login" />} />
        </Routes>
      </div>
      <Footer />
    </>
  )
}