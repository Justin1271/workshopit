import Api from '../api'

export default function VlogCard({ vlog, user, onLike, onDelete, onOpen }) {
  const poateSterge = onDelete && user && (user.isAdmin || user.id === vlog.autorId)

  return (
    <div className="card">
      <div className="thumb" onClick={() => onOpen && onOpen(vlog.id)}>
        {vlog.imagineUrl ? <img src={Api.fisier(vlog.imagineUrl)} alt={vlog.titlu} /> : '▶'}
      </div>
      <h4>{vlog.titlu}</h4>
      {onLike && (
        <button className={'like ' + (vlog.liked ? 'activ' : '')} onClick={() => onLike(vlog.id)}>●</button>
      )}
      {vlog.likes}
      {poateSterge && <button className="sterge" onClick={() => onDelete(vlog.id)}>Sterge</button>}
      <div>{vlog.views} views</div>
      <div>{vlog.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
    </div>
  )
}