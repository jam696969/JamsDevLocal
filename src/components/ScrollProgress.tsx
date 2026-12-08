import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { isDemoPagePath, siteCopy } from '../i18n/siteCopy'

export default function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null)
  const { copy } = useLanguage()
  const location = useLocation()
  const progressLabel = isDemoPagePath(location.pathname)
    ? siteCopy.en.accessibility.progress
    : copy.accessibility.progress

  useEffect(() => {
    const progress = progressRef.current
    if (!progress) return

    let frame = 0

    function updateProgress() {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const currentProgress = progressRef.current
        if (!currentProgress) return

        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
        const amount = scrollableHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
          : 0
        currentProgress.style.setProperty('--reading-progress', String(amount))
        currentProgress.setAttribute('aria-valuenow', String(Math.round(amount * 100)))
      })
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [progressLabel])

  return (
    <div
      ref={progressRef}
      className="scroll-progress"
      role="progressbar"
      aria-label={progressLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    >
      <span />
    </div>
  )
}
