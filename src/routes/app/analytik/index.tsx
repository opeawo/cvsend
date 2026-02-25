import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useQuery } from '@tanstack/react-query'
import { Eye, Users, Clock, TrendingUp } from 'lucide-react'
import { analyticsService } from '@/services/analytics-service'
import { formatDuration } from '@/lib/utils'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import { useState } from 'react'

export const Route = createFileRoute('/app/analytik/')({
  component: AnalyticsOverview,
})

function AnalyticsOverview() {
  const { t } = useTranslation('dashboard')
  const [range, setRange] = useState<'7' | '30' | '90'>('30')

  const { data: summary, isLoading } = useQuery({
    queryKey: ['analytics', 'cv-1', range],
    queryFn: () => analyticsService.getSummary('cv-1'),
  })

  if (isLoading || !summary) {
    return <div className="space-y-4">{[1, 2, 3].map((i) => <div key={i} className="h-40 bg-gray-100 rounded-xl animate-pulse" />)}</div>
  }

  const stats = [
    { label: t('quickStats.totalViews'), value: summary.totalViews, icon: Eye },
    { label: 'Unique Betrachter', value: summary.uniqueViewers, icon: Users },
    { label: t('quickStats.avgDuration'), value: formatDuration(summary.avgDuration), icon: Clock },
    { label: 'Weiterleitungen', value: '3', icon: TrendingUp },
  ]

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b']

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">{t('analytics.title')}</h1>
        <div className="flex bg-gray-100 rounded-lg p-1">
          {(['7', '30', '90'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                range === r ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {t(`analytics.last${r}Days`)}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center mb-3">
              <stat.icon className="w-5 h-5 text-primary-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Views Over Time */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="font-semibold text-gray-900 mb-4">{t('analytics.viewsOverTime')}</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={summary.viewsByDay}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} tickFormatter={(d: string) => d.slice(5)} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Time Per Page */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-900 mb-4">{t('analytics.timePerPage')}</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={summary.pageTimings} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis dataKey="page" type="category" tick={{ fontSize: 12 }} tickFormatter={(p: number) => `Seite ${p}`} width={70} />
              <Tooltip formatter={(v) => typeof v === 'number' ? `${Math.round(v)}s` : String(v)} />
              <Bar dataKey="avgSeconds" fill="#3b82f6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Devices */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-900 mb-4">{t('analytics.devices')}</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={summary.viewsByDevice} dataKey="count" nameKey="device" cx="50%" cy="50%" outerRadius={80} label={({ name, value }) => `${name} (${value})`}>
                {summary.viewsByDevice.map((_: unknown, i: number) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Viewers */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="font-semibold text-gray-900 mb-4">{t('analytics.topViewers')}</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-2 font-medium text-gray-500">Name</th>
                <th className="text-left py-2 font-medium text-gray-500">Unternehmen</th>
                <th className="text-right py-2 font-medium text-gray-500">Aufrufe</th>
              </tr>
            </thead>
            <tbody>
              {summary.topViewers.slice(0, 5).map((viewer, i) => (
                <tr key={i} className="border-b border-gray-50">
                  <td className="py-2.5 text-gray-900">{viewer.name}</td>
                  <td className="py-2.5 text-gray-500">{viewer.company}</td>
                  <td className="py-2.5 text-right font-medium text-gray-900">{viewer.views}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
