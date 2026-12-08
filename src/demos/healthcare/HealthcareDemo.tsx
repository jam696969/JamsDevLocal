import { useState } from 'react'
import { Link } from 'react-router-dom'
import DemoColorThemePicker from '../../components/DemoColorThemePicker'
import DemoNotice from '../../components/DemoNotice'
import DemoStatusNotice from '../../components/DemoStatusNotice'
import ProductRotationCanvas from '../../components/ProductRotationCanvas'
import { useAutoHideNavigation } from '../../components/useAutoHideNavigation'
import { siteConfig } from '../../config/siteConfig'
import { imageUrl } from '../../utils/imageUrl'
import './healthcare.css'

const services = [
  ['General Dentistry', 'Preventive exams, cleanings, and everyday oral care.'],
  ['Cosmetic Care', 'Professional whitening and restorative smile treatments.'],
  ['Dental Implants', 'Long-term tooth replacement planning and care.'],
  ['Family Dentistry', 'Comfortable care designed for every age.'],
]

const faqs = [
  ['Do you welcome new patients?', 'Yes. Our demo includes a simple appointment request experience for new and returning patients.'],
  ['What should I bring?', 'Bring a photo ID, insurance information if applicable, and any relevant medical history.'],
  ['Are emergency visits available?', 'Emergency availability varies. Contact the clinic directly for urgent concerns.'],
]

export default function HealthcareDemo() {
  const [openFaq, setOpenFaq] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const navHidden = useAutoHideNavigation()

  return (
  <DemoColorThemePicker category="healthcare">
    <div className="health-demo">
      <ProductRotationCanvas
        sequenceId="dental-clinic"
        fallbackImage={`${siteConfig.basePath}product-frames/dental-clinic/frame-0001.webp`}
      />
      <header className={`health-nav${navHidden ? ' is-hidden' : ''}`}>
        <Link className="health-brand" to="/demos/healthcare"><span>+</span> Harborview Dental</Link>
        <nav aria-label="Clinic navigation"><a href="#services">Services</a><a href="#doctors">Doctors</a><a href="#faq">FAQs</a><a className="health-appointment" href="#appointment">Request Appointment</a></nav>
      </header>
      <main>
        <section className="health-hero">
          <div>
            <p>Care with clarity and calm</p>
            <h1>Your healthiest<br />smile starts here.</h1>
            <p>Thoughtful dentistry for families, delivered in a welcoming environment.</p>
            <a href="#appointment">Request an Appointment</a>
          </div>
          <img src={imageUrl('photo-1629909613654-28e377c37b09')} alt="Modern dental clinic" />
        </section>
        <section className="health-trust">
          <div><strong>Comfort-focused</strong><span>Gentle explanations and care</span></div>
          <div><strong>Modern practice</strong><span>Calm, technology-led facilities</span></div>
          <div><strong>Personal attention</strong><span>Plans shaped around you</span></div>
        </section>
        <section className="health-services" id="services">
          <div className="health-heading"><p>Our care</p><h2>Comprehensive dental services</h2></div>
          <div className="health-service-grid">{services.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p><a href="#appointment">Learn more &rarr;</a></article>)}</div>
        </section>
        <section className="health-doctors" id="doctors">
          <img src={imageUrl('photo-1559839734-2b71ea197ec2')} alt="Fictional clinic doctor" loading="lazy" />
          <div><p>Meet the care team</p><h2>Experience that makes every visit feel personal.</h2><p>Our fictional clinical team combines thoughtful communication with modern, prevention-led dentistry.</p><strong>Dr. Maya Chen · Lead Dentist</strong></div>
        </section>
        <section className="health-faq" id="faq">
          <div><p>Common questions</p><h2>Helpful answers before your visit.</h2></div>
          <div>{faqs.map(([question, answer], index) => <article key={question}>
            <button type="button" aria-expanded={openFaq === index} aria-controls={`health-faq-answer-${index}`} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{question}</span><b aria-hidden="true">{openFaq === index ? '−' : '+'}</b></button>
            <div id={`health-faq-answer-${index}`} hidden={openFaq !== index}>{openFaq === index && <p>{answer}</p>}</div>
          </article>)}</div>
        </section>
        <section className="health-appointment" id="appointment">
          <div><p>Appointment request</p><h2>Let&apos;s find a time that works.</h2></div>
          <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
            <label>Full name<input autoComplete="name" required /></label>
            <label>Email address<input autoComplete="email" required type="email" /></label>
            <label>Service<select required defaultValue=""><option value="" disabled>Choose a service</option>{services.map(([title]) => <option key={title}>{title}</option>)}</select></label>
            <label>Preferred date<input required type="date" /></label>
            <button type="submit">Send Demo Request</button>
          </form>
          {submitted && <DemoStatusNotice>Demo only — no appointment was created or patient information stored.</DemoStatusNotice>}
        </section>
      </main>
      <DemoNotice category="healthcare" />
    </div>
  </DemoColorThemePicker>
  )
}
