import { createFileRoute, Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/stores/auth-store'
import { Eye, Link2, FileText, Clock, Upload, Share2, BarChart3 } from 'lucide-react'

export const Route = createFileRoute('/app/')({
  component: DashboardHome,
})

function DashboardHome() {
  const { t } = useTranslation('dashboard')
  const { user } = useAuthStore()

  const stats = [
    { label: t('quickStats.totalViews'), value: '128', icon: Eye, trend: '+12%' },
    { label: t('quickStats.activeLinks'), value: '5', icon: Link2, trend: '+2' },
    { label: t('quickStats.uploadedCVs'), value: '3', icon: FileText, trend: '' },
    { label: t('quickStats.avgDuration'), value: '2:34', icon: Clock, trend: '+0:15' },
  ]

  const recentActivity = [
    { text: 'Thomas Schmidt von Hays Deutschland hat Ihren Lebenslauf angesehen', time: 'Vor 5 Min.', type: 'view' as const },
    { text: 'Julia Fischer von SAP SE hat einen Kommentar hinterlassen', time: 'Vor 2 Std.', type: 'comment' as const },
    { text: 'Ihr Lebenslauf wurde von Michael Bauer weitergeleitet', time: 'Vor 5 Std.', type: 'forward' as const },
    { text: 'Stefan Koch von BMW Group hat Ihren Lebenslauf angesehen', time: 'Gestern', type: 'view' as const },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{t('welcome', { name: user?.name.split(' ')[0] })}</h1>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-primary-600" />
              </div>
              {stat.trend && <span className="text-xs font-medium text-success">{stat.trend}</span>}
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-900 mb-4">{t('recentActivity')}</h2>
          <div className="space-y-4">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  item.type === 'view' ? 'bg-primary-500' : item.type === 'comment' ? 'bg-success' : 'bg-warning'
                }`} />
                <div>
                  <p className="text-sm text-gray-700">{item.text}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-900 mb-4">{t('quickActions.title')}</h2>
          <div className="space-y-2">
            <Link to="/app/lebenslauf/hochladen" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-primary-50 group-hover:bg-primary-100 flex items-center justify-center">
                <Upload className="w-5 h-5 text-primary-600" />
              </div>
              <span className="text-sm font-medium text-gray-700">{t('quickActions.uploadCV')}</span>
            </Link>
            <Link to="/app/freigaben" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-green-50 group-hover:bg-green-100 flex items-center justify-center">
                <Share2 className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-sm font-medium text-gray-700">{t('quickActions.shareLink')}</span>
            </Link>
            <Link to="/app/analytik" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-purple-50 group-hover:bg-purple-100 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-sm font-medium text-gray-700">{t('quickActions.viewAnalytics')}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
