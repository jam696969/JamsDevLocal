import type { ReactNode } from 'react'
import ProductRotationCanvas from '../components/ProductRotationCanvas'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import { siteConfig } from '../config/siteConfig'

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="main-site">
      <ProductRotationCanvas
        sequenceId="real-estate"
        fallbackImage={`${siteConfig.basePath}product-frames/real-estate/frame-0001.webp`}
      />
      <SiteHeader />
      <main className="main-site-content">{children}</main>
      <SiteFooter />
    </div>
  )
}
