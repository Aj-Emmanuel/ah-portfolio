import { about } from '../data/content'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about__grid">
        <Reveal>
          <p className="eyebrow mono">// about</p>
          <h2 className="section-title">How I think about data.</h2>
          {about.paragraphs.map((p, i) => <p key={i} className="about__p">{p}</p>)}
        </Reveal>

        <Reveal delay={100} className="about__stack">
          {Object.entries(about.stack).map(([cat, items]) => (
            <div key={cat} className="about__stack-group">
              <p className="about__stack-label mono">{cat}</p>
              <ul className="about__stack-items">
                {items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
