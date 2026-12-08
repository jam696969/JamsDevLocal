import { Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import { useLanguage } from '../i18n/LanguageContext'

export default function ServicesPage() {
  const { copy } = useLanguage()

  return (
    <MainLayout>
      <section className="page-heading">
        <p className="eyebrow">{copy.services.eyebrow}</p>
        <h1>{copy.services.title}</h1>
      </section>
      <section className="service-grid">
        {copy.services.services.map(({ title, description }) => (
          <article key={title}>
            <h2>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </section>
      <section className="section service-details">
        <div>
          <p className="eyebrow">{copy.services.projectEyebrow}</p>
          <h2>{copy.services.projectTitle}</h2>
          <p>{copy.services.projectDescription}</p>
        </div>
        <div className="service-details-card">
          <h3>{copy.services.itemsTitle}</h3>
          <ul>
            {copy.services.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <Link className="text-link" to="/checklist">{copy.services.checklistLink} &rarr;</Link>
        </div>
      </section>
      <section className="section project-banner">
        <div>
          <p className="eyebrow">{copy.services.bannerEyebrow}</p>
          <h2>{copy.services.bannerTitle}</h2>
        </div>
        <Link className="button primary" to="/contact">{copy.services.startProject}</Link>
      </section>
    </MainLayout>
  )
}
