import { useEffect, useRef, useState } from 'react'
import { siteConfig } from '../config/siteConfig'
import './productRotationCanvas.css'

const MINIMUM_FRAME_COUNT = 30
const DESKTOP_CACHE_LIMIT = 12
const MOBILE_CACHE_LIMIT = 7
const FRAME_PATH_PATTERN = /^(?:[a-zA-Z0-9_-]+\/)*frame-\d{4,}\.(?:webp|avif)$/
export type ProductSequenceId = 'signature-dish' | 'real-estate' | 'dental-clinic' | 'construction' | 'beauty-salon'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function readFrameList(value: unknown, field: string): string[] {
  if (!Array.isArray(value) || !value.every((path) => typeof path === 'string' && FRAME_PATH_PATTERN.test(path))) {
    throw new Error(`The product frame manifest has an invalid "${field}" list.`)
  }

  if (new Set(value).size !== value.length) {
    throw new Error(`The product frame manifest contains duplicate paths in "${field}".`)
  }

  return value
}

export default function ProductRotationCanvas({ fallbackImage, sequenceId }: { fallbackImage: string; sequenceId: ProductSequenceId }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState('Loading background sequence frames.')

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      setStatus('Canvas rendering is unavailable; showing the static preview.')
      return
    }

    const context = canvas.getContext('2d', { alpha: false })
    if (!context) {
      setStatus('Canvas rendering is unavailable; showing the static preview.')
      return
    }

    const renderCanvas: HTMLCanvasElement = canvas
    const renderContext: CanvasRenderingContext2D = context
    let disposed = false
    let animationFrame = 0
    let sequenceFrames: string[] = []
    let mobileFrames: string[] = []
    let targetFrameIndex = 0
    let lastProgress = 0
    const decodedImages = new Map<string, HTMLImageElement>()
    const loadingImages = new Set<string>()
    const fallback = new Image()
    fallback.decoding = 'async'

    function canvasSize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      const width = window.innerWidth
      const height = window.innerHeight
      renderCanvas.width = Math.round(width * ratio)
      renderCanvas.height = Math.round(height * ratio)
      renderContext.setTransform(ratio, 0, 0, ratio, 0, 0)
      return { width, height }
    }

    function drawFallback() {
      const { width, height } = canvasSize()
      renderContext.fillStyle = '#17110d'
      renderContext.fillRect(0, 0, width, height)

      if (!fallback.complete || fallback.naturalWidth === 0) return

      const scale = Math.max(width / fallback.naturalWidth, height / fallback.naturalHeight)
      const drawWidth = fallback.naturalWidth * scale
      const drawHeight = fallback.naturalHeight * scale
      renderContext.filter = 'brightness(.58) saturate(.88)'
      renderContext.drawImage(fallback, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight)
      renderContext.filter = 'none'
    }

    function drawFrame(image: HTMLImageElement) {
      const { width, height } = canvasSize()
      renderContext.fillStyle = '#17110d'
      renderContext.fillRect(0, 0, width, height)

      const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight)
      const drawWidth = image.naturalWidth * scale
      const drawHeight = image.naturalHeight * scale
      renderContext.save()
      renderContext.shadowColor = 'rgba(0, 0, 0, .45)'
      renderContext.shadowBlur = Math.min(width, height) * .055
      renderContext.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight)
      renderContext.restore()
      renderContext.fillStyle = 'rgba(17, 12, 10, .12)'
      renderContext.fillRect(0, 0, width, height)
    }

    function frameSource(index: number) {
      const useMobile = window.innerWidth <= 768 && mobileFrames.length === sequenceFrames.length
      const file = useMobile ? mobileFrames[index] : sequenceFrames[index]
      return `${siteConfig.basePath}product-frames/${sequenceId}/${file}`
    }

    function trimCache(currentSource: string) {
      const limit = window.innerWidth <= 768 ? MOBILE_CACHE_LIMIT : DESKTOP_CACHE_LIMIT
      while (decodedImages.size > limit) {
        const oldestSource = decodedImages.keys().next().value
        if (!oldestSource) break
        if (oldestSource === currentSource) {
          const currentImage = decodedImages.get(oldestSource)
          decodedImages.delete(oldestSource)
          if (currentImage) decodedImages.set(oldestSource, currentImage)
          continue
        }
        decodedImages.delete(oldestSource)
      }
    }

    function loadFrame(index: number) {
      if (index < 0 || index >= sequenceFrames.length) return
      const source = frameSource(index)
      const cached = decodedImages.get(source)
      if (cached) {
        decodedImages.delete(source)
        decodedImages.set(source, cached)
        return
      }
      if (loadingImages.has(source)) return

      const image = new Image()
      image.decoding = 'async'
      loadingImages.add(source)
      image.src = source

      image.decode().then(() => {
        loadingImages.delete(source)
        if (disposed) return
        decodedImages.set(source, image)
        trimCache(frameSource(targetFrameIndex))
        if (index === targetFrameIndex) drawFrame(image)
      }).catch((error: unknown) => {
        loadingImages.delete(source)
        if (disposed) return
        console.error(`Unable to decode background sequence frame ${index + 1}.`, error)
        setStatus(`Frame ${index + 1} could not be loaded. Showing the nearest available frame.`)
      })
    }

    function renderCurrentFrame() {
      if (sequenceFrames.length < MINIMUM_FRAME_COUNT) return
      window.cancelAnimationFrame(animationFrame)
      animationFrame = window.requestAnimationFrame(() => {
        const maximumScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        const progress = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 0
          : Math.min(1, Math.max(0, window.scrollY / maximumScroll))
        targetFrameIndex = Math.round(progress * (sequenceFrames.length - 1))

        const currentSource = frameSource(targetFrameIndex)
        const currentImage = decodedImages.get(currentSource)
        if (currentImage) drawFrame(currentImage)
        else if (decodedImages.size === 0) drawFallback()

        const direction = progress >= lastProgress ? 1 : -1
        lastProgress = progress
        loadFrame(targetFrameIndex)
        loadFrame(targetFrameIndex + direction)
        loadFrame(targetFrameIndex + direction * 2)
      })
    }

    function handleResize() {
      if (sequenceFrames.length < MINIMUM_FRAME_COUNT) drawFallback()
      else renderCurrentFrame()
    }

    function handleScroll() {
      renderCurrentFrame()
    }

    fallback.onload = () => {
      if (decodedImages.size === 0) drawFallback()
    }
    fallback.onerror = (error) => {
      console.error('Unable to load the static background preview image.', error)
      setStatus('The static background preview image could not be loaded.')
    }
    fallback.src = fallbackImage
    drawFallback()

    async function loadManifest() {
      try {
        const response = await fetch(`${siteConfig.basePath}product-frames/${sequenceId}/manifest.json`)
        if (!response.ok) {
          throw new Error(`Background sequence manifest request failed with HTTP ${response.status}.`)
        }

        const data: unknown = await response.json()
        if (!isRecord(data)) throw new Error('The product frame manifest must be an object.')

        sequenceFrames = readFrameList(data.frames, 'frames')
        mobileFrames = data.mobileFrames === undefined
          ? []
          : readFrameList(data.mobileFrames, 'mobileFrames')

        if (mobileFrames.length > 0 && mobileFrames.length !== sequenceFrames.length) {
          throw new Error('The desktop and mobile frame lists must contain the same number of frames.')
        }

        if (sequenceFrames.length < MINIMUM_FRAME_COUNT) {
          setStatus(`Background sequence is not active: add at least ${MINIMUM_FRAME_COUNT} matching frames. Showing a static preview.`)
          return
        }

        setStatus(`${sequenceFrames.length}-frame background sequence ready. Scroll to scrub.`)
        for (let index = 0; index < Math.min(4, sequenceFrames.length); index += 1) {
          loadFrame(index)
        }
        renderCurrentFrame()
      } catch (error) {
        console.error('Unable to initialize the background image sequence.', error)
        if (!disposed) {
          setStatus('Background sequence is unavailable. Showing the static preview.')
          drawFallback()
        }
      }
    }

    void loadManifest()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleResize)

    return () => {
      disposed = true
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      fallback.onload = null
      fallback.onerror = null
    }
  }, [fallbackImage, sequenceId])

  return (
    <>
      <div className="product-rotation-background" aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>
      <p className="product-rotation-status" role="status">{status}</p>
    </>
  )
}
