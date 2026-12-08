import { siteConfig } from '../config/siteConfig'

export function imageUrl(photoId: string): string {
  if (!/^photo-[a-zA-Z0-9-]+$/.test(photoId)) {
    throw new Error(`Invalid local photo ID: ${photoId}`)
  }

  return `${siteConfig.basePath}images/${photoId}.jpg`
}
