import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link2, Eye, Calendar, XCircle, Shield, Download, Clock, Globe, Mail, Lock, Pencil } from 'lucide-react'
import { shareService } from '@/services/share-service'
import { useAuthStore } from '@/stores/auth-store'
import { EmptyState } from '@/components/common/empty-state'
import { ShareEditForm } from '@/components/sharing/share-edit-form'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import type { AccessMode, SharePermissions } from '@/types/share'

export const Route = createFileRoute('/app/freigaben/')({
  component: SharesPage,
})

const ACCESS_MODE_BADGE = {
  public: { icon: Globe, className: 'bg-green-50 text-green-700' },
  email: { icon: Mail, className: 'bg-blue-50 text-blue-700' },
  password: { icon: Lock, className: 'bg-amber-50 text-amber-700' },
} as const

function SharesPage() {
  const { t } = useTranslation('dashboard')
  const { user } = useAuthStore()
  const queryClient = useQueryClient()
  const [editingShareId, setEditingShareId] = useState<string | null>(null)

  const { data: shares, isLoading } = useQuery({
    queryKey: ['shares', user?.id],
    queryFn: () => shareService.getAll(user!.id),
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, permissions }: { id: string; permissions: Partial<SharePermissions> }) =>
      shareService.update(id, permissions),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shares'] })
      setEditingShareId(null)
      toast.success(t('shares.saveChanges'))
    },
  })

  const revokeMutation = useMutation({
    mutationFn: shareService.revoke,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shares'] })
      toast.success('Link widerrufen')
    },
  })

  if (isLoading) return <div className="space-y-4">{[1, 2].map((i) => <div key={i} className="h-24 bg-gray-100 rounded-xl animate-pulse" />)}</div>

  if (!shares?.length) {
    return <EmptyState icon={Link2} title="Keine geteilten Links" description="Teilen Sie einen Lebenslauf, um hier Links zu sehen." />
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">{t('shares.title')}</h1>
      <div className="space-y-4">
        {shares.map((share) => {
          const mode: AccessMode = share.permissions.accessMode ?? 'public'
          const badge = ACCESS_MODE_BADGE[mode]
          const BadgeIcon = badge.icon
          return (
            <div key={share.id} className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Link2 className="w-4 h-4 text-primary-600" />
                    <span className="font-medium text-primary-700">{share.url}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${share.isActive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                      {share.isActive ? 'Aktiv' : 'Widerrufen'}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> {share.viewCount} Aufrufe</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {new Date(share.createdAt).toLocaleDateString('de-DE')}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className={cn('flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full', badge.className)}>
                      <BadgeIcon className="w-3 h-3" />
                      {t(`shares.accessMode${mode.charAt(0).toUpperCase() + mode.slice(1)}`)}
                    </span>
                    {share.permissions.watermarkEnabled && <span className="flex items-center gap-1 text-xs text-gray-500"><Shield className="w-3 h-3" /> Wasserzeichen</span>}
                    {share.permissions.allowDownload && <span className="flex items-center gap-1 text-xs text-gray-500"><Download className="w-3 h-3" /> Download</span>}
                    {share.permissions.expiryEnabled && <span className="flex items-center gap-1 text-xs text-gray-500"><Clock className="w-3 h-3" /> Ablaufdatum</span>}
                  </div>
                </div>
                {share.isActive && (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setEditingShareId(editingShareId === share.id ? null : share.id)}
                      className="flex items-center gap-1 px-3 py-1.5 text-sm text-primary-600 hover:bg-primary-50 rounded-lg"
                    >
                      <Pencil className="w-4 h-4" /> {t('shares.editLink')}
                    </button>
                    <button
                      onClick={() => revokeMutation.mutate(share.id)}
                      className="flex items-center gap-1 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <XCircle className="w-4 h-4" /> {t('actions.revoke', { ns: 'common' })}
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
    </div>
  )
}
