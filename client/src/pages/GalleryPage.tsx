import { useEffect, useState } from 'react'
import { getGalleries, type Gallery } from '../lib/api'
import { ZoomableImage } from '../components/ZoomableImage'

const localImages = import.meta.glob('../assets/pics/**/*.{jpg,JPG,jpeg,JPEG,png,PNG,webp,WEBP}', {
  eager: true,
  import: 'default',
})

function buildLocalGalleries(): Gallery[] {
  const groupedByFolder: Record<string, Array<{ title: string; imageUrl: string }>> = {}

  Object.entries(localImages).forEach(([path, moduleValue]) => {
    const normalized = path.replace(/\\/g, '/')
    const fileName = normalized.split('/').pop() ?? ''
    const folderName = normalized.split('/').slice(-2, -1)[0] ?? 'גלריה'

    const title = fileName.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim()
    const imageUrl = String(moduleValue)

    if (!groupedByFolder[folderName]) {
      groupedByFolder[folderName] = []
    }

    groupedByFolder[folderName].push({ title, imageUrl })
  })

  return Object.entries(groupedByFolder)
    .sort((a, b) => a[0].localeCompare(b[0], 'he'))
    .map(([folderName, images], galleryIndex) => ({
      id: galleryIndex + 1,
      name: folderName,
      description: `קטגוריית ${folderName}`,
      photos: images
        .sort((a, b) => a.title.localeCompare(b.title, 'he'))
        .map((image, imageIndex) => ({
          id: galleryIndex * 1000 + imageIndex + 1,
          title: image.title || `תמונה ${imageIndex + 1}`,
          imageUrl: image.imageUrl,
        })),
    }))
}

export function GalleryPage() {
  const [galleries, setGalleries] = useState<Gallery[]>([])

  useEffect(() => {
    const localGalleries = buildLocalGalleries()

    if (localGalleries.length > 0) {
      setGalleries(localGalleries)
      return
    }

    getGalleries().then(setGalleries).catch(() => setGalleries([]))
  }, [])

  return (
    <section className="content-card">
      <h2>גלריה</h2>

      {galleries.map((gallery) => (
        <div key={gallery.id} style={{ marginBottom: '1.6rem' }}>
          <h3>{gallery.name}</h3>
          <p>{gallery.description}</p>
          <div className="grid grid-2">
            {gallery.photos.map((photo) => (
              <figure key={photo.id} className="photo-tile">
                <ZoomableImage src={photo.imageUrl} alt={photo.title} />
                <p>{photo.title}</p>
              </figure>
            ))}
          </div>
        </div>
      ))}

      {galleries.length === 0 && (
        <p>הגלריה תעודכן בקרוב. אפשר כבר עכשיו להשאיר בקשת צילום בעמוד ההזמנה.</p>
      )}
    </section>
  )
}