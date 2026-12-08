import { Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import { useLanguage } from '../i18n/LanguageContext'

export default function FAQPage() {
  const { copy } = useLanguage()

  return (
    <MainLayout>
      <section className="page-heading">
        <p className="eyebrow">{copy.faq.eyebrow}</p>
        <h1>{copy.faq.title}</h1>
      </section>
      <section className="faq-list" aria-label={copy.faq.eyebrow}>
        {copy.faq.items.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
      <section className="section faq-links">
        <Link className="button primary" to="/contact">{copy.nav.startProject}</Link>
        <Link className="text-link" to="/checklist">{copy.nav.checklist} &rarr;</Link>
      </section>
    </MainLayout>
  )
}
