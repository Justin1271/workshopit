import { useState, useEffect } from 'react'
import Api from '../api'
import VlogCard from '../components/VlogCard'

export default function Vlogs({ user }) {
  const [vlogs, setVlogs] = useState([])
  const [selectate, setSelectate] = useState([])     // tag-urile bifate
  const [cauta, setCauta] = useState('')
  const [arataFiltre, setArataFiltre] = useState(false)

  const incarca = async () => setVlogs(await Api.getVlogs())
  useEffect(() => { incarca() }, [])                 // ruleaza o data, la deschiderea paginii

  const like = async (id) => {
    if (!user) return alert('Trebuie sa fii logat ca sa dai like.')
    await Api.toggleLike(id, user.email)
    incarca()
  }

  const toateTagurile = [...new Set(vlogs.flatMap((v) => v.tags))]
  const taguriVizibile = toateTagurile.filter((t) => t.toLowerCase().includes(cauta.toLowerCase()))

  const bifeaza = (tag) =>
    setSelectate(selectate.includes(tag) ? selectate.filter((t) => t !== tag) : [...selectate, tag])

  // Filtrare SAU: ramane vlogul daca are CEL PUTIN un tag selectat
  const afisate = selectate.length ? vlogs.filter((v) => v.tags.some((t) => selectate.includes(t))) : vlogs
  const top = [...vlogs].sort((a, b) => b.likes - a.likes).slice(0, 3)

  return (
    <div className="layout">
      <div className="panou stanga">
        <h2>VLOGURI IT</h2>
        <button className="btn" onClick={() => setArataFiltre(!arataFiltre)}>Filters</button>
        {arataFiltre && (
          <div className="filtre">
            <input placeholder="Cauta tag..." value={cauta} onChange={(e) => setCauta(e.target.value)} />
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
        <div className="grid">
          {afisate.map((v) => <VlogCard key={v.id} vlog={v} user={user} onLike={like} />)}
        </div>
      </div>

      <div className="panou dreapta">
        <h2>MOST LIKED</h2>
        {top.map((v) => <VlogCard key={v.id} vlog={v} user={user} onLike={like} />)}
      </div>
    </div>
  )
}
