import { experience } from '../data/content'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <Reveal as="div" className="section-head">
          <p className="eyebrow mono">// experience</p>
          <h2 className="section-title">Where I've worked.</h2>
        </Reveal>
        <ol className="timeline">
          {experience.map((job, i) => (
            <Reveal as="li" key={job.org} delay={i * 60} className="timeline__item">
              <span className="timeline__period mono">{job.period}</span>
              <div className="timeline__content">
                <h3 className="timeline__role">
                  {job.role} <span className="timeline__org">— {job.org}</span>
                </h3>
                <p className="timeline__summary">{job.summary}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
