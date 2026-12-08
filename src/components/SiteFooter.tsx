import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { useLanguage } from '../i18n/LanguageContext'

const currentYear = new Date().getFullYear()

export default function SiteFooter() {
  const { copy } = useLanguage()

  return (
    <footer className="site-footer">
      <div>
        <strong>{siteConfig.businessName}</strong>
        <p>{copy.footer.tagline}</p>
        <address className="footer-contact">
          <a href={`mailto:${siteConfig.businessEmail}`}>{siteConfig.businessEmail}</a>
          <a href={`tel:${siteConfig.phoneNumber}`}>{siteConfig.phoneNumber}</a>
          <a href={siteConfig.socialLinks.facebook} target="_blank" rel="noopener noreferrer">{copy.footer.facebook}</a>
          <a href={siteConfig.portfolioUrl} target="_blank" rel="noopener noreferrer">{copy.footer.portfolio}</a>
        </address>
      </div>
      <div className="footer-links">
        <Link to="/demos">{copy.nav.demos}</Link>
        <Link to="/services">{copy.nav.services}</Link>
        <Link to="/about">{copy.nav.about}</Link>
        <Link to="/faq">{copy.nav.faq}</Link>
        <Link to="/checklist">{copy.nav.checklist}</Link>
        <Link to="/contact">{copy.nav.startProject}</Link>
      </div>
      <p className="copyright">&copy; {currentYear} {siteConfig.businessName}</p>
    </footer>
  )
}
