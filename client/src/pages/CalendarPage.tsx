import { useEffect, useState } from 'react'
import { getTimeSlots, type TimeSlot } from '../lib/api'

export function CalendarPage() {
  const [slots, setSlots] = useState<TimeSlot[]>([])
  const [selectedId, setSelectedId] = useState<number | null>(null)

  useEffect(() => {
    getTimeSlots().then(setSlots).catch(() => setSlots([]))
  }, [])

  return (
    <section className="content-card">
      <h2>לוח שנה</h2>
      <p>בחרו סלוט שמתאים לכם והשלימו פרטים בעמוד ההזמנה.</p>

      <div className="grid grid-2" style={{ marginTop: '1rem' }}>
        {slots.map((slot) => (
          <article
            key={slot.id}
            className={`slot${selectedId === slot.id ? ' selected' : ''}`}
            onClick={() => setSelectedId(slot.id === selectedId ? null : slot.id)}
          >
            <strong>{slot.date}</strong>
            <p>
              {slot.startTime} - {slot.endTime}
            </p>
          </article>
        ))}
      </div>

      {slots.length === 0 && <p>כרגע אין סלוטים זמינים. נסו שוב מאוחר יותר.</p>}
    </section>
  )
}