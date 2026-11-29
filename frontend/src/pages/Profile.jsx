import { useState, useEffect } from 'react'
import Api from '../api'
import VlogCard from '../components/VlogCard'
import PostModal from '../components/PostModal'

export default function Profile({ user }) {
  const [vlogs, setVlogs] = useState([])
  const [modalDeschis, setModalDeschis] = useState(false)

  const incarca = async () => {
    const toate = await Api.getVlogs()
    setVlogs(toate.filter((v) => v.autor === user.email))   // doar postarile proprii
  }
  useEffect(() => { incarca() }, [])

  const posteaza = async (titlu, descriere, tags) => {
    await Api.addVlog(titlu, descriere, tags, user.email)
    setModalDeschis(false)
    incarca()
  }

  return (
    <div className="layout" style={{ maxWidth: 900 }}>
      <div className="panou stanga">
        <h2>{user.nume}</h2>
        <p style={{ textAlign: 'center' }}>{user.email} · {user.telefon}</p>
        <button className="btn" onClick={() => setModalDeschis(true)}>Create Post</button>
        <h3 style={{ textAlign: 'center' }}>My Vlogs</h3>
        <div className="grid">
          {vlogs.length ? vlogs.map((v) => <VlogCard key={v.id} vlog={v} user={user} />) : <p>Nu ai postat inca niciun vlog.</p>}
        </div>
      </div>
      {modalDeschis && <PostModal onClose={() => setModalDeschis(false)} onPost={posteaza} />}
    </div>
  )
}
