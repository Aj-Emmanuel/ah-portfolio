import { useEffect, useRef } from 'react'

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)
  const { details } = project

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [onClose])

  return (
    <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">

        <div className="modal__header">
          <div>
            <p className="eyebrow mono modal__meta">{project.year} · {project.status}</p>
            <h2 id="modal-title" className="modal__title">{project.name}</h2>
          </div>
          <button ref={closeRef} className="modal__close" onClick={onClose} aria-label="Close">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M2 2L16 16M16 2L2 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="modal__body">
          <section className="modal__section">
            <h3 className="modal__heading mono">// overview</h3>
            <p className="modal__text">{details.overview}</p>
          </section>

          <section className="modal__section">
            <h3 className="modal__heading mono">// approach</h3>
            <ul className="modal__list">
              {details.approach.map((l, i) => <li key={i}>{l}</li>)}
            </ul>
          </section>

          <section className="modal__section">
            <h3 className="modal__heading mono">// stack</h3>
            <div className="modal__stack">
              {Object.entries(details.stack).map(([cat, items]) => (
                <div key={cat} className="modal__stack-row">
                  <span className="modal__stack-label mono">{cat}</span>
                  <ul className="modal__stack-tags">
                    {items.map(item => <li key={item} className="mono">{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="modal__section">
            <h3 className="modal__heading mono">// challenges</h3>
            <ul className="modal__list modal__list--challenges">
              {details.challenges.map((l, i) => <li key={i}>{l}</li>)}
            </ul>
          </section>

          <section className="modal__section modal__section--outcome">
            <h3 className="modal__heading mono">// outcome</h3>
            <p className="modal__text">{details.outcome}</p>
          </section>
        </div>

      </div>
    </div>
  )
}
