import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { Download, Trash2, Clock } from 'lucide-react'
import { toast } from 'sonner'

export const Route = createFileRoute('/app/einstellungen/datenschutz')({
  component: PrivacySettings,
})

function PrivacySettings() {
  const { t } = useTranslation('dashboard')

  const auditLog = [
    { action: 'Lebenslauf angesehen', who: 'Thomas Schmidt (Hays)', when: '24.02.2026, 10:15' },
    { action: 'Link erstellt', who: 'Sie', when: '20.02.2026, 14:30' },
    { action: 'Kommentar hinterlassen', who: 'Julia Fischer (SAP)', when: '18.02.2026, 09:45' },
    { action: 'Download', who: 'Michael Bauer (BMW)', when: '15.02.2026, 16:20' },
  ]

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">{t('settings.gdpr.title')}</h1>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary-600" /> {t('settings.gdpr.auditTrail')}
        </h2>
        <div className="space-y-3">
          {auditLog.map((entry, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div>
                <p className="text-sm text-gray-700">{entry.action}</p>
                <p className="text-xs text-gray-500">{entry.who}</p>
              </div>
              <span className="text-xs text-gray-400">{entry.when}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <button
          onClick={() => toast.success('Datenexport wird vorbereitet...')}
          className="flex items-center gap-3 bg-white rounded-xl border border-gray-200 p-5 hover:border-primary-300 transition-colors"
        >
          <Download className="w-5 h-5 text-primary-600" />
          <div className="text-left">
            <p className="font-medium text-gray-900">{t('settings.gdpr.exportData')}</p>
            <p className="text-xs text-gray-500">JSON-Format</p>
          </div>
        </button>
        <button
          onClick={() => toast.error(t('settings.gdpr.deleteWarning'))}
          className="flex items-center gap-3 bg-white rounded-xl border border-red-200 p-5 hover:border-red-300 transition-colors"
        >
          <Trash2 className="w-5 h-5 text-danger" />
          <div className="text-left">
            <p className="font-medium text-danger">{t('settings.gdpr.deleteAccount')}</p>
            <p className="text-xs text-gray-500">{t('settings.gdpr.deleteWarning')}</p>
          </div>
        </button>
      </div>
    </div>
  )
}
