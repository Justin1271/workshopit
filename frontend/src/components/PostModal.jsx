import { useState } from 'react'

export default function PostModal({ onClose, onPost }) {
  const [titlu, setTitlu] = useState('')
  const [descriere, setDescriere] = useState('')
  const [taguri, setTaguri] = useState('')
  const [video, setVideo] = useState(null)
  const [imagine, setImagine] = useState(null)
  const [mesaj, setMesaj] = useState('')

  const trimite = async () => {
    if (!titlu.trim()) return setMesaj('Numele este obligatoriu.')
    try {
      await onPost({ titlu: titlu.trim(), descriere, taguri, video, imagine })
    } catch (err) {
      setMesaj(err.message)
    }
  }

  return (
    <div className="modal-fundal deschis">
      <div className="panou modal">
        <h3>Post a vlog</h3>
        <input placeholder="Video name" value={titlu} onChange={(e) => setTitlu(e.target.value)} />
        <textarea placeholder="Description" value={descriere} onChange={(e) => setDescriere(e.target.value)} />
        <input placeholder="Tags (separate prin virgula)" value={taguri} onChange={(e) => setTaguri(e.target.value)} />
        <label className="file-camp">
          Upload video
          <input type="file" accept="video/*" onChange={(e) => setVideo(e.target.files[0])} />
        </label>
        <label className="file-camp">
          Upload placeholder image
          <input type="file" accept="image/*" onChange={(e) => setImagine(e.target.files[0])} />
        </label>
        <button className="btn btn-alb" onClick={trimite}>Post vlog</button>{' '}
        <button className="btn" onClick={onClose}>Anuleaza</button>
        <p className="mesaj">{mesaj}</p>
      </div>
    </div>
  )
}
