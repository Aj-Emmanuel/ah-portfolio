import { contact, profile } from '../data/content'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact__grid">
        <Reveal className="contact__intro">
          <p className="eyebrow mono">// contact</p>
          <h2 className="contact__heading">{contact.heading}</h2>
          <p className="contact__body">{contact.body}</p>
        </Reveal>

        <Reveal delay={100} className="contact__card">
          <div className="contact__photo-wrap">
            <img src={profile.photo} alt={profile.name} className="contact__photo" />
          </div>
          <p className="contact__name">{profile.name}</p>
          <p className="contact__title mono">{profile.title}</p>
          <div className="contact__details">
            <a className="contact__email mono" href={`mailto:${profile.email}`}>{profile.email}</a>
            <ul className="contact__social mono">
              {profile.social.map(s => (
                <li key={s.label}><a href={s.url} target="_blank" rel="noreferrer">{s.label} ↗</a></li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
