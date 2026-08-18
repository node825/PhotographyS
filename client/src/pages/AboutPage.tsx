import { useEffect, useState } from 'react'
import { getAboutContent, type SiteContent } from '../lib/api'

const fallback: SiteContent = {
  title: 'אודות הסטודיו',
  description:
    'צילום ילדים באווירה טבעית ומכילה, עם תשומת לב לכל פרט קטן בתמונה ובחוויה.',
}

export function AboutPage() {
  const [content, setContent] = useState<SiteContent>(fallback)

  useEffect(() => {
    getAboutContent().then(setContent).catch(() => setContent(fallback))
  }, [])

  return (
    <section className="content-card about-card">
      <h2>{content.title}</h2>
      <p>{content.description}</p>
      <p>
        הסטודיו מתמקד בצילום ילדים ומשפחות בשפה נקיה, חמה ואלגנטית, עם ליווי אישי
        לפני הסשן ואחריו.
      </p>
    </section>
  )
}