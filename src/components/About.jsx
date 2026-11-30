import useReveal from '../hooks/useReveal'
import SectionHeader from './SectionHeader'
import { CV_URL } from '../config/site'
import { PROJECTS, CATEGORIES } from '../data/projects'

const MAX_TECH = 6

function topTech(projects) {
  const counts = new Map()
  projects.forEach(p => p.stack.forEach(t => counts.set(t, (counts.get(t) ?? 0) + 1)))
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, MAX_TECH)
    .map(([t]) => t)
}

const AREAS = CATEGORIES
  .map(c => {
    const projects = PROJECTS.filter(p => p.category === c.key)
    return { ...c, count: projects.length, tech: topTech(projects) }
  })
  .filter(a => a.count > 0)

function AreaCard({ area, delay, visible }) {
  return (
    <article className={`area-card${area.cyan ? ' c' : ''} reveal${visible ? ' in' : ''}`} style={{ transitionDelay:`${delay}ms` }}>
      <div className="area-head">
        <span aria-hidden="true" className="area-icon">{area.icon}</span>
        <h3 className="area-title">{area.label}</h3>
      </div>
      <p className="area-count">{area.count} {area.count === 1 ? 'proyecto' : 'proyectos'}</p>
      <ul className="area-tech" aria-label={`Tecnologías de ${area.label}`}>
        {area.tech.map(t => (
          <li key={t}><span className="area-dot" aria-hidden="true" />{t}</li>
        ))}
      </ul>
    </article>
  )
}

export default function About() {
  const [ref, visible] = useReveal(0.15)

  return (
    <section id="sobre-mi" className="section section-tight">
      <div className="container-x">
        <SectionHeader label="Perfil" highlight="Sobre mí" compact />

        <div ref={ref} className="about-grid">
          <div className={`about-main reveal${visible ? ' in' : ''}`}>
            <p className="about-bio">
              Soy Ingeniero de Software. Desarrollo aplicaciones web, móviles y videojuegos con React,
              ASP.NET Core y Godot. Me enfoco en código limpio, arquitectura clara y una interfaz cuidada.
            </p>
            <div className="about-status">
              <span className="anim-pulse" aria-hidden="true" />
              Disponible para proyectos y colaboraciones
            </div>
            {CV_URL && (
              <a href={CV_URL} download className="btn-p about-cv">Descargar CV</a>
            )}
          </div>

          <div className="area-grid">
            {AREAS.map((a, i) => <AreaCard key={a.key} area={a} delay={150 + i * 100} visible={visible} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
