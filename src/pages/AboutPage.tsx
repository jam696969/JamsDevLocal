import MainLayout from '../layouts/MainLayout'
import { useLanguage } from '../i18n/LanguageContext'

export default function AboutPage() {
  const { copy } = useLanguage()

  return (
    <MainLayout>
      <section className="page-heading">
        <p className="eyebrow">{copy.about.eyebrow}</p>
        <h1>{copy.about.title}</h1>
      </section>
      <section className="content-grid">
        <div>
          <h2>{copy.about.heading}</h2>
          <p>{copy.about.description}</p>
        </div>
        <div className="values-card">
          <h3>{copy.about.approach}</h3>
          <ul>
            {copy.about.values.map((value) => <li key={value}>{value}</li>)}
          </ul>
        </div>
      </section>
    </MainLayout>
  )
}
