export interface ViewEvent {
  id: string
  cvId: string
  shareLinkId: string
  viewerName: string | null
  viewerCompany: string | null
  viewerEmail: string | null
  city: string
  country: string
  device: 'desktop' | 'mobile' | 'tablet'
  browser: string
  duration: number
  pageTimings: Record<number, number>
  forwarded: boolean
  timestamp: string
}

export interface AnalyticsSummary {
  totalViews: number
  uniqueViewers: number
  avgDuration: number
  totalDuration: number
  viewsByDay: { date: string; count: number }[]
  viewsByDevice: { device: string; count: number }[]
  viewsByCity: { city: string; count: number }[]
  topViewers: { name: string; company: string; views: number }[]
  pageTimings: { page: number; avgSeconds: number }[]
}
