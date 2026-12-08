import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { useLanguage } from '../i18n/LanguageContext'

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { language, setLanguage, copy } = useLanguage()

  useEffect(() => {
    if (!open) return

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="site-header">
      <Link className="site-brand" to="/" onClick={() => setOpen(false)}>
        <span>{siteConfig.businessName}</span>
      </Link>
      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? copy.nav.closeMenu : copy.nav.openMenu}
        aria-controls="primary-navigation"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      <nav id="primary-navigation" className={open ? 'site-nav is-open' : 'site-nav'} aria-label={copy.nav.primaryNavigation}>
        <NavLink to="/" end onClick={() => setOpen(false)}>{copy.nav.home}</NavLink>
        <NavLink to="/demos" onClick={() => setOpen(false)}>{copy.nav.demos}</NavLink>
        <NavLink to="/about" onClick={() => setOpen(false)}>{copy.nav.about}</NavLink>
        <NavLink to="/services" onClick={() => setOpen(false)}>{copy.nav.services}</NavLink>
        <NavLink to="/faq" onClick={() => setOpen(false)}>{copy.nav.faq}</NavLink>
        <div className="language-switcher" role="group" aria-label={copy.nav.language}>
          <button type="button" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
          <button type="button" aria-pressed={language === 'fil'} onClick={() => setLanguage('fil')}>FIL</button>
        </div>
        <Link className="nav-cta" to="/contact" onClick={() => setOpen(false)}>{copy.nav.startProject}</Link>
      </nav>
    </header>
  )
}
