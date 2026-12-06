import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Api from '../api'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [parola, setParola] = useState('')
  const [mesaj, setMesaj] = useState('')
  const navigate = useNavigate()

  const trimite = async () => {
    try {
      const user = await Api.login(email.trim(), parola)
      onLogin(user)
      navigate('/profile')
    } catch (err) {
      setMesaj(err.message)
    }
  }

  return (
    <div className="auth-card">
      <h2>Bine ai revenit influencer IT!</h2>

      <div className="auth-camp">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5">
          <rect x="2" y="5" width="20" height="14" />
          <path d="M2 5l10 8 10-8" />
        </svg>
        <input placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>

      <div className="auth-camp">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5">
          <rect x="5" y="11" width="14" height="10" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
        <input type="password" placeholder="Password" value={parola} onChange={(e) => setParola(e.target.value)} />
      </div>

      <button className="auth-btn" onClick={trimite}>Log in</button>
      <p className="mesaj">{mesaj}</p>

      <a href="#" className="auth-link">Forgot password</a>
      <p className="auth-jos">No account? Press here to <Link to="/register">sign up</Link>.</p>
    </div>
  )
}
