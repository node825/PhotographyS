import { useState } from 'react'

export interface ShareLocation {
  id: string | number
  name: string
  description?: string
  address?: string
  mapUrl?: string
  imageUrl?: string
}

interface LocationShareProps {
  locations: ShareLocation[]
  title?: string
}

export function LocationShare({ locations, title = 'לוקיישנים מומלצים לצילום' }: LocationShareProps) {
  const [feedback, setFeedback] = useState<Record<string | number, string>>({})

  function showFeedback(id: string | number, message: string) {
    setFeedback((prev) => ({ ...prev, [id]: message }))
    setTimeout(() => {
      setFeedback((prev) => {
        const next = { ...prev }
        delete next[id]
        return next
      })
    }, 2000)
  }

  function buildShareText(location: ShareLocation) {
    const parts = [`📍 ${location.name}`]
    if (location.address) parts.push(location.address)
    if (location.description) parts.push(location.description)
    if (location.mapUrl) parts.push(location.mapUrl)
    return parts.join('\n')
  }

  async function handleNativeShare(location: ShareLocation) {
    const text = buildShareText(location)
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      try {
        await navigator.share({ title: location.name, text, url: location.mapUrl })
        return
      } catch {
        // user cancelled or share failed — fall through to copy
      }
    }
    await handleCopy(location)
  }

  async function handleCopy(location: ShareLocation) {
    const text = buildShareText(location)
    try {
      await navigator.clipboard.writeText(text)
      showFeedback(location.id, 'הקישור הועתק!')
    } catch {
      showFeedback(location.id, 'ההעתקה נכשלה, נסו שוב.')
    }
  }

  function handleWhatsApp(location: ShareLocation) {
    const text = encodeURIComponent(buildShareText(location))
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  if (locations.length === 0) {
    return (
      <section dir="rtl" style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        אין לוקיישנים להצגה כרגע.
      </section>
    )
  }

  return (
    <section dir="rtl" style={{ padding: '1.5rem 0' }}>
      <h2
        style={{
          fontFamily: 'var(--heading-font)',
          color: 'var(--gold)',
          fontSize: 'clamp(1.5rem, 2.4vw, 2rem)',
          margin: '0 0 1.25rem',
          letterSpacing: '0.15rem',
        }}
      >
        {title}
      </h2>

      <div className="grid-2" style={{ gap: '1.25rem' }}>
        {locations.map((location) => (
          <article
            key={location.id}
            style={{
              border: '1px solid var(--border)',
              background: 'var(--bg-elevated)',
              borderRadius: '10px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {location.imageUrl && (
              <img
                src={location.imageUrl}
                alt={location.name}
                style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }}
              />
            )}

            <div style={{ padding: '1rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
              <h3
                style={{
                  margin: 0,
                  fontFamily: 'var(--heading-font)',
                  color: 'var(--text-main)',
                  fontSize: '1.35rem',
                }}
              >
                {location.name}
              </h3>

              {location.address && (
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>{location.address}</p>
              )}

              {location.description && (
                <p style={{ margin: '0.25rem 0 0', color: 'var(--text-main)', lineHeight: 1.6 }}>
                  {location.description}
                </p>
              )}

              {location.mapUrl && (
                <a
                  href={location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: 'var(--gold)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    marginTop: '0.25rem',
                  }}
                >
                  פתחו במפה ↗
                </a>
              )}

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row-reverse',
                  gap: '0.5rem',
                  marginTop: 'auto',
                  paddingTop: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                <button
                  type="button"
                  onClick={() => handleNativeShare(location)}
                  style={buttonStyle}
                >
                  שיתוף
                </button>
                <button
                  type="button"
                  onClick={() => handleWhatsApp(location)}
                  style={buttonStyle}
                >
                  וואטסאפ
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(location)}
                  style={buttonStyle}
                >
                  העתקת קישור
                </button>
              </div>

              {feedback[location.id] && (
                <span
                  role="status"
                  style={{
                    marginTop: '0.5rem',
                    color: 'var(--success)',
                    fontSize: '0.85rem',
                  }}
                >
                  {feedback[location.id]}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

const buttonStyle: React.CSSProperties = {
  background: 'transparent',
  color: 'var(--gold)',
  border: '1px solid var(--gold)',
  padding: '0.5rem 0.9rem',
  borderRadius: '6px',
  cursor: 'pointer',
  fontFamily: 'var(--body-font)',
  fontSize: '0.85rem',
  letterSpacing: '0.05rem',
}
