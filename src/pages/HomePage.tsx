import { Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import { demoCategories } from '../data/demos'
import { useLanguage } from '../i18n/LanguageContext'

export default function HomePage() {
  const { copy } = useLanguage()

  return (
    <MainLayout>
      <section className="main-hero">
        <div>
          <p className="eyebrow">{copy.home.eyebrow}</p>
          <h1>{copy.home.title}</h1>
          <p>{copy.home.description}</p>
          <div className="hero-actions">
            <Link className="button primary" to="/demos">{copy.home.exploreDemos}</Link>
            <Link className="button secondary" to="/contact">{copy.home.startProject}</Link>
          </div>
        </div>
        <div className="hero-preview" aria-label={copy.home.previewLabel}>
          {demoCategories.slice(0, 3).map((demo) => (
            <Link key={demo.slug} to={`/demos/${demo.slug}`} className="preview-card">
              <img src={demo.image} alt="" loading={demo.slug === 'restaurant' ? 'eager' : 'lazy'} />
              <span>{copy.demos[demo.slug].name}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section">
        <p className="eyebrow">{copy.home.categoryEyebrow}</p>
        <h2>{copy.home.categoryTitle}</h2>
        <div className="category-grid">
          {demoCategories.map((demo) => {
            const demoCopy = copy.demos[demo.slug]
            return (
              <Link key={demo.slug} to={`/demos/${demo.slug}`} className="category-card">
              <div className="category-card-media">
                <img src={demo.image} alt="" loading="lazy" />
                <span className="category-card-style">{demoCopy.style}</span>
              </div>
              <div className="category-card-content">
                <span className="category-accent" style={{ background: demo.accent }} />
                <h3>{demoCopy.name}</h3>
                <p>{demoCopy.description}</p>
                <ul aria-label={`${demoCopy.name} ${copy.home.featuresLabel}`}>
                  {demoCopy.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <span className="text-link">{copy.home.exploreDemo} <span aria-hidden="true">&rarr;</span></span>
              </div>
              </Link>
            )
          })}
        </div>
      </section>
      <section className="section process-preview">
        <div>
          <p className="eyebrow">{copy.home.processEyebrow}</p>
          <h2>{copy.home.processTitle}</h2>
        </div>
        <ol>
          {copy.home.process.map((step, index) => (
            <li key={step.title}><span>0{index + 1}</span><strong>{step.title}</strong><p>{step.description}</p></li>
          ))}
        </ol>
        <div className="process-links">
          <Link className="text-link" to="/services">{copy.home.servicesLink} &rarr;</Link>
          <Link className="text-link" to="/checklist">{copy.home.checklistLink} &rarr;</Link>
        </div>
      </section>
    </MainLayout>
  )
}
