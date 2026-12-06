import { useState, useEffect } from 'react'
import Api from '../api'
import VlogCard from '../components/VlogCard'
import VlogModal from '../components/VlogModal'

export default function Vlogs({ user }) {
  const [vlogs, setVlogs] = useState([])
  const [top, setTop] = useState([])
  const [taguri, setTaguri] = useState([])
  const [selectate, setSelectate] = useState([])
  const [q, setQ] = useState('')
  const [cautaTag, setCautaTag] = useState('')
  const [arataFiltre, setArataFiltre] = useState(false)
  const [eroare, setEroare] = useState('')
  const [deschisId, setDeschisId] = useState(null)

  const incarca = async () => {
    try {
      setVlogs(await Api.getVlogs({ tags: selectate, q }))
      setTop(await Api.getTop())
      setTaguri(await Api.getTags())
      setEroare('')
    } catch {
      setEroare('Nu m-am putut conecta la server.')
    }
  }

  useEffect(() => { incarca() }, [selectate, q])

  const like = async (id) => {
    if (!user) return alert('Trebuie sa fii logat ca sa dai like.')
    try {
      await Api.toggleLike(id)
      incarca()
    } catch (err) {
      alert(err.message)
    }
  }

  const sterge = async (id) => {
    if (!confirm('Sigur vrei sa stergi acest vlog?')) return
    try {
      await Api.deleteVlog(id)
      setDeschisId(null)
      incarca()
    } catch (err) {
      alert(err.message)
    }
  }

  const deschide = async (id) => {
    setDeschisId(id)
    try {
      await Api.addView(id)
      incarca()
    } catch {
      setEroare('Nu am putut inregistra vizualizarea.')
    }
  }

  const bifeaza = (tag) =>
    setSelectate(selectate.includes(tag) ? selectate.filter((t) => t !== tag) : [...selectate, tag])

  const taguriVizibile = taguri.filter((t) => t.toLowerCase().includes(cautaTag.toLowerCase()))
  const deschis = [...vlogs, ...top].find((v) => v.id === deschisId)

  return (
    <>
      <input className="bara-cauta" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="layout">
        <div className="panou stanga">
          <h2>VLOGURI IT</h2>
          <button className="btn" onClick={() => setArataFiltre(!arataFiltre)}>Filters</button>
          {arataFiltre && (
            <div className="filtre">
              <input placeholder="Cauta tag..." value={cautaTag} onChange={(e) => setCautaTag(e.target.value)} />
              <div>
                {taguriVizibile.map((t) => (
                  <label key={t}>
                    <input type="checkbox" checked={selectate.includes(t)} onChange={() => bifeaza(t)} /> {t}
                  </label>
                ))}
              </div>
              <button className="btn" onClick={() => setSelectate([])}>Elimina filtrele</button>
            </div>
          )}
          {eroare && <p>{eroare}</p>}
          <div className="grid">
            {vlogs.map((v) => (
              <VlogCard key={v.id} vlog={v} user={user} onLike={like} onDelete={sterge} onOpen={deschide} />
            ))}
          </div>
        </div>

        <div className="panou dreapta">
          <h2>MOST LIKED</h2>
          {top.map((v) => <VlogCard key={v.id} vlog={v} user={user} onLike={like} onOpen={deschide} />)}
        </div>
      </div>

      {deschis && <VlogModal vlog={deschis} onClose={() => setDeschisId(null)} onLike={like} />}
    </>
  )
}