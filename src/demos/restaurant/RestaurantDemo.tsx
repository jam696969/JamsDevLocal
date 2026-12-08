import { useState } from 'react'
import { Link } from 'react-router-dom'
import DemoColorThemePicker from '../../components/DemoColorThemePicker'
import DemoNotice from '../../components/DemoNotice'
import DemoStatusNotice from '../../components/DemoStatusNotice'
import ProductRotationCanvas from '../../components/ProductRotationCanvas'
import { useAutoHideNavigation } from '../../components/useAutoHideNavigation'
import { siteConfig } from '../../config/siteConfig'
import { imageUrl } from '../../utils/imageUrl'
import './restaurant.css'

const dishes = [
  { name: 'Truffle Tagliatelle', category: 'Mains', price: '$28', image: 'photo-1473093295043-cdd812d0e601' },
  { name: 'Ember-Grilled Salmon', category: 'Mains', price: '$32', image: 'photo-1467003909585-2f8a72700288' },
  { name: 'Heirloom Burrata', category: 'Starters', price: '$16', image: 'photo-1547592180-85f173990554' },
  { name: 'Citrus Garden Tart', category: 'Desserts', price: '$13', image: 'photo-1563729784474-d77dbb933a9e' },
]

export default function RestaurantDemo() {
  const [category, setCategory] = useState('All')
  const [submitted, setSubmitted] = useState(false)
  const navHidden = useAutoHideNavigation()
  const visible = category === 'All' ? dishes : dishes.filter((dish) => dish.category === category)

  return (
  <DemoColorThemePicker category="restaurant">
    <div className="restaurant-demo">
      <ProductRotationCanvas
        sequenceId="signature-dish"
        fallbackImage={`${siteConfig.basePath}product-frames/signature-dish/frame-0001.webp`}
      />
      <div className="restaurant-content">
        <header className={`restaurant-nav${navHidden ? ' is-hidden' : ''}`}>
          <Link className="restaurant-brand" to="/demos/restaurant">Ember & Vine</Link>
          <nav aria-label="Restaurant navigation">
            <a href="#menu">Menu</a>
            <a href="#story">Our Story</a>
            <a href="#visit">Visit</a>
            <a className="restaurant-book" href="#reserve">Reserve</a>
          </nav>
        </header>
        <main>
          <section className="restaurant-hero glass-panel">
            <p className="restaurant-kicker">Our signature dessert · made to share</p>
            <h1>A little sweetness, worth lingering over.</h1>
            <p>Seasonal ingredients, delicate layers, and a table made for a slower kind of evening.</p>
            <a className="restaurant-hero-link" href="#menu">Explore the Menu</a>
          </section>
          <section className="restaurant-intro glass-panel" id="story">
            <p className="restaurant-kicker">Our kitchen</p>
            <h2>Modern dishes, rooted in honest ingredients.</h2>
            <p>Our menus follow the seasons, pairing local produce with enduring techniques and warm hospitality.</p>
          </section>
          <section className="restaurant-menu glass-panel" id="menu">
            <div className="restaurant-section-head">
              <div><p className="restaurant-kicker">A taste of Ember & Vine</p><h2>Featured Menu</h2></div>
              <div className="menu-tabs" role="group" aria-label="Menu categories">
                {['All', 'Starters', 'Mains', 'Desserts'].map((item) => (
                  <button key={item} type="button" className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
                ))}
              </div>
            </div>
            <div className="dish-grid">
              {visible.map((dish) => (
                <article key={dish.name}>
                  <img src={imageUrl(dish.image)} alt={dish.name} loading="lazy" />
                  <div><h3>{dish.name}</h3><span>{dish.price}</span></div>
                </article>
              ))}
            </div>
          </section>
          <section className="restaurant-reserve glass-panel" id="reserve">
            <div><p className="restaurant-kicker">Reservations</p><h2>Save your table.</h2></div>
            <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
              <label>Date<input type="date" required /></label>
              <label>Time<select required defaultValue=""><option value="" disabled>Select</option><option>5:30 PM</option><option>7:00 PM</option><option>8:30 PM</option></select></label>
              <label>Guests<select required defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option></select></label>
              <button type="submit">Check Availability</button>
            </form>
            {submitted && <DemoStatusNotice>Demo reservation only — no booking was made.</DemoStatusNotice>}
          </section>
          <section className="restaurant-visit" id="visit">
            <div className="glass-panel"><p className="restaurant-kicker">Visit</p><h2>Opening Hours</h2><p>Tue–Thu 5–10 PM<br />Fri–Sat 5–11 PM<br />Sunday 4–9 PM</p></div>
            <div className="glass-panel"><p className="restaurant-kicker">Location</p><h2>14 Market Lane</h2><p>Downtown District</p></div>
          </section>
        </main>
      </div>
      <DemoNotice category="restaurant" />
    </div>
  </DemoColorThemePicker>
  )
}
