import type { ViewEvent } from '@/types/analytics'
import type { Notification, NotificationType } from '@/types/notification'
import type { ShareLink } from '@/types/share'
import type { Comment } from '@/types/comment'
import { DACH_CITIES, GERMAN_COMPANIES } from '@/lib/constants'
import { generateId } from '@/lib/utils'

function randomItem<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomDate(daysBack: number): string {
  const date = new Date()
  date.setDate(date.getDate() - Math.random() * daysBack)
  return date.toISOString()
}

const VIEWER_NAMES = [
  'Thomas Schmidt', 'Sarah Weber', 'Michael Bauer', 'Julia Fischer',
  'Markus Wagner', 'Lisa Hoffmann', 'Stefan Koch', 'Katharina Richter',
  'Andreas Schäfer', 'Monika Becker', 'Peter Zimmermann', 'Laura Klein',
]

const BROWSERS = ['Chrome', 'Firefox', 'Safari', 'Edge']
const DEVICES: ViewEvent['device'][] = ['desktop', 'mobile', 'tablet']

export function generateViewEvents(cvId: string, count: number): ViewEvent[] {
  return Array.from({ length: count }, () => {
    const pageCount = randomBetween(1, 3)
    const pageTimings: Record<number, number> = {}
    for (let i = 1; i <= pageCount; i++) {
      pageTimings[i] = randomBetween(5, 120)
    }
    const duration = Object.values(pageTimings).reduce((a, b) => a + b, 0)

    return {
      id: generateId(),
      cvId,
      shareLinkId: `share-${cvId}`,
      viewerName: Math.random() > 0.3 ? randomItem(VIEWER_NAMES) : null,
      viewerCompany: Math.random() > 0.2 ? randomItem(GERMAN_COMPANIES) : null,
      viewerEmail: null,
      city: randomItem(DACH_CITIES),
      country: Math.random() > 0.15 ? 'Deutschland' : Math.random() > 0.5 ? 'Österreich' : 'Schweiz',
      device: randomItem(DEVICES),
      browser: randomItem(BROWSERS),
      duration,
      pageTimings,
      forwarded: Math.random() > 0.85,
      timestamp: randomDate(30),
    }
  }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}

export function generateNotification(
  userId: string,
  cvId: string,
  type?: NotificationType
): Notification {
  const notifType = type ?? randomItem<NotificationType>(['view', 'view', 'view', 'comment', 'forward'])
  const company = randomItem(GERMAN_COMPANIES)
  const viewer = randomItem(VIEWER_NAMES)

  const templates: Record<NotificationType, { title: string; body: string }> = {
    view: {
      title: 'Neuer Aufruf',
      body: `${viewer} von ${company} hat Ihren Lebenslauf angesehen`,
    },
    comment: {
      title: 'Neuer Kommentar',
      body: `${viewer} von ${company} hat einen Kommentar hinterlassen`,
    },
    forward: {
      title: 'Weiterleitung erkannt',
      body: `Ihr Lebenslauf wurde von ${viewer} weitergeleitet`,
    },
    download: {
      title: 'Download',
      body: `${viewer} von ${company} hat Ihren Lebenslauf heruntergeladen`,
    },
    expired: {
      title: 'Link abgelaufen',
      body: 'Ein geteilter Link ist abgelaufen',
    },
  }

  return {
    id: generateId(),
    userId,
    type: notifType,
    ...templates[notifType],
    cvId,
    isRead: false,
    createdAt: new Date().toISOString(),
  }
}

export function generateShareLinks(cvId: string, userId: string): ShareLink[] {
  const slug = cvId === 'cv-1' ? 'anna-mueller' : 'anna-mueller-tech'
  return [
    {
      id: `share-${cvId}-1`,
      cvId,
      userId,
      url: `cv.de/${slug}`,
      permissions: {
        accessMode: 'email',
        allowDownload: false,
        watermarkEnabled: true,
        watermarkText: 'Vertraulich – Anna Müller',
        requirePassword: false,
        password: null,
        requireEmail: true,
        expiryEnabled: false,
        expiresAt: null,
        notifyOnView: true,
        maxViews: null,
      },
      viewCount: randomBetween(5, 30),
      createdAt: randomDate(20),
      isActive: true,
    },
    {
      id: `share-${cvId}-2`,
      cvId,
      userId,
      url: `cv.de/${slug}-privat`,
      permissions: {
        accessMode: 'password',
        allowDownload: true,
        watermarkEnabled: false,
        watermarkText: '',
        requirePassword: true,
        password: 'recruiter2025',
        requireEmail: false,
        expiryEnabled: true,
        expiresAt: new Date(Date.now() + 14 * 86400000).toISOString(),
        notifyOnView: true,
        maxViews: 50,
      },
      viewCount: randomBetween(1, 10),
      createdAt: randomDate(10),
      isActive: true,
    },
    {
      id: `share-${cvId}-3`,
      cvId,
      userId,
      url: `cv.de/${slug}-public`,
      permissions: {
        accessMode: 'public',
        allowDownload: true,
        watermarkEnabled: true,
        watermarkText: 'Vertraulich – Anna Müller',
        requirePassword: false,
        password: null,
        requireEmail: false,
        expiryEnabled: false,
        expiresAt: null,
        notifyOnView: false,
        maxViews: null,
      },
      viewCount: randomBetween(10, 50),
      createdAt: randomDate(30),
      isActive: true,
    },
  ]
}

export function generateComments(cvId: string): Comment[] {
  return [
    {
      id: generateId(),
      cvId,
      authorId: '2',
      authorName: 'Thomas Schmidt',
      authorCompany: 'Hays Deutschland',
      text: 'Sehr beeindruckender Lebenslauf! Die Projekterfahrung ist genau das, was wir suchen.',
      page: 1,
      createdAt: randomDate(5),
    },
    {
      id: generateId(),
      cvId,
      authorId: '2',
      authorName: 'Thomas Schmidt',
      authorCompany: 'Hays Deutschland',
      text: 'Könnten Sie uns bitte noch Arbeitszeugnisse zusenden?',
      page: 2,
      createdAt: randomDate(3),
    },
  ]
}
