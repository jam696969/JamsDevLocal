import { useEffect, useState } from 'react'

export function useAutoHideNavigation() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let previousScrollY = window.scrollY
    let previousDirection = 0
    let accumulatedDistance = 0
    let animationFrame = 0

    function handleScroll() {
      if (animationFrame) return

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0
        const currentScrollY = window.scrollY

        if (currentScrollY <= 24) {
          setHidden(false)
          previousDirection = 0
          accumulatedDistance = 0
        } else {
          const delta = currentScrollY - previousScrollY
          const direction = Math.sign(delta)

          if (direction !== 0) {
            if (direction !== previousDirection) {
              previousDirection = direction
              accumulatedDistance = 0
            }

            accumulatedDistance += Math.abs(delta)
            if (accumulatedDistance >= 18) {
              setHidden(direction > 0)
              accumulatedDistance = 0
            }
          }
        }

        previousScrollY = currentScrollY
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return hidden
}
