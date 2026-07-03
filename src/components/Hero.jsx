import { hero, profile } from '../data/content'
import Reveal from './Reveal'

function MetricsPanel() {
  return (
    <div className="metricspanel">
      <div className="metricspanel__bar">
        <span className="metricspanel__dot" />
        <span className="mono">analyst_summary.json</span>
      </div>
      <div className="metricspanel__grid">
        {hero.metrics.map((m, i) => (
          <div key={i} className="metricspanel__card">
            <span className="metricspanel__value mono">{m.value}</span>
            <span className="metricspanel__label">{m.label}</span>
          </div>
        ))}
      </div>
      <div className="metricspanel__footer mono">
        <span className="metricspanel__status-dot" />
        <span>available_for_hire <span className="metricspanel__true">true</span></span>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <Reveal>
          <p className="eyebrow mono">// {hero.eyebrow}</p>
          <h1 className="hero__headline">{hero.headline}</h1>
          <p className="hero__body">{hero.body}</p>
          <div className="hero__cta">
            <a className="btn btn--primary" href="#work">View projects</a>
            <a className="btn btn--ghost" href={`mailto:${profile.email}`}>Get in touch</a>
          </div>
        </Reveal>

        <Reveal delay={120} className="hero__panel-wrap">
          <MetricsPanel />
        </Reveal>
      </div>
    </section>
  )
}
