import { useState, useEffect } from 'react'
import { getPhotoReviews, type PhotoReview } from '../lib/api'

interface PhotoReviewListProps {
  photoId: number
  refreshTrigger?: number
}

function StarDisplay({ rating }: { rating: number }) {
  return (
    <span aria-label={`דירוג: ${rating} מתוך 5 כוכבים`} style={{ color: 'var(--gold)', letterSpacing: '0.1rem' }}>
      {'★'.repeat(rating)}
      <span style={{ color: 'var(--border)' }}>{'★'.repeat(5 - rating)}</span>
    </span>
  )
}

function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'היום'
  if (diffDays === 1) return 'אתמול'
  if (diffDays < 7) return `לפני ${diffDays} ימים`
  if (diffDays < 30) return `לפני ${Math.floor(diffDays / 7)} שבועות`
  if (diffDays < 365) return `לפני ${Math.floor(diffDays / 30)} חודשים`
  return `לפני ${Math.floor(diffDays / 365)} שנים`
}

export function PhotoReviewList({ photoId, refreshTrigger }: PhotoReviewListProps) {
  const [reviews, setReviews] = useState<PhotoReview[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    setError(false)

    getPhotoReviews(photoId)
      .then((data) => {
        const sorted = [...data].sort(
          (a, b) => new Date(b.createdAtUtc).getTime() - new Date(a.createdAtUtc).getTime()
        )
        setReviews(sorted.slice(0, 3))
      })
      .catch(() => setError(true))
      .finally(() => setIsLoading(false))
  }, [photoId, refreshTrigger])

  if (isLoading) {
    return (
      <p style={{ color: 'var(--text-muted)', textAlign: 'right', direction: 'rtl' }}>טוען ביקורות...</p>
    )
  }

  if (error) {
    return (
      <p style={{ color: 'var(--danger)', textAlign: 'right', direction: 'rtl' }}>לא ניתן לטעון ביקורות כרגע.</p>
    )
  }

  if (reviews.length === 0) {
    return (
      <p style={{ color: 'var(--text-muted)', textAlign: 'right', direction: 'rtl' }}>
        אין עדיין ביקורות לתמונה זו. היו הראשונים!
      </p>
    )
  }

  return (
    <section dir="rtl" aria-label="ביקורות על התמונה">
      <h3 style={{ color: 'var(--gold)', marginBottom: '1rem' }}>
        ביקורות ({reviews.length})
      </h3>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {reviews.map((review) => (
          <li
            key={review.id}
            className="content-card"
            style={{ padding: '0.875rem 1rem' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{review.reviewerName}</span>
                <StarDisplay rating={review.rating} />
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {formatRelativeDate(review.createdAtUtc)}
              </span>
            </div>
            {review.comment && (
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                {review.comment}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
