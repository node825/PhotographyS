import { useState, useRef, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'

interface ZoomableImageProps {
  src: string
  alt: string
  className?: string
}

interface OverlayPosition {
  top: number
  left: number
  width: number
  height: number
}

export function ZoomableImage({ src, alt, className }: ZoomableImageProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [overlayPos, setOverlayPos] = useState<OverlayPosition | null>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const computeOverlayPosition = useCallback(() => {
    if (!imgRef.current) return
    const rect = imgRef.current.getBoundingClientRect()
    const zoomWidth = Math.min(rect.width * 2.2, window.innerWidth * 0.85)
    const zoomHeight = zoomWidth * (rect.height / rect.width)

    let left = rect.left + rect.width / 2 - zoomWidth / 2
    let top = rect.top + rect.height / 2 - zoomHeight / 2

    const margin = 12
    left = Math.max(margin, Math.min(left, window.innerWidth - zoomWidth - margin))
    top = Math.max(margin, Math.min(top, window.innerHeight - zoomHeight - margin))

    setOverlayPos({ top, left, width: zoomWidth, height: zoomHeight })
  }, [])

  const handleMouseEnter = useCallback(() => {
    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current)
    computeOverlayPosition()
    setIsHovered(true)
  }, [computeOverlayPosition])

  const handleMouseLeave = useCallback(() => {
    hideTimeoutRef.current = setTimeout(() => {
      setIsHovered(false)
      setOverlayPos(null)
    }, 120)
  }, [])

  useEffect(() => {
    return () => {
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current)
    }
  }, [])

  return (
    <>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={className}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ cursor: 'zoom-in' }}
      />

      {isHovered &&
        overlayPos &&
        createPortal(
          <div
            className="zoomable-overlay"
            style={{
              position: 'fixed',
              top: overlayPos.top,
              left: overlayPos.left,
              width: overlayPos.width,
              height: overlayPos.height,
              zIndex: 9999,
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          >
            <img
              src={src}
              alt={alt}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>,
          document.body,
        )}
    </>
  )
}
