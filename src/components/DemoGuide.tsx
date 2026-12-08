import { useEffect, useState } from 'react'
import type { DemoSlug } from '../i18n/siteCopy'

type TourStep = {
  target: string
  title: string
  description: string
}

const tourSteps: Record<DemoSlug, TourStep[]> = {
  restaurant: [
    { target: 'menu', title: 'Browse the menu', description: 'Filter dishes by course and explore the featured items.' },
    { target: 'reserve', title: 'Try a reservation request', description: 'Choose a date, time, and party size to preview the booking flow.' },
    { target: 'visit', title: 'Plan a visit', description: "Find the restaurant's sample opening hours and location." },
  ],
  'real-estate': [
    { target: 'properties', title: 'Explore properties', description: 'Filter the sample listings and open a property card for details.' },
    { target: 'agents', title: 'Meet the advisor', description: 'See how a broker profile can build confidence and invite contact.' },
    { target: 'contact', title: 'Preview an inquiry', description: 'Try the short inquiry form; it does not send or store information.' },
  ],
  healthcare: [
    { target: 'services', title: 'Explore care services', description: 'Review the clinic’s service overview and patient pathways.' },
    { target: 'faq', title: 'Find quick answers', description: 'Open a question to preview an accessible FAQ interaction.' },
    { target: 'appointment', title: 'Request an appointment', description: 'Preview the appointment form. It does not create a real booking.' },
  ],
  'beauty-salon': [
    { target: 'services', title: 'Choose a service', description: 'Select a salon ritual to see the service menu interaction.' },
    { target: 'gallery', title: 'Browse the gallery', description: 'View imagery that helps communicate the salon’s atmosphere.' },
    { target: 'booking', title: 'Preview a booking request', description: 'Choose a service and preferred date. No appointment is created.' },
  ],
  construction: [
    { target: 'services', title: 'Review capabilities', description: 'See how the site groups construction and renovation services.' },
    { target: 'projects', title: 'Explore project work', description: 'Filter project examples and open a project for more detail.' },
    { target: 'quote', title: 'Preview a quote request', description: 'See how a focused project form can collect the details a contractor needs.' },
  ],
}

export default function DemoGuide({ category }: { category: DemoSlug }) {
  const [isOpen, setIsOpen] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)
  const steps = tourSteps[category]
  const step = steps[stepIndex]

  useEffect(() => {
    if (!isOpen) return

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  function showStep(index: number) {
    setStepIndex(index)
    document.getElementById(steps[index].target)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  function toggleTour() {
    if (isOpen) {
      setIsOpen(false)
    } else {
      setIsOpen(true)
      showStep(0)
    }
  }

  function advanceTour() {
    if (stepIndex === steps.length - 1) {
      setIsOpen(false)
      return
    }
    showStep(stepIndex + 1)
  }

  return (
    <>
      <button className="demo-guide-trigger" type="button" aria-expanded={isOpen} aria-controls="demo-guide-panel" onClick={toggleTour}>
        {isOpen ? 'Close tour' : 'Guided tour'}
      </button>
      <aside
        className="demo-guide-panel"
        id="demo-guide-panel"
        aria-labelledby="demo-guide-heading"
        aria-live="polite"
        hidden={!isOpen}
      >
        <div className="demo-guide-heading">
          <div>
            <p>DEMO WALKTHROUGH · {stepIndex + 1}/{steps.length}</p>
            <h2 id="demo-guide-heading">{step.title}</h2>
          </div>
          <button type="button" onClick={() => setIsOpen(false)}>Close</button>
        </div>
        <p>{step.description}</p>
        <div className="demo-guide-actions">
          <button type="button" disabled={stepIndex === 0} onClick={() => showStep(stepIndex - 1)}>Previous</button>
          <button type="button" onClick={advanceTour}>{stepIndex === steps.length - 1 ? 'Finish tour' : 'Next section'}</button>
        </div>
      </aside>
    </>
  )
}
