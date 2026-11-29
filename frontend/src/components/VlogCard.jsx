// Un card de vlog. Primeste datele prin "props" si nu stie nimic despre restul paginii.
export default function VlogCard({ vlog, user, onLike }) {
  const liked = user && vlog.likedBy.includes(user.email)
  return (
    <div className="card">
      <div className="thumb">▶</div>
      <h4>{vlog.titlu}</h4>
      {onLike && (
        <button className={'like ' + (liked ? 'activ' : '')} onClick={() => onLike(vlog.id)}>●</button>
      )}
      {vlog.likes}
      <div>{vlog.views} views</div>
      <div>{vlog.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
    </div>
  )
}
