import { imageUrl } from '../utils/imageUrl'
import type { DemoSlug } from '../i18n/siteCopy'

export type DemoCategory = {
  slug: DemoSlug
  name: string
  description: string
  style: string
  features: string[]
  accent: string
  image: string
}

export const demoCategories: DemoCategory[] = [
  {
    slug: 'restaurant',
    name: 'Restaurant & Cafe',
    description: 'Premium dining experience with menus, gallery, and reservations.',
    style: 'Warm editorial',
    features: ['Menu filtering', 'Reservations', 'Gallery'],
    accent: '#b85c38',
    image: imageUrl('photo-1517248135467-4c7edcad34c4'),
  },
  {
    slug: 'real-estate',
    name: 'Real Estate Agency',
    description: 'Property discovery for a refined residential brokerage.',
    style: 'Luxury brokerage',
    features: ['Property search', 'Filters', 'Inquiries'],
    accent: '#1d3557',
    image: imageUrl('photo-1600607687920-4e2a09cf159d'),
  },
  {
    slug: 'healthcare',
    name: 'Healthcare & Dental',
    description: 'A calm, trustworthy clinic experience for modern patients.',
    style: 'Clinical minimal',
    features: ['Services', 'Doctor profiles', 'Appointments'],
    accent: '#287c86',
    image: imageUrl('photo-1629909613654-28e377c37b09'),
  },
  {
    slug: 'beauty-salon',
    name: 'Beauty Salon & Spa',
    description: 'An elegant service and booking experience for beauty brands.',
    style: 'Soft luxury',
    features: ['Service pricing', 'Staff', 'Booking'],
    accent: '#b66f7a',
    image: imageUrl('photo-1560066984-138dadb4c035'),
  },
  {
    slug: 'construction',
    name: 'Construction & Contractor',
    description: 'A confident portfolio and quote experience for contractors.',
    style: 'Industrial modern',
    features: ['Projects', 'Process', 'Quote request'],
    accent: '#e87532',
    image: imageUrl('photo-1503387762-592deb58ef4e'),
  },
]
