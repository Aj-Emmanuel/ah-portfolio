import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="mono">© {new Date().getFullYear()} {profile.name}</p>
        <ul className="footer__social mono">
          {profile.social.map(s => (
            <li key={s.label}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>
          ))}
        </ul>
        <p className="mono footer__built">Built with React + Vite</p>
      </div>
    </footer>
  )
}
