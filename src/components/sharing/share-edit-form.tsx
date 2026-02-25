import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Globe, Mail, Lock, Shield, Download, Bell } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ShareLink, AccessMode } from '@/types/share'

const ACCESS_MODE_CONFIG = {
  public: { icon: Globe, borderActive: 'border-green-500', bgActive: 'bg-green-50', iconColor: 'text-green-600' },
  email: { icon: Mail, borderActive: 'border-blue-500', bgActive: 'bg-blue-50', iconColor: 'text-blue-600' },
  password: { icon: Lock, borderActive: 'border-amber-500', bgActive: 'bg-amber-50', iconColor: 'text-amber-600' },
} as const

interface ShareEditFormProps {
  share: ShareLink
  onSave: (permissions: {
    accessMode: AccessMode
    password: string | null
    requirePassword: boolean
    requireEmail: boolean
    watermarkEnabled: boolean
    allowDownload: boolean
    notifyOnView: boolean
  }) => void
  onCancel: () => void
  isSaving: boolean
}

export function ShareEditForm({ share, onSave, onCancel, isSaving }: ShareEditFormProps) {
  const { t } = useTranslation('dashboard')
  const [accessMode, setAccessMode] = useState<AccessMode>(share.permissions.accessMode ?? 'public')
  const [password, setPassword] = useState(share.permissions.password ?? '')
  const [watermark, setWatermark] = useState(share.permissions.watermarkEnabled)
  const [allowDownload, setAllowDownload] = useState(share.permissions.allowDownload)
  const [notifyOnView, setNotifyOnView] = useState(share.permissions.notifyOnView)

  function handleSave() {
    onSave({
      accessMode,
      password: accessMode === 'password' ? password : share.permissions.password,
      requirePassword: accessMode === 'password',
      requireEmail: accessMode === 'email',
      watermarkEnabled: watermark,
      allowDownload,
      notifyOnView,
    })
  }

  return (
    <div className="mt-4 pt-4 border-t border-gray-200 space-y-5">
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

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleSave}
          disabled={accessMode === 'password' && !password || isSaving}
          className="flex-1 py-2.5 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSaving ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            </span>
          ) : t('shares.saveChanges')}
        </button>
        <button
          onClick={onCancel}
          className="px-4 py-2.5 text-sm text-gray-600 hover:text-gray-800"
        >
          {t('actions.cancel', { ns: 'common' })}
        </button>
      </div>
    </div>
  )
}
