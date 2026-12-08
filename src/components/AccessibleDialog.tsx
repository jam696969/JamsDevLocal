import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

type AccessibleDialogProps = {
  label: string
  className: string
  onClose: () => void
  children: ReactNode
}

export default function AccessibleDialog({
  label,
  className,
  onClose,
  children,
}: AccessibleDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<number | null>(null)
  const closingRef = useRef(false)
  const onCloseRef = useRef(onClose)
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  const requestClose = useCallback(() => {
    if (closingRef.current) return
    closingRef.current = true

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onCloseRef.current()
      return
    }

    setIsClosing(true)
    closeTimerRef.current = window.setTimeout(() => onCloseRef.current(), 280)
  }, [])

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null
    const panel = panelRef.current
    const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    panel?.querySelector<HTMLElement>(focusableSelector)?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        requestClose()
        return
      }

      if (event.key !== 'Tab' || !panel) return

      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(focusableSelector))
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (!first || !last) {
        event.preventDefault()
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    panel?.addEventListener('keydown', handleKeyDown)

    return () => {
      panel?.removeEventListener('keydown', handleKeyDown)
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [requestClose])

  return (
    <div
      className={`${className}${isClosing ? ' is-closing' : ''}`}
      onClickCapture={(event) => {
        if (event.target instanceof Element && event.target.closest('[data-dialog-close]')) requestClose()
      }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) requestClose()
      }}
    >
      <div
        ref={panelRef}
        className={`${className}-panel`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
      >
        {children}
      </div>
    </div>
  )
}
