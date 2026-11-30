import useReveal from '../hooks/useReveal'
import SectionHeader from './SectionHeader'
import { CV_URL } from '../config/site'

const FACTS = [
].filter(Boolean)

const AREAS = ['Web', 'Móvil', 'Videojuegos']

export default function About() {
  const [ref, visible] = useReveal(0.15)

  return (
    <section id="sobre-mi" className="section">
      <div className="container-x">
        <SectionHeader label="Sobre mí" title="Quién" highlight="soy" />

        <div ref={ref} className="about-grid">
          <div className={`reveal${visible ? ' in' : ''}`}>
            <p className="about-bio">
              Soy Ingeniero de Software.
              Desarrollo proyectos web, móviles y videojuegos.
            </p>
            <ul className="about-areas" aria-label="Áreas de trabajo">
              {AREAS.map(a => <li key={a} className="pill">{a}</li>)}
            </ul>
            {CV_URL && (
              <a href={CV_URL} download className="btn-p about-cv">Descargar CV</a>
            )}
          </div>

          <div className={`about-facts reveal${visible ? ' in' : ''}`} style={{ transitionDelay:'150ms' }}>
            <div className={`stats-grid${FACTS.length === 1 ? ' single' : ''}`}>
              {FACTS.map(f => (
                <div key={f.label} className="about-fact">
                  <div className={`grad-text stat-num${f.text ? ' stat-text' : ''}`}>{f.num}</div>
                  <div className="about-fact-label">{f.label}</div>
                </div>
              ))}
            </div>
            <div className="about-status">
              <span className="anim-pulse" aria-hidden="true" />
              Disponible para proyectos y colaboraciones
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
