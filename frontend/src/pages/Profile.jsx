import { useState, useEffect } from 'react'
import Api from '../api'
import VlogCard from '../components/VlogCard'
import PostModal from '../components/PostModal'
import VlogModal from '../components/VlogModal'

export default function Profile({ user }) {
  const [vlogs, setVlogs] = useState([])
  const [modalDeschis, setModalDeschis] = useState(false)
  const [deschisId, setDeschisId] = useState(null)

  const incarca = async () => {
    try {
      setVlogs(await Api.getVlogs({ autor: user.id }))
    } catch {
      setVlogs([])
    }
  }

  useEffect(() => { incarca() }, [])

  const posteaza = async ({ titlu, descriere, taguri, video, imagine }) => {
    const date = new FormData()
    date.append('titlu', titlu)
    date.append('descriere', descriere)
    date.append('tags', taguri)
    if (video) date.append('video', video)
    if (imagine) date.append('imagine', imagine)
    await Api.addVlog(date)
    setModalDeschis(false)
    incarca()
  }

  const sterge = async (id) => {
    if (!confirm('Sigur vrei sa stergi acest vlog?')) return
    await Api.deleteVlog(id)
    setDeschisId(null)
    incarca()
  }

  const like = async (id) => {
    await Api.toggleLike(id)
    incarca()
  }

  const deschide = async (id) => {
    setDeschisId(id)
    try {
      await Api.addView(id)
      incarca()
    } catch {
      setDeschisId(id)
    }
  }

  const deschis = vlogs.find((v) => v.id === deschisId)

  return (
    <div className="layout" style={{ maxWidth: 900 }}>
      <div className="panou stanga">
        <h2>{user.nume}</h2>
        <p style={{ textAlign: 'center' }}>{user.email} · {user.telefon}</p>
        <button className="btn" onClick={() => setModalDeschis(true)}>Create Post</button>
        <h3 style={{ textAlign: 'center' }}>My Vlogs</h3>
        <div className="grid">
          {vlogs.length
            ? vlogs.map((v) => (
                <VlogCard key={v.id} vlog={v} user={user} onDelete={sterge} onOpen={deschide} />
              ))
            : <p>Nu ai postat inca niciun vlog.</p>}
        </div>
      </div>
      {modalDeschis && <PostModal onClose={() => setModalDeschis(false)} onPost={posteaza} />}
      {deschis && <VlogModal vlog={deschis} onClose={() => setDeschisId(null)} onLike={like} />}
    </div>
  )
}