import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/stores/auth-store'
import { toast } from 'sonner'

export const Route = createFileRoute('/app/einstellungen/profil')({
  component: ProfileSettings,
})

function ProfileSettings() {
  const { t } = useTranslation('dashboard')
  const { user } = useAuthStore()

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">{t('settings.profile')}</h1>
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('settings.name')}</label>
          <input type="text" defaultValue={user?.name} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('settings.email')}</label>
          <input type="email" defaultValue={user?.email} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('settings.linkedIn')}</label>
          <input type="url" defaultValue={user?.linkedinUrl} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('settings.xing')}</label>
          <input type="url" defaultValue={user?.xingUrl} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
        </div>
        <button
          onClick={() => { toast.success('Profil gespeichert') }}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700"
        >
          {t('actions.save', { ns: 'common' })}
        </button>
      </div>
    </div>
  )
}
