import { Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import { useLanguage } from '../i18n/LanguageContext'

export default function NotFoundPage() {
  const { copy } = useLanguage()

  return (
    <MainLayout>
      <section className="page-heading">
        <p className="eyebrow">404</p>
        <h1>{copy.notFound.title}</h1>
        <Link className="button primary" to="/">{copy.notFound.returnHome}</Link>
      </section>
    </MainLayout>
  )
}
