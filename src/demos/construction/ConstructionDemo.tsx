import { useState } from 'react'
import { Link } from 'react-router-dom'
import AccessibleDialog from '../../components/AccessibleDialog'
import DemoColorThemePicker from '../../components/DemoColorThemePicker'
import DemoNotice from '../../components/DemoNotice'
import DemoStatusNotice from '../../components/DemoStatusNotice'
import ProductRotationCanvas from '../../components/ProductRotationCanvas'
import { useAutoHideNavigation } from '../../components/useAutoHideNavigation'
import { siteConfig } from '../../config/siteConfig'
import { imageUrl } from '../../utils/imageUrl'
import './construction.css'

const projects = [
  { title: 'Atlas Warehouse', type: 'Commercial', image: 'photo-1497366754035-f200968a6e72' },
  { title: 'Ridgeview Residence', type: 'Residential', image: 'photo-1600585154340-be6161a56a0c' },
  { title: 'Union Civic Hall', type: 'Renovation', image: 'photo-1487958449943-2429e8be8625' },
]

export default function ConstructionDemo() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const navHidden = useAutoHideNavigation()
  const visible = filter === 'All' ? projects : projects.filter((project) => project.type === filter)

  return (
  <DemoColorThemePicker category="construction">
    <div className="construction-demo">
      <ProductRotationCanvas
        sequenceId="construction"
        fallbackImage={`${siteConfig.basePath}product-frames/construction/frame-0001.webp`}
      />
      <header className={`construction-nav${navHidden ? ' is-hidden' : ''}`}>
        <Link className="construction-brand" to="/demos/construction"><span>▲</span> NORTHLINE <small>CONSTRUCTION</small></Link>
        <nav aria-label="Construction navigation"><a href="#services">Services</a><a href="#projects">Projects</a><a href="#process">Process</a><a className="construction-quote" href="#quote">Request a Quote</a></nav>
      </header>
      <main>
        <section className="construction-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(30,31,29,.9),rgba(30,31,29,.12)),url("${imageUrl('photo-1503387762-592deb58ef4e')}")` }}>
          <div><p>Built with purpose</p><h1>Structures that<br />stand the test of time.</h1><a href="#projects">View Our Work</a></div>
        </section>
        <section className="construction-about" id="services">
          <div><p>What we build</p><h2>From planning to final handover.</h2></div>
          <div className="construction-services">
            {['Commercial Construction', 'Residential Projects', 'Renovation & Fit-Out', 'Project Management'].map((service, index) => <article key={service}><span>0{index + 1}</span><h3>{service}</h3><p>Clear scopes, coordinated teams, and accountable delivery.</p></article>)}
          </div>
        </section>
        <section className="construction-projects" id="projects">
          <div className="construction-heading"><div><p>Selected work</p><h2>Recent Projects</h2></div><div className="project-filters" aria-label="Filter projects">{['All', 'Commercial', 'Residential', 'Renovation'].map((item) => <button type="button" key={item} className={filter === item ? 'active' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div></div>
          <div className="construction-grid">{visible.map((project) => <article key={project.title}><button type="button" onClick={() => setSelected(project)}><img src={imageUrl(project.image)} alt={project.title} loading="lazy" /><span>{project.type}</span><h3>{project.title}</h3></button></article>)}</div>
        </section>
        <section className="construction-process" id="process">
          <div><p>How we work</p><h2>A disciplined path from brief to build.</h2></div>
          {['Discover', 'Plan', 'Build', 'Deliver'].map((step, index) => <article key={step}><span>0{index + 1}</span><h3>{step}</h3></article>)}
        </section>
        <section className="construction-quote" id="quote">
          <div><p>Start a project</p><h2>Tell us what you&apos;re planning.</h2></div>
          <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}><input aria-label="Name" autoComplete="name" required placeholder="Name" /><input aria-label="Email" autoComplete="email" required type="email" placeholder="Email" /><select aria-label="Project type" required defaultValue=""><option value="" disabled>Project type</option><option>Commercial</option><option>Residential</option><option>Renovation</option></select><textarea aria-label="Project description" required placeholder="Project description" rows={4} /><button type="submit">Request Demo Quote</button></form>
          {submitted && <DemoStatusNotice>Demo request complete — no information was transmitted.</DemoStatusNotice>}
        </section>
      </main>
      {selected && <AccessibleDialog className="construction-modal" label={selected.title} onClose={() => setSelected(null)}><button type="button" aria-label="Close" data-dialog-close="true">×</button><img src={imageUrl(selected.image)} alt={selected.title} /><p>{selected.type}</p><h2>{selected.title}</h2></AccessibleDialog>}
      <DemoNotice category="construction" />
    </div>
  </DemoColorThemePicker>
  )
}
