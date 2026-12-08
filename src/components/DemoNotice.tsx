import { Link } from 'react-router-dom'
import { demoCategories } from '../data/demos'
import type { DemoSlug } from '../i18n/siteCopy'
import DemoGuide from './DemoGuide'

export default function DemoNotice({ category }: { category: DemoSlug }) {
  const currentIndex = demoCategories.findIndex((demo) => demo.slug === category)
  const previous = currentIndex > 0 ? demoCategories[currentIndex - 1] : undefined
  const next = currentIndex >= 0 && currentIndex < demoCategories.length - 1
    ? demoCategories[currentIndex + 1]
    : undefined

  return (
    <aside className="demo-notice" aria-label="Demo notice">
      <span>Website concept by JamsDevLocal — This is a demonstration website.</span>
      <nav className="demo-sequence-nav" aria-label="Demo navigation">
        <Link to="/demos">All demos</Link>
        {previous && (
          <Link to={`/demos/${previous.slug}`} aria-label={`Previous demo: ${previous.name}`}>
            <span aria-hidden="true">←</span><span className="demo-nav-name">{previous.name}</span><span className="demo-nav-short">Previous</span>
          </Link>
        )}
        {next && (
          <Link to={`/demos/${next.slug}`} aria-label={`Next demo: ${next.name}`}>
            <span className="demo-nav-name">{next.name}</span><span className="demo-nav-short">Next</span><span aria-hidden="true">→</span>
          </Link>
        )}
        <DemoGuide category={category} />
      </nav>
      <Link className="demo-notice-cta" to={`/contact?category=${encodeURIComponent(category)}`}>Build My Website</Link>
    </aside>
  )
}
