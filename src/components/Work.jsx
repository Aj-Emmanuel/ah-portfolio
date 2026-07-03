import { useState } from 'react'
import { work } from '../data/content'
import Reveal from './Reveal'
import ProjectModal from './ProjectModal'

export default function Work() {
  const [active, setActive] = useState(null)

  return (
    <section id="work" className="work">
      <div className="container">
        <Reveal as="div" className="section-head">
          <p className="eyebrow mono">// selected projects</p>
          <h2 className="section-title">Cases I've cracked.</h2>
        </Reveal>

        <ul className="work__grid">
          {work.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 60}>
              <button className="work__card" onClick={() => setActive(item)}>
                <div className="work__top">
                  <span className={`work__status mono ${item.status === 'In Progress' ? 'work__status--progress' : ''}`}>
                    {item.status}
                  </span>
                  <span className="work__year mono">{item.year}</span>
                </div>
                <h3 className="work__name">{item.name}</h3>
                <p className="work__blurb">{item.blurb}</p>
                <ul className="work__tags mono">
                  {item.tags.map(t => <li key={t}>{t}</li>)}
                </ul>
                <span className="work__expand mono">View case study →</span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  )
}
