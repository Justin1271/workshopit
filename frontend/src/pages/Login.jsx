import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Api from '../api'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [parola, setParola] = useState('')
  const [mesaj, setMesaj] = useState('')
  const navigate = useNavigate()

  const trimite = async () => {
    const user = await Api.login(email.trim(), parola)
    if (!user) return setMesaj('Email sau parola gresite.')
    onLogin(user)          // anunta App ca utilizatorul s-a logat
    navigate('/profile')
  }

  return (
    <div className="panou form-card">
      <h3>Bine ai revenit, influencer IT!</h3>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Parola" value={parola} onChange={(e) => setParola(e.target.value)} />
      <button className="btn btn-alb" onClick={trimite}>Log in</button>
      <p className="mesaj">{mesaj}</p>
      <Link to="/register" style={{ color: '#fff' }}>Nu ai cont? Register</Link>
    </div>
  )
}
