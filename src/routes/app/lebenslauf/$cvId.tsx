import { createFileRoute, Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { ArrowLeft, FileText, Share2, BarChart3, Settings, Eye, Calendar, ExternalLink, Globe, Mail, Lock, Link2, Plus, XCircle, Shield, Download, Clock, Bell, Pencil } from 'lucide-react'
import { cvService } from '@/services/cv-service'
import { shareService } from '@/services/share-service'
import { useAuthStore } from '@/stores/auth-store'
import { formatFileSize, generateId } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import type { AccessMode, SharePermissions } from '@/types/share'
import { ShareEditForm } from '@/components/sharing/share-edit-form'

export const Route = createFileRoute('/app/lebenslauf/$cvId')({
  component: CVDetailPage,
})

const ACCESS_MODE_CONFIG = {
  public: { icon: Globe, borderActive: 'border-green-500', bgActive: 'bg-green-50', iconColor: 'text-green-600', badge: 'bg-green-50 text-green-700' },
  email: { icon: Mail, borderActive: 'border-blue-500', bgActive: 'bg-blue-50', iconColor: 'text-blue-600', badge: 'bg-blue-50 text-blue-700' },
  password: { icon: Lock, borderActive: 'border-amber-500', bgActive: 'bg-amber-50', iconColor: 'text-amber-600', badge: 'bg-amber-50 text-amber-700' },
} as const

function CVDetailPage() {
  const { t } = useTranslation('dashboard')
  const { cvId } = Route.useParams()
  const { user } = useAuthStore()
  const queryClient = useQueryClient()
  const [activeTab, setActiveTab] = useState<'preview' | 'shares' | 'analytics' | 'settings'>('preview')
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingShareId, setEditingShareId] = useState<string | null>(null)

  // Create form state
  const [accessMode, setAccessMode] = useState<AccessMode>('email')
  const [password, setPassword] = useState('')
  const [watermark, setWatermark] = useState(true)
  const [allowDownload, setAllowDownload] = useState(false)
  const [notifyOnView, setNotifyOnView] = useState(true)

  const { data: cv, isLoading } = useQuery({
    queryKey: ['cvs', cvId],
    queryFn: () => cvService.getById(cvId),
  })

  const { data: shares, isLoading: sharesLoading } = useQuery({
    queryKey: ['shares-cv', cvId],
    queryFn: () => shareService.getByCvId(cvId),
  })

  const createMutation = useMutation({
    mutationFn: (permissions: SharePermissions) => {
      const slug = `${cv!.slug}-${generateId().slice(0, 6)}`
      return shareService.create(cvId, user!.id, slug, permissions)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shares-cv', cvId] })
      queryClient.invalidateQueries({ queryKey: ['shares'] })
      toast.success(t('shares.linkCreated'))
      setShowCreateForm(false)
      resetForm()
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, permissions }: { id: string; permissions: Partial<SharePermissions> }) =>
      shareService.update(id, permissions),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shares-cv', cvId] })
      queryClient.invalidateQueries({ queryKey: ['shares'] })
      setEditingShareId(null)
      toast.success(t('shares.saveChanges'))
    },
  })

  const revokeMutation = useMutation({
    mutationFn: shareService.revoke,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shares-cv', cvId] })
      queryClient.invalidateQueries({ queryKey: ['shares'] })
      toast.success('Link widerrufen')
    },
  })

  function resetForm() {
    setAccessMode('email')
    setPassword('')
    setWatermark(true)
    setAllowDownload(false)
    setNotifyOnView(true)
  }

  function handleCreate() {
    const permissions: SharePermissions = {
      accessMode,
      allowDownload,
      watermarkEnabled: watermark,
      watermarkText: watermark ? `Vertraulich – ${user?.name}` : '',
      requirePassword: accessMode === 'password',
      password: accessMode === 'password' ? password : null,
      requireEmail: accessMode === 'email',
      expiryEnabled: false,
      expiresAt: null,
      notifyOnView,
      maxViews: null,
    }
    createMutation.mutate(permissions)
  }

  if (isLoading) {
    return <div className="animate-pulse space-y-4"><div className="h-8 bg-gray-200 rounded w-1/3" /><div className="h-64 bg-gray-100 rounded-xl" /></div>
  }

  if (!cv) {
    return <div className="text-center py-16 text-gray-500">CV nicht gefunden</div>
  }

  const tabs = [
    { key: 'preview' as const, label: t('actions.preview', { ns: 'common' }), icon: Eye },
    { key: 'shares' as const, label: t('shares.title'), icon: Share2 },
    { key: 'analytics' as const, label: t('analytics.title'), icon: BarChart3 },
    { key: 'settings' as const, label: t('settings.title'), icon: Settings },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/app/lebenslauf" className="p-2 hover:bg-gray-100 rounded-lg">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900">{cv.title}</h1>
          <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
            <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {cv.viewCount} Aufrufe</span>
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {new Date(cv.updatedAt).toLocaleDateString('de-DE')}</span>
            <span>{formatFileSize(cv.fileSize)}</span>
          </div>
        </div>
        <div className="ml-auto">
          <Link to="/cv/$slug" params={{ slug: cv.slug }} target="_blank" className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary-600 border border-primary-200 rounded-lg hover:bg-primary-50">
            <ExternalLink className="w-4 h-4" /> cv.de/{cv.slug}
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 pb-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.key
                  ? 'border-primary-600 text-primary-700'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab content */}
      <div>
        {activeTab === 'preview' && (
          <div className="bg-gray-100 rounded-xl p-8 flex items-center justify-center min-h-[500px]">
            <div className="text-center">
              <FileText className="w-20 h-20 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">{cv.fileName}</p>
              <p className="text-sm text-gray-400 mt-1">{cv.pageCount} Seite{cv.pageCount !== 1 ? 'n' : ''} &middot; {formatFileSize(cv.fileSize)}</p>
            </div>
          </div>
        )}

        {activeTab === 'shares' && (
          <div className="space-y-4">
            {/* Create button */}
            {!showCreateForm && (
              <button
                onClick={() => setShowCreateForm(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700"
              >
                <Plus className="w-4 h-4" /> {t('shares.createNew')}
              </button>
            )}

            {/* Create form */}
            {showCreateForm && (
              <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">{t('shares.createNew')}</h3>
                  <button onClick={() => { setShowCreateForm(false); resetForm() }} className="text-gray-400 hover:text-gray-600">
                    <XCircle className="w-5 h-5" />
                  </button>
                </div>

                {/* Access mode selector */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">{t('shares.accessMode')}</label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['public', 'email', 'password'] as const).map((mode) => {
                      const config = ACCESS_MODE_CONFIG[mode]
                      const ModeIcon = config.icon
                      const isSelected = accessMode === mode
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setAccessMode(mode)}
                          className={cn(
                            'p-4 rounded-xl border-2 text-left transition-all',
                            isSelected
                              ? `${config.borderActive} ${config.bgActive}`
                              : 'border-gray-200 hover:border-gray-300'
                          )}
                        >
                          <ModeIcon className={cn('w-5 h-5 mb-2', isSelected ? config.iconColor : 'text-gray-400')} />
                          <p className="text-sm font-medium text-gray-900">{t(`shares.accessMode${mode.charAt(0).toUpperCase() + mode.slice(1)}`)}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{t(`shares.accessMode${mode.charAt(0).toUpperCase() + mode.slice(1)}Desc`)}</p>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Password field (conditional) */}
                {accessMode === 'password' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('shares.passwordLabel')}</label>
                    <input
                      type="text"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t('shares.passwordLabel')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                )}

                {/* Permission toggles */}
                <div className="space-y-3 pt-2 border-t border-gray-100">
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="flex items-center gap-2 text-sm text-gray-700">
                      <Shield className="w-4 h-4 text-gray-400" /> {t('shares.watermark')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setWatermark(!watermark)}
                      className={cn('w-10 h-6 rounded-full transition-colors', watermark ? 'bg-primary-600' : 'bg-gray-300')}
                    >
                      <div className={cn('w-4 h-4 bg-white rounded-full shadow transition-transform mx-1', watermark ? 'translate-x-4' : 'translate-x-0')} />
                    </button>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="flex items-center gap-2 text-sm text-gray-700">
                      <Download className="w-4 h-4 text-gray-400" /> {t('shares.allowDownload')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAllowDownload(!allowDownload)}
                      className={cn('w-10 h-6 rounded-full transition-colors', allowDownload ? 'bg-primary-600' : 'bg-gray-300')}
                    >
                      <div className={cn('w-4 h-4 bg-white rounded-full shadow transition-transform mx-1', allowDownload ? 'translate-x-4' : 'translate-x-0')} />
                    </button>
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="flex items-center gap-2 text-sm text-gray-700">
                      <Bell className="w-4 h-4 text-gray-400" /> {t('shares.notifyOnView')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotifyOnView(!notifyOnView)}
                      className={cn('w-10 h-6 rounded-full transition-colors', notifyOnView ? 'bg-primary-600' : 'bg-gray-300')}
                    >
                      <div className={cn('w-4 h-4 bg-white rounded-full shadow transition-transform mx-1', notifyOnView ? 'translate-x-4' : 'translate-x-0')} />
                    </button>
                  </label>
                </div>

                {/* Submit */}
                <button
                  onClick={handleCreate}
                  disabled={accessMode === 'password' && !password || createMutation.isPending}
                  className="w-full py-2.5 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {createMutation.isPending ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    </span>
                  ) : t('shares.createLink')}
                </button>
              </div>
            )}

            {/* Existing shares list */}
            {sharesLoading ? (
              <div className="space-y-3">{[1, 2].map((i) => <div key={i} className="h-20 bg-gray-100 rounded-xl animate-pulse" />)}</div>
            ) : shares && shares.length > 0 ? (
              <div className="space-y-3">
                {shares.map((share) => {
                  const modeConfig = ACCESS_MODE_CONFIG[share.permissions.accessMode ?? 'public']
                  const ModeIcon = modeConfig.icon
                  return (
                    <div key={share.id} className="bg-white rounded-xl border border-gray-200 p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            <Link2 className="w-4 h-4 text-primary-600" />
                            <span className="font-medium text-primary-700 text-sm">{share.url}</span>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${share.isActive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                              {share.isActive ? 'Aktiv' : 'Widerrufen'}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-gray-500">
                            <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {share.viewCount}</span>
                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(share.createdAt).toLocaleDateString('de-DE')}</span>
                          </div>
                          <div className="flex items-center gap-2 mt-2">
                            <span className={cn('flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full', modeConfig.badge)}>
                              <ModeIcon className="w-3 h-3" />
                              {t(`shares.accessMode${(share.permissions.accessMode ?? 'public').charAt(0).toUpperCase() + (share.permissions.accessMode ?? 'public').slice(1)}`)}
                            </span>
                            {share.permissions.watermarkEnabled && <span className="flex items-center gap-1 text-xs text-gray-500"><Shield className="w-3 h-3" /></span>}
                            {share.permissions.allowDownload && <span className="flex items-center gap-1 text-xs text-gray-500"><Download className="w-3 h-3" /></span>}
                            {share.permissions.expiryEnabled && <span className="flex items-center gap-1 text-xs text-gray-500"><Clock className="w-3 h-3" /></span>}
                          </div>
                        </div>
                        {share.isActive && (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => setEditingShareId(editingShareId === share.id ? null : share.id)}
                              className="flex items-center gap-1 px-2.5 py-1 text-xs text-primary-600 hover:bg-primary-50 rounded-lg"
                            >
                              <Pencil className="w-3.5 h-3.5" /> {t('shares.editLink')}
                            </button>
                            <button
                              onClick={() => revokeMutation.mutate(share.id)}
                              className="flex items-center gap-1 px-2.5 py-1 text-xs text-red-600 hover:bg-red-50 rounded-lg"
                            >
                              <XCircle className="w-3.5 h-3.5" /> {t('actions.revoke', { ns: 'common' })}
                            </button>
                          </div>
                        )}
                      </div>
                      {editingShareId === share.id && (
                        <ShareEditForm
                          share={share}
                          onSave={(permissions) => updateMutation.mutate({ id: share.id, permissions })}
                          onCancel={() => setEditingShareId(null)}
                          isSaving={updateMutation.isPending}
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-200 p-6 text-center">
                <Link2 className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500">Noch keine geteilten Links für diesen Lebenslauf.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <p className="text-gray-500 text-sm">Analytik für diesen Lebenslauf.</p>
            <Link to="/app/analytik/$cvId" params={{ cvId }} className="text-sm text-primary-600 hover:underline mt-2 inline-block">Detaillierte Analytik ansehen →</Link>
          </div>
        )}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Titel</label>
              <input type="text" defaultValue={cv.title} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select defaultValue={cv.status} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                <option value="active">Aktiv</option>
                <option value="draft">Entwurf</option>
                <option value="archived">Archiviert</option>
              </select>
            </div>
            <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">Speichern</button>
          </div>
        )}
      </div>
    </div>
  )
}
