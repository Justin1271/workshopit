import Api from '../api'

export default function VlogModal({ vlog, onClose, onLike }) {
  const data = new Date(vlog.createdAt).toLocaleDateString('ro-RO')

  return (
    <div className="modal-fundal deschis" onClick={onClose}>
      <div className="panou vlog-modal" onClick={(e) => e.stopPropagation()}>
        <button className="inchide-x" onClick={onClose}>✕</button>

        {vlog.videoUrl ? (
          <video src={Api.fisier(vlog.videoUrl)} poster={Api.fisier(vlog.imagineUrl)} controls autoPlay />
        ) : (
          <div className="video-gol">Acest vlog nu are video.</div>
        )}

        <div className="vlog-sus">
          <h3>{vlog.titlu}</h3>
          <button className={'like ' + (vlog.liked ? 'activ' : '')} onClick={() => onLike(vlog.id)}>
            ● {vlog.likes}
          </button>
        </div>

        <p className="vlog-info">
          {vlog.views} views · {data} · de {vlog.autor}
        </p>
        <div>{vlog.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
        <p>{vlog.descriere}</p>
      </div>
    </div>
  )
}