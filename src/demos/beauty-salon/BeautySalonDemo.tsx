import { useState } from 'react'
import { Link } from 'react-router-dom'
import DemoColorThemePicker from '../../components/DemoColorThemePicker'
import DemoNotice from '../../components/DemoNotice'
import DemoStatusNotice from '../../components/DemoStatusNotice'
import ProductRotationCanvas from '../../components/ProductRotationCanvas'
import { useAutoHideNavigation } from '../../components/useAutoHideNavigation'
import { siteConfig } from '../../config/siteConfig'
import { imageUrl } from '../../utils/imageUrl'
import './beauty-salon.css'

const services = [
  ['Signature Facial', '75 min', '$145'],
  ['Contour & Glow', '60 min', '$120'],
  ['Botanical Massage', '90 min', '$180'],
  ['Salon Styling', '45 min', '$85'],
]

export default function BeautySalonDemo() {
  const [selected, setSelected] = useState(services[0][0])
  const [submitted, setSubmitted] = useState(false)
  const navHidden = useAutoHideNavigation()

  return (
  <DemoColorThemePicker category="beauty-salon">
    <div className="beauty-demo">
      <ProductRotationCanvas
        sequenceId="beauty-salon"
        fallbackImage={`${siteConfig.basePath}product-frames/beauty-salon/frame-0001.webp`}
      />
      <header className={`beauty-nav${navHidden ? ' is-hidden' : ''}`}>
        <Link className="beauty-brand" to="/demos/beauty-salon">MAISON <span>ROSE</span></Link>
        <nav aria-label="Salon navigation"><a href="#services">Services</a><a href="#gallery">Gallery</a><a href="#artists">Artists</a><a href="#booking">Book Now</a></nav>
      </header>
      <main>
        <section className="beauty-hero">
          <img src={imageUrl('photo-1560066984-138dadb4c035')} alt="Elegant salon interior" />
          <div><p>The art of feeling renewed</p><h1>Beauty in<br />its quietest form.</h1><a href="#services">Discover Services</a></div>
        </section>
        <section className="beauty-services" id="services">
          <div className="beauty-heading"><p>Our Menu</p><h2>Signature rituals</h2></div>
          <div className="beauty-service-list">
            {services.map(([name, duration, price]) => <button type="button" key={name} className={selected === name ? 'selected' : ''} aria-pressed={selected === name} onClick={() => setSelected(name)}><span>{name}</span><span>{duration}</span><strong>{price}</strong></button>)}
          </div>
        </section>
        <section className="beauty-gallery" id="gallery">
          {[ 'photo-1522337360788-8b13dee7a37e', 'photo-1487412947147-5cebf100ffc2', 'photo-1519415510236-718bdfcd89c8', 'photo-1527799820374-dcf8d9d4a388' ].map((image, index) => <img key={image} src={imageUrl(image)} alt={['Salon styling station', 'Beauty artist portrait', 'Relaxing spa treatment', 'Salon interior detail'][index]} loading="lazy" />)}
        </section>
        <section className="beauty-artists" id="artists">
          <div><p>The artists</p><h2>Care, craft, and an eye for individuality.</h2></div>
          <article><img src={imageUrl('photo-1499952127939-9bbf5af6c51c')} alt="Portrait of fictional senior stylist Elena Moreau" loading="lazy" /><h3>Elena Moreau</h3><p>Senior Stylist</p></article>
          <article><img src={imageUrl('photo-1534528741775-53994a69daeb')} alt="Portrait of fictional skin therapist Sophie Laurent" loading="lazy" /><h3>Sophie Laurent</h3><p>Skin Therapist</p></article>
        </section>
        <section className="beauty-booking" id="booking">
          <div><p>Reserve a ritual</p><h2>Choose your preferred service.</h2></div>
          <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
            <label>Service<select value={selected} onChange={(event) => setSelected(event.target.value)}>{services.map(([name]) => <option key={name}>{name}</option>)}</select></label>
            <label>Name<input required placeholder="Your name" /></label>
            <label>Preferred date<input required type="date" /></label>
            <button type="submit">Request Booking</button>
          </form>
          {submitted && <DemoStatusNotice>Demo booking only — no appointment was created.</DemoStatusNotice>}
        </section>
      </main>
      <DemoNotice category="beauty-salon" />
    </div>
  </DemoColorThemePicker>
  )
}
