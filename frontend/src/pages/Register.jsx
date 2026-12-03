import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Api from '../api'

const iconite = {
  persoana: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" /></>,
  telefon: <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />,
  email: <><rect x="2" y="5" width="20" height="14" /><path d="M2 5l10 8 10-8" /></>,
  lacat: <><rect x="5" y="11" width="14" height="10" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
}

function Camp({ icon, ...props }) {
  return (
    <div className="auth-camp">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5">
        {iconite[icon]}
      </svg>
      <input {...props} />
    </div>
  )
}

export default function Register() {
  const [date, setDate] = useState({ nume: '', telefon: '', email: '', parola: '', parola2: '' })
  const [mesaj, setMesaj] = useState('')
  const navigate = useNavigate()

  const schimba = (e) => setDate({ ...date, [e.target.name]: e.target.value })

  const trimite = async () => {
    if (!date.nume || !date.email || !date.parola) return setMesaj('Completeaza toate campurile.')
    if (date.parola !== date.parola2) return setMesaj('Parolele nu coincid.')
    const ok = await Api.register(date.nume, date.telefon, date.email.trim(), date.parola)
    if (ok) navigate('/login')
    else setMesaj('Exista deja un cont cu acest email.')
  }

  return (
    <div className="auth-card">
      <h2>Pregatit sa devii influencer IT?</h2>
      <Camp icon="persoana" name="nume" placeholder="Full name" onChange={schimba} />
      <Camp icon="telefon" name="telefon" placeholder="Telephone" onChange={schimba} />
      <Camp icon="email" name="email" placeholder="E-mail" onChange={schimba} />
      <Camp icon="lacat" name="parola" type="password" placeholder="Password" onChange={schimba} />
      <Camp icon="lacat" name="parola2" type="password" placeholder="Confirm Password" onChange={schimba} />
      <button className="auth-btn" onClick={trimite}>Sign up</button>
      <p className="mesaj">{mesaj}</p>
    </div>
  )
}