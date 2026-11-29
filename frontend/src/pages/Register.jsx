import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Api from '../api'

export default function Register() {
  // un singur obiect pentru toate campurile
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
    <div className="panou form-card">
      <h3>Pregatit sa devii influencer IT?</h3>
      <input name="nume" placeholder="Nume" onChange={schimba} />
      <input name="telefon" placeholder="Telefon" onChange={schimba} />
      <input name="email" placeholder="Email" onChange={schimba} />
      <input name="parola" type="password" placeholder="Parola" onChange={schimba} />
      <input name="parola2" type="password" placeholder="Confirma parola" onChange={schimba} />
      <button className="btn btn-alb" onClick={trimite}>Sign up</button>
      <p className="mesaj">{mesaj}</p>
    </div>
  )
}
