import { useState, type FormEvent } from 'react'
import { submitPhotoReview } from '../lib/api'

interface PhotoReviewFormProps {
  photoId: number
  onReviewSubmitted?: () => void
}

export function PhotoReviewForm({ photoId, onReviewSubmitted }: PhotoReviewFormProps) {
  const [rating, setRating] = useState(0)
  const [hovered, setHovered] = useState(0)
  const [status, setStatus] = useState('')
  const [statusType, setStatusType] = useState<'success' | 'error' | ''>('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [charCount, setCharCount] = useState(0)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (rating === 0) {
      setStatus('יש לבחור דירוג כוכבים.')
      setStatusType('error')
      return
    }

    setIsSubmitting(true)
    setStatus('')
    setStatusType('')

    const formData = new FormData(event.currentTarget)
    const comment = String(formData.get('comment') ?? '').slice(0, 300)
    const reviewerName = String(formData.get('reviewerName') ?? '').trim() || 'אנונימי'

    try {
      await submitPhotoReview({ photoId, rating, comment, reviewerName })
      setStatus('תודה! הביקורת שלך נשלחה בהצלחה.')
      setStatusType('success')
      setRating(0)
      setCharCount(0)
      event.currentTarget.reset()
      onReviewSubmitted?.()
    } catch {
      setStatus('שליחת הביקורת נכשלה. נסו שוב.')
      setStatusType('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} dir="rtl" style={{ marginTop: '1.5rem' }}>
      <h3 style={{ color: 'var(--gold)', marginTop: 0 }}>השאירו ביקורת</h3>

      {/* Star rating */}
      <fieldset style={{ border: 'none', padding: 0, margin: '0 0 1rem 0' }}>
        <legend style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
          דירוג <span aria-hidden="true">*</span>
        </legend>
        <div style={{ display: 'flex', gap: '0.25rem', flexDirection: 'row-reverse', justifyContent: 'flex-end' }}>
          {[5, 4, 3, 2, 1].map((star) => (
            <button
              key={star}
              type="button"
              aria-label={`${star} כוכבים`}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1.75rem',
                color: star <= (hovered || rating) ? 'var(--gold)' : 'var(--border)',
                padding: '0 0.1rem',
                lineHeight: 1,
                transition: 'color 0.15s',
              }}
            >
              ★
            </button>
          ))}
        </div>
      </fieldset>

      {/* Reviewer name */}
      <label>
        שם (אופציונלי)
        <input
          name="reviewerName"
          type="text"
          placeholder="אנונימי"
          maxLength={80}
          autoComplete="name"
        />
      </label>

      {/* Comment */}
      <label>
        תגובה (אופציונלי)
        <textarea
          name="comment"
          rows={3}
          maxLength={300}
          placeholder="ספרו לנו מה דעתכם על התמונה..."
          onChange={(e) => setCharCount(e.target.value.length)}
          style={{ resize: 'vertical' }}
        />
        <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{charCount}/300</span>
      </label>

      {/* Status message */}
      {status && (
        <p
          role="status"
          style={{
            color: statusType === 'success' ? 'var(--success)' : 'var(--danger)',
            margin: '0.5rem 0',
            fontSize: '0.9rem',
          }}
        >
          {status}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting || rating === 0}
        className="btn-primary"
        style={{ opacity: isSubmitting || rating === 0 ? 0.6 : 1 }}
      >
        {isSubmitting ? 'שולח...' : 'שלח ביקורת'}
      </button>
    </form>
  )
}
