export type SiteContent = {
  title: string
  description: string
}

export type Photo = {
  id: number
  title: string
  imageUrl: string
}

export type Gallery = {
  id: number
  name: string
  description: string
  photos: Photo[]
}

export type TimeSlot = {
  id: number
  date: string
  startTime: string
  endTime: string
}

export type PhotoPackage = {
  id: number
  name: string
  description: string
  priceLabel: string
}

const baseUrl = 'https://localhost:7129/api'

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${baseUrl}${path}`)
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }
  return response.json() as Promise<T>
}

export async function getHomeContent(): Promise<SiteContent> {
  return getJson<SiteContent>('/public/home')
}

export async function getAboutContent(): Promise<SiteContent> {
  return getJson<SiteContent>('/public/about')
}

export async function getGalleries(): Promise<Gallery[]> {
  return getJson<Gallery[]>('/public/galleries')
}

export async function getTimeSlots(): Promise<TimeSlot[]> {
  return getJson<TimeSlot[]>('/public/calendar/slots')
}

export async function getPhotoPackages(): Promise<PhotoPackage[]> {
  return getJson<PhotoPackage[]>('/public/packages')
}

export async function submitSessionBooking(payload: {
  timeSlotId: number
  parentName: string
  email: string
  phone: string
  childName: string
  notes: string
}): Promise<void> {
  const response = await fetch(`${baseUrl}/bookings/sessions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error('לא הצלחנו לשלוח את בקשת התיאום.')
  }
}

export type PhotoReview = {
  id: number
  photoId: number
  rating: number
  comment: string
  reviewerName: string
  createdAtUtc: string
}

export async function getPhotoReviews(photoId: number): Promise<PhotoReview[]> {
  return getJson<PhotoReview[]>(`/photo-reviews?photoId=${photoId}`)
}

export async function submitPhotoReview(payload: {
  photoId: number
  rating: number
  comment: string
  reviewerName: string
}): Promise<void> {
  const response = await fetch(`${baseUrl}/photo-reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error('שליחת הביקורת נכשלה.')
  }
}

export async function submitPhotoOrder(payload: {
  photoPackageId: number
  parentName: string
  email: string
  phone: string
  childName: string
  message: string
}): Promise<void> {
  const response = await fetch(`${baseUrl}/bookings/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error('לא הצלחנו לשלוח את בקשת ההזמנה.')
  }
}