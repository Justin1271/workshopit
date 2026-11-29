import { useState } from 'react'

export default function PostModal({ onClose, onPost }) {
  const [titlu, setTitlu] = useState('')
  const [descriere, setDescriere] = useState('')
  const [taguri, setTaguri] = useState('')
  const [mesaj, setMesaj] = useState('')

  const trimite = () => {
    if (!titlu.trim()) return setMesaj('Numele este obligatoriu.')
    const lista = taguri.split(',').map((t) => t.trim()).filter(Boolean)
    onPost(titlu.trim(), descriere, lista)
  }

  return (
    <div className="modal-fundal deschis">
      <div className="panou modal">
        <h3>Post a vlog</h3>
        <input placeholder="Video name" value={titlu} onChange={(e) => setTitlu(e.target.value)} />
        <textarea placeholder="Description" value={descriere} onChange={(e) => setDescriere(e.target.value)} />
        <input placeholder="Tags (separate prin virgula)" value={taguri} onChange={(e) => setTaguri(e.target.value)} />
        <button className="btn btn-alb" onClick={trimite}>Post vlog</button>{' '}
        <button className="btn" onClick={onClose}>Anuleaza</button>
        <p className="mesaj">{mesaj}</p>
      </div>
    </div>
  )
}
