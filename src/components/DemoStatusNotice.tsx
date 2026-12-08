import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'

export default function DemoStatusNotice({ children }: { children: ReactNode }) {
  return createPortal(
    <p className="demo-status-toast" role="status" aria-live="polite">{children}</p>,
    document.body,
  )
}
