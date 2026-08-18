import { useEffect, useState } from 'react'
import { getHomeContent, type SiteContent } from '../lib/api'

const fallback: SiteContent = {
  title: 'רגעים קטנים, זיכרונות גדולים',
  description:
    'צילום ילדים בסגנון טבעי, רך ויוקרתי שמעניק לכם זיכרון אמיתי לשנים קדימה.',
}

export function HomePage() {
  const [content, setContent] = useState<SiteContent>(fallback)

  useEffect(() => {
    getHomeContent().then(setContent).catch(() => setContent(fallback))
  }, [])

  return (
    <>
      <section className="hero-card">
        <h2>{content.title}</h2>
        <p>{content.description}</p>
      </section>

      <section className="grid grid-3">
        <article className="content-card">
          <h3>סטייל יוקרתי</h3>
          <p>שחור, אפור וזהב עם קומפוזיציות נקיות וחמות.</p>
        </article>
        <article className="content-card">
          <h3>חוויה נעימה לילדים</h3>
          <p>תהליך צילום רגוע, בטוח ובקצב שמותאם לילדים.</p>
        </article>
        <article className="content-card">
          <h3>יצירת קשר מהירה</h3>
          <p>בחירת חבילה, השארת פרטים, וחזרה אישית מהסטודיו.</p>
        </article>
      </section>
    </>
  )
}