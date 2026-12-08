import { useState } from 'react'
import { Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import { demoCategories } from '../data/demos'
import { useLanguage } from '../i18n/LanguageContext'

export default function CatalogPage() {
  const [query, setQuery] = useState('')
  const [style, setStyle] = useState('all')
  const { copy } = useLanguage()
  const filtered = demoCategories.filter((demo) =>
    `${copy.demos[demo.slug].name} ${copy.demos[demo.slug].description} ${copy.demos[demo.slug].style} ${copy.demos[demo.slug].features.join(' ')}`
      .toLowerCase()
      .includes(query.toLowerCase())
    && (style === 'all' || demo.slug === style),
  )
  const styles = demoCategories.map((demo) => ({ value: demo.slug, label: copy.demos[demo.slug].style }))

  return (
    <MainLayout>
      <section className="page-heading">
        <p className="eyebrow">{copy.catalog.eyebrow}</p>
        <h1>{copy.catalog.title}</h1>
        <label>
          <span>{copy.catalog.searchLabel}</span>
          <input id="demo-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={copy.catalog.searchPlaceholder} />
        </label>
        <label className="catalog-filter" htmlFor="demo-style">
          <span>{copy.catalog.styleLabel}</span>
          <select id="demo-style" value={style} onChange={(event) => setStyle(event.target.value)}>
            <option value="all">{copy.catalog.allStyles}</option>
            {styles.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
        </label>
        <p className="catalog-count" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? copy.catalog.demoCountOne : copy.catalog.demoCountMany}
        </p>
      </section>
      <section className="catalog-grid">
        {filtered.map((demo) => {
          const demoCopy = copy.demos[demo.slug]
          return (
            <article key={demo.slug} className="demo-card">
              <Link to={`/demos/${demo.slug}`}>
                <img src={demo.image} alt={`${demoCopy.name} ${copy.catalog.previewAlt}`} loading="lazy" />
              </Link>
              <div>
                <p className="demo-style">{demoCopy.style}</p>
                <h2>{demoCopy.name}</h2>
                <p>{demoCopy.description}</p>
                <ul>{demoCopy.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <Link className="button primary" to={`/demos/${demo.slug}`}>{copy.catalog.viewDemo}</Link>
              </div>
            </article>
          )
        })}
        {filtered.length === 0 && (
          <p className="catalog-empty" role="status">{copy.catalog.empty}</p>
        )}
      </section>
    </MainLayout>
  )
}
