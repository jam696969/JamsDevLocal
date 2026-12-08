import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import ContactPage from './pages/ContactPage'
import RestaurantDemo from './demos/restaurant/RestaurantDemo'
import RealEstateDemo from './demos/real-estate/RealEstateDemo'
import HealthcareDemo from './demos/healthcare/HealthcareDemo'
import BeautySalonDemo from './demos/beauty-salon/BeautySalonDemo'
import ConstructionDemo from './demos/construction/ConstructionDemo'
import NotFoundPage from './pages/NotFoundPage'
import './styles/restaurantTheme.css'
import './styles/demoColorThemes.css'
import ScrollProgress from './components/ScrollProgress'
import FAQPage from './pages/FAQPage'
import PlanningChecklistPage from './pages/PlanningChecklistPage'
import { LanguageProvider } from './i18n/LanguageContext'

function App() {
  return (
    <LanguageProvider>
      <ScrollProgress />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/demos" element={<CatalogPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/checklist" element={<PlanningChecklistPage />} />
        <Route path="/demos/restaurant" element={<RestaurantDemo />} />
        <Route path="/demos/real-estate" element={<RealEstateDemo />} />
        <Route path="/demos/healthcare" element={<HealthcareDemo />} />
        <Route path="/demos/beauty-salon" element={<BeautySalonDemo />} />
        <Route path="/demos/construction" element={<ConstructionDemo />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </LanguageProvider>
  )
}

export default App
