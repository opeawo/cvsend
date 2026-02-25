import { mockDelay, getFromStorage, saveToStorage } from './api-client'
import { generateViewEvents } from '@/data/generators'
import type { ViewEvent, AnalyticsSummary } from '@/types/analytics'

function getStoredEvents(cvId: string): ViewEvent[] {
  const key = `analytics_${cvId}`
  let events = getFromStorage<ViewEvent[]>(key, [])
  if (events.length === 0) {
    events = generateViewEvents(cvId, 47)
    saveToStorage(key, events)
  }
  return events
}

export const analyticsService = {
  async getEvents(cvId: string): Promise<ViewEvent[]> {
    await mockDelay()
    return getStoredEvents(cvId)
  },

  async getSummary(cvId: string): Promise<AnalyticsSummary> {
    await mockDelay()
    const events = getStoredEvents(cvId)

    const viewerSet = new Set(events.map((e) => e.viewerName).filter(Boolean))
    const totalDuration = events.reduce((sum, e) => sum + e.duration, 0)

    const dayMap = new Map<string, number>()
    events.forEach((e) => {
      const day = e.timestamp.slice(0, 10)
      dayMap.set(day, (dayMap.get(day) ?? 0) + 1)
    })

    const deviceMap = new Map<string, number>()
    events.forEach((e) => {
      deviceMap.set(e.device, (deviceMap.get(e.device) ?? 0) + 1)
    })

    const cityMap = new Map<string, number>()
    events.forEach((e) => {
      cityMap.set(e.city, (cityMap.get(e.city) ?? 0) + 1)
    })

    const viewerMap = new Map<string, { company: string; views: number }>()
    events.forEach((e) => {
      if (e.viewerName && e.viewerCompany) {
        const existing = viewerMap.get(e.viewerName)
        viewerMap.set(e.viewerName, {
          company: e.viewerCompany,
          views: (existing?.views ?? 0) + 1,
        })
      }
    })

    const pageTimingMap = new Map<number, number[]>()
    events.forEach((e) => {
      Object.entries(e.pageTimings).forEach(([page, seconds]) => {
        const p = Number(page)
        const existing = pageTimingMap.get(p) ?? []
        existing.push(seconds)
        pageTimingMap.set(p, existing)
      })
    })

    return {
      totalViews: events.length,
      uniqueViewers: viewerSet.size,
      avgDuration: events.length > 0 ? totalDuration / events.length : 0,
      totalDuration,
      viewsByDay: Array.from(dayMap, ([date, count]) => ({ date, count }))
        .sort((a, b) => a.date.localeCompare(b.date)),
      viewsByDevice: Array.from(deviceMap, ([device, count]) => ({ device, count })),
      viewsByCity: Array.from(cityMap, ([city, count]) => ({ city, count }))
        .sort((a, b) => b.count - a.count),
      topViewers: Array.from(viewerMap, ([name, data]) => ({ name, ...data }))
        .sort((a, b) => b.views - a.views)
        .slice(0, 10),
      pageTimings: Array.from(pageTimingMap, ([page, times]) => ({
        page,
        avgSeconds: times.reduce((a, b) => a + b, 0) / times.length,
      })).sort((a, b) => a.page - b.page),
    }
  },

  async recordView(cvId: string, event: ViewEvent): Promise<void> {
    await mockDelay(100)
    const key = `analytics_${cvId}`
    const events = getStoredEvents(cvId)
    events.unshift(event)
    saveToStorage(key, events)
  },
}
