import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useNotificationStore } from '@/stores/notification-store'
import { Eye, MessageSquare, Forward, Download, Clock, CheckCheck } from 'lucide-react'
import { timeAgo } from '@/lib/utils'
import { EmptyState } from '@/components/common/empty-state'
import { Bell } from 'lucide-react'
import type { NotificationType } from '@/types/notification'

export const Route = createFileRoute('/app/benachrichtigungen/')({
  component: NotificationsPage,
})

const typeIcons: Record<NotificationType, React.ElementType> = {
  view: Eye,
  comment: MessageSquare,
  forward: Forward,
  download: Download,
  expired: Clock,
}

const typeColors: Record<NotificationType, string> = {
  view: 'bg-blue-50 text-blue-600',
  comment: 'bg-green-50 text-green-600',
  forward: 'bg-yellow-50 text-yellow-600',
  download: 'bg-purple-50 text-purple-600',
  expired: 'bg-gray-100 text-gray-600',
}

function NotificationsPage() {
  const { t } = useTranslation('dashboard')
  const { notifications, markAsRead, markAllAsRead, unreadCount } = useNotificationStore()

  if (!notifications.length) {
    return <EmptyState icon={Bell} title="Keine Benachrichtigungen" description="Sie werden benachrichtigt, wenn jemand Ihren Lebenslauf ansieht." />
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">{t('nav.notifications', { ns: 'common' })}</h1>
        {unreadCount > 0 && (
          <button onClick={markAllAsRead} className="flex items-center gap-1 text-sm text-primary-600 hover:underline">
            <CheckCheck className="w-4 h-4" /> Alle gelesen
          </button>
        )}
      </div>

      <div className="space-y-2">
        {notifications.map((notif) => {
          const Icon = typeIcons[notif.type]
          return (
            <div
              key={notif.id}
              onClick={() => !notif.isRead && markAsRead(notif.id)}
              className={`flex items-start gap-4 p-4 rounded-xl border transition-colors cursor-pointer ${
                notif.isRead ? 'bg-white border-gray-200' : 'bg-primary-50 border-primary-200'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${typeColors[notif.type]}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{notif.title}</p>
                <p className="text-sm text-gray-500 mt-0.5">{notif.body}</p>
                <p className="text-xs text-gray-400 mt-1">{timeAgo(notif.createdAt)}</p>
              </div>
              {!notif.isRead && <div className="w-2.5 h-2.5 rounded-full bg-primary-600 flex-shrink-0 mt-1.5" />}
            </div>
          )
        })}
      </div>
    </div>
  )
}
