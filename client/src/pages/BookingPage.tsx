import { useEffect, useState, type FormEvent } from 'react'
import {
  getPhotoPackages,
  getTimeSlots,
  submitPhotoOrder,
  submitSessionBooking,
  type PhotoPackage,
  type TimeSlot,
} from '../lib/api'

export function BookingPage() {
  const [slots, setSlots] = useState<TimeSlot[]>([])
  const [packages, setPackages] = useState<PhotoPackage[]>([])
  const [status, setStatus] = useState('')
  const [statusType, setStatusType] = useState<'success' | 'error' | ''>('')

  useEffect(() => {
    getTimeSlots().then(setSlots).catch(() => setSlots([]))
    getPhotoPackages().then(setPackages).catch(() => setPackages([]))
  }, [])

  async function handleSessionBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    try {
      await submitSessionBooking({
        timeSlotId: Number(formData.get('timeSlotId')),
        parentName: String(formData.get('parentName') ?? ''),
        email: String(formData.get('email') ?? ''),
        phone: String(formData.get('phone') ?? ''),
        childName: String(formData.get('childName') ?? ''),
        notes: String(formData.get('notes') ?? ''),
      })

      setStatus('בקשת התיאום נשלחה בהצלחה. נחזור אליכם בהקדם.')
      setStatusType('success')
      event.currentTarget.reset()
    } catch {
      setStatus('שליחת בקשת התיאום נכשלה. נסו שוב.')
      setStatusType('error')
    }
  }

  async function handleOrderRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    try {
      await submitPhotoOrder({
        photoPackageId: Number(formData.get('photoPackageId')),
        parentName: String(formData.get('parentName') ?? ''),
        email: String(formData.get('email') ?? ''),
        phone: String(formData.get('phone') ?? ''),
        childName: String(formData.get('childName') ?? ''),
        message: String(formData.get('message') ?? ''),
      })

      setStatus('בקשת החבילה נשלחה בהצלחה. ניצור קשר להמשך.')
      setStatusType('success')
      event.currentTarget.reset()
    } catch {
      setStatus('שליחת בקשת החבילה נכשלה. נסו שוב.')
      setStatusType('error')
    }
  }

  return (
    <section className="grid grid-2">
      <form className="form-card" onSubmit={handleSessionBooking}>
        <h2>תיאום סשן צילום</h2>
        <label>
          סלוט פנוי
          <select name="timeSlotId" required defaultValue="">
            <option value="" disabled>
              בחרו תאריך ושעה
            </option>
            {slots.map((slot) => (
              <option key={slot.id} value={slot.id}>
                {slot.date} | {slot.startTime} - {slot.endTime}
              </option>
            ))}
          </select>
        </label>
        <label>
          שם הורה
          <input name="parentName" required />
        </label>
        <label>
          שם הילד/ה
          <input name="childName" required />
        </label>
        <label>
          אימייל
          <input type="email" name="email" required />
        </label>
        <label>
          טלפון
          <input name="phone" required />
        </label>
        <label>
          הערות
          <textarea name="notes" />
        </label>
        <button type="submit">שליחת בקשה</button>
      </form>

      <form className="form-card" onSubmit={handleOrderRequest}>
        <h2>הזמנת חבילת תמונות</h2>
        <label>
          חבילה
          <select name="photoPackageId" required defaultValue="">
            <option value="" disabled>
              בחרו חבילה
            </option>
            {packages.map((pack) => (
              <option key={pack.id} value={pack.id}>
                {pack.name} | {pack.priceLabel}
              </option>
            ))}
          </select>
        </label>
        <label>
          שם הורה
          <input name="parentName" required />
        </label>
        <label>
          שם הילד/ה
          <input name="childName" required />
        </label>
        <label>
          אימייל
          <input type="email" name="email" required />
        </label>
        <label>
          טלפון
          <input name="phone" required />
        </label>
        <label>
          הודעה
          <textarea name="message" />
        </label>
        <button type="submit">שליחת בקשת חבילה</button>
      </form>

      {status && <p className={`status ${statusType}`}>{status}</p>}
    </section>
  )
}