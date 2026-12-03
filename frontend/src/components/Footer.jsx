import icons from '../assets/icons.png'

const linkuri = [
  { nume: 'Instagram', link: '#' },
  { nume: 'Facebook', link: '#' },
  { nume: 'YouTube', link: '#' },
  { nume: 'Twitch', link: '#' },
]

export default function Footer() {
  return (
    <div className="footer">
      <p className="footer-contact"><b>Contact:</b> it@ligastudentilor.ro</p>
      <div className="footer-icons">
        <img src={icons} alt="Retele sociale" />
        {linkuri.map((l, i) => (
          <a
            key={l.nume}
            href={l.link}
            target="_blank"
            rel="noreferrer"
            aria-label={l.nume}
            style={{ left: `${i * 25}%` }}
          />
        ))}
      </div>
    </div>
  )
}