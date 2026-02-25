import { createFileRoute, Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft, Eye, Clock, MapPin } from 'lucide-react'
import { analyticsService } from '@/services/analytics-service'
import { cvService } from '@/services/cv-service'
import { formatDuration, timeAgo } from '@/lib/utils'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

export const Route = createFileRoute('/app/analytik/$cvId')({
  component: CVAnalyticsPage,
})

function CVAnalyticsPage() {
  const { t } = useTranslation('dashboard')
  const { cvId } = Route.useParams()

  const { data: cv } = useQuery({ queryKey: ['cvs', cvId], queryFn: () => cvService.getById(cvId) })
  const { data: summary, isLoading } = useQuery({ queryKey: ['analytics', cvId], queryFn: () => analyticsService.getSummary(cvId) })
  const { data: events } = useQuery({ queryKey: ['analytics-events', cvId], queryFn: () => analyticsService.getEvents(cvId) })

  if (isLoading || !summary) return <div className="h-96 bg-gray-100 rounded-xl animate-pulse" />

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/app/analytik" className="p-2 hover:bg-gray-100 rounded-lg"><ArrowLeft className="w-5 h-5" /></Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900">{t('analytics.title')}: {cv?.title}</h1>
          <p className="text-sm text-gray-500">{summary.totalViews} Aufrufe insgesamt</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border p-5">
          <Eye className="w-5 h-5 text-primary-600 mb-2" />
          <p className="text-2xl font-bold">{summary.totalViews}</p>
          <p className="text-sm text-gray-500">Aufrufe</p>
        </div>
        <div className="bg-white rounded-xl border p-5">
          <Clock className="w-5 h-5 text-primary-600 mb-2" />
          <p className="text-2xl font-bold">{formatDuration(summary.avgDuration)}</p>
          <p className="text-sm text-gray-500">Durchschn. Zeit</p>
        </div>
        <div className="bg-white rounded-xl border p-5">
          <MapPin className="w-5 h-5 text-primary-600 mb-2" />
          <p className="text-2xl font-bold">{summary.viewsByCity.length}</p>
          <p className="text-sm text-gray-500">Standorte</p>
        </div>
      </div>

      {/* Charts */}
      <div className="bg-white rounded-xl border p-5">
        <h2 className="font-semibold text-gray-900 mb-4">{t('analytics.viewsOverTime')}</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={summary.viewsByDay}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} tickFormatter={(d: string) => d.slice(5)} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl border p-5">
        <h2 className="font-semibold text-gray-900 mb-4">{t('analytics.timePerPage')}</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={summary.pageTimings}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="page" tick={{ fontSize: 12 }} tickFormatter={(p: number) => `Seite ${p}`} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip formatter={(v) => typeof v === 'number' ? `${Math.round(v)}s` : String(v)} />
            <Bar dataKey="avgSeconds" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Activity Feed */}
      <div className="bg-white rounded-xl border p-5">
        <h2 className="font-semibold text-gray-900 mb-4">{t('analytics.activityFeed')}</h2>
        <div className="space-y-3">
          {events?.slice(0, 10).map((event) => (
            <div key={event.id} className="flex items-start gap-3 py-2 border-b border-gray-50 last:border-0">
              <div className="w-2 h-2 rounded-full bg-primary-500 mt-2" />
              <div className="flex-1">
                <p className="text-sm text-gray-700">
                  {event.viewerName ? `${event.viewerName}${event.viewerCompany ? ` von ${event.viewerCompany}` : ''}` : 'Anonymer Betrachter'}
                  {' hat den Lebenslauf angesehen'}
                  {event.forwarded && <span className="text-warning font-medium"> (weitergeleitet)</span>}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{timeAgo(event.timestamp)} &middot; {event.city} &middot; {event.device} &middot; {formatDuration(event.duration)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
