import { useEffect, useState } from 'react'
import { profile } from '../data/content'

const links = [
  { id: 'work',       label: 'Work' },
  { id: 'about',      label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact',    label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__brand mono">
          <span className="nav__brand-dot" />
          {profile.name.split(' ').map(w => w[0]).join('')}
        </a>

        <nav className="nav__links" aria-label="Sections">
          {links.map(l => (
            <a key={l.id} href={`#${l.id}`} onClick={e => { e.preventDefault(); go(l.id) }}>{l.label}</a>
          ))}
          <a className="nav__resume" href={profile.resumeUrl} download>Résumé</a>
        </nav>

        <button className="nav__toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(v => !v)}>
          <span /><span />
        </button>
      </div>

      {open && (
        <div className="nav__mobile">
          {links.map(l => (
            <a key={l.id} href={`#${l.id}`} onClick={e => { e.preventDefault(); go(l.id) }}>{l.label}</a>
          ))}
          <a className="nav__resume" href={profile.resumeUrl} download>Résumé</a>
        </div>
      )}
    </header>
  )
}
