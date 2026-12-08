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
import './real-estate.css'

const properties = [
  { name: 'The Belvedere', location: 'North Quarter', beds: 4, price: '$1.85M', type: 'House', image: 'photo-1600607687920-4e2a09cf159d' },
  { name: 'Riverview Residence', location: 'Harbor District', beds: 3, price: '$920K', type: 'Apartment', image: 'photo-1600566753190-17f0baa2a6c3' },
  { name: 'Garden House', location: 'West Hills', beds: 5, price: '$2.40M', type: 'House', image: 'photo-1600585154340-be6161a56a0c' },
  { name: 'Glassworks Loft', location: 'Arts District', beds: 2, price: '$780K', type: 'Apartment', image: 'photo-1600607688969-a5bfcd646154' },
]

export default function RealEstateDemo() {
  const [type, setType] = useState('All')
  const [selected, setSelected] = useState<(typeof properties)[number] | null>(null)
  const [inquirySubmitted, setInquirySubmitted] = useState(false)
  const navHidden = useAutoHideNavigation()
  const visible = type === 'All' ? properties : properties.filter((property) => property.type === type)

  return (
  <DemoColorThemePicker category="real-estate">
    <div className="estate-demo">
      <ProductRotationCanvas
        sequenceId="real-estate"
        fallbackImage={`${siteConfig.basePath}product-frames/real-estate/frame-0001.webp`}
      />
      <header className={`estate-nav${navHidden ? ' is-hidden' : ''}`}>
        <Link className="estate-brand" to="/demos/real-estate"><b>H</b> Harthorne <span>ESTATES</span></Link>
        <nav aria-label="Real estate navigation"><a href="#properties">Properties</a><a href="#agents">Our Team</a><a href="#contact">Contact</a></nav>
      </header>
      <main>
        <section className="estate-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(17,38,64,.78),rgba(17,38,64,.08)),url("${imageUrl('photo-1600607687920-4e2a09cf159d')}")` }}>
          <div>
            <p>Distinctive homes. Exceptional guidance.</p>
            <h1>Find a place<br />worth living.</h1>
            <form className="estate-search" onSubmit={(event) => event.preventDefault()}>
              <label>Location<input placeholder="City or neighborhood" /></label>
              <label>Type<select value={type} onChange={(event) => setType(event.target.value)}><option>All</option><option>House</option><option>Apartment</option></select></label>
              <label>Max price<select defaultValue=""><option value="">Any price</option><option>$800K</option><option>$1M</option><option>$2M+</option></select></label>
              <button type="submit">Search</button>
            </form>
          </div>
        </section>
        <section className="estate-properties" id="properties">
          <div className="estate-heading"><div><p>Curated collection</p><h2>Featured Properties</h2></div><button type="button" onClick={() => setType('All')}>View all properties</button></div>
          <div className="estate-grid">
            {visible.map((property) => (
              <article key={property.name}>
                <button type="button" onClick={() => setSelected(property)} aria-label={`View ${property.name}`}>
                  <img src={imageUrl(property.image)} alt={property.name} loading="lazy" />
                  <span className="estate-tag">{property.type}</span>
                  <div><p>{property.location}</p><h3>{property.name}</h3><p>{property.beds} beds · {property.price}</p></div>
                </button>
              </article>
            ))}
          </div>
        </section>
        <section className="estate-agents" id="agents">
          <div><p>Private representation</p><h2>Guidance from the first conversation to closing.</h2></div>
          <div className="agent-card"><img src={imageUrl('photo-1560250097-0b93528c311a')} alt="Fictional property advisor" loading="lazy" /><div><h3>James Holloway</h3><p>Senior Property Advisor</p><a href="#contact">Arrange a conversation</a></div></div>
        </section>
        <section className="estate-contact" id="contact">
          <div><p>Private inquiry</p><h2>Looking for something specific?</h2></div>
          <form onSubmit={(event) => { event.preventDefault(); setInquirySubmitted(true) }}>
            <input aria-label="Your name" autoComplete="name" required placeholder="Your name" />
            <input aria-label="Email address" autoComplete="email" required type="email" placeholder="Email address" />
            <button type="submit">Preview Inquiry</button>
          </form>
          {inquirySubmitted && <DemoStatusNotice>Demo only — no inquiry was sent or stored.</DemoStatusNotice>}
        </section>
      </main>
      {selected && (
        <AccessibleDialog className="estate-modal" label={selected.name} onClose={() => setSelected(null)}>
          <button className="estate-close" type="button" aria-label="Close" data-dialog-close="true">×</button>
          <img src={imageUrl(selected.image)} alt={selected.name} />
          <p>{selected.location}</p><h2>{selected.name}</h2><p>{selected.beds} bedrooms · {selected.price}</p>
        </AccessibleDialog>
      )}
      <DemoNotice category="real-estate" />
    </div>
  </DemoColorThemePicker>
  )
}
