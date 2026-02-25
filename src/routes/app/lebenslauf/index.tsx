import { createFileRoute, Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useQuery } from '@tanstack/react-query'
import { Plus, Eye, Calendar, FileText } from 'lucide-react'
import { cvService } from '@/services/cv-service'
import { useAuthStore } from '@/stores/auth-store'
import { formatFileSize } from '@/lib/utils'
import { EmptyState } from '@/components/common/empty-state'


export const Route = createFileRoute('/app/lebenslauf/')({
  component: CVListPage,
})

function CVListPage() {
  const { t } = useTranslation('dashboard')
  const { user } = useAuthStore()
  const { data: cvs, isLoading } = useQuery({
    queryKey: ['cvs', user?.id],
    queryFn: () => cvService.getAll(user?.id),
  })

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 animate-pulse">
            <div className="h-5 bg-gray-200 rounded w-1/3 mb-3" />
            <div className="h-4 bg-gray-100 rounded w-1/4" />
          </div>
        ))}
      </div>
    )
  }

  if (!cvs?.length) {
    return (
      <EmptyState
        icon={FileText}
        title={t('cvList.empty')}
        description={t('cvList.emptyAction')}
        action={
          <Link to="/app/lebenslauf/hochladen" className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
            <Plus className="w-4 h-4" /> {t('cvList.uploadNew')}
          </Link>
        }
      />
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">{t('cvList.title')}</h1>
        <Link to="/app/lebenslauf/hochladen" className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
          <Plus className="w-4 h-4" /> {t('cvList.uploadNew')}
        </Link>
      </div>

      <div className="grid gap-4">
        {cvs.map((cv) => (
          <Link
            key={cv.id}
            to="/app/lebenslauf/$cvId"
            params={{ cvId: cv.id }}
            className="bg-white rounded-xl border border-gray-200 p-5 hover:border-primary-300 hover:shadow-sm transition-all group"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-primary-700">{cv.title}</h3>
                  <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {cv.viewCount} Aufrufe</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {new Date(cv.updatedAt).toLocaleDateString('de-DE')}</span>
                    <span>{formatFileSize(cv.fileSize)}</span>
                    <span>{cv.pageCount} Seite{cv.pageCount !== 1 ? 'n' : ''}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  cv.status === 'active' ? 'bg-green-50 text-green-700' :
                  cv.status === 'draft' ? 'bg-yellow-50 text-yellow-700' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {cv.status === 'active' ? 'Aktiv' : cv.status === 'draft' ? 'Entwurf' : 'Archiviert'}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
