import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Lock, AlertCircle } from 'lucide-react'
import { shareService } from '@/services/share-service'
import type { ShareLink } from '@/types/share'

interface PasswordGateProps {
  share: ShareLink
  slug: string
  onGranted: () => void
}

export function PasswordGate({ share, slug, onGranted }: PasswordGateProps) {
  const { t } = useTranslation('viewer')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(false)
    setLoading(true)
    const valid = await shareService.validatePassword(slug, password)
    setLoading(false)
    if (valid) {
      sessionStorage.setItem(`access_${share.id}`, 'granted')
      onGranted()
    } else {
      setError(true)
    }
  }

  return (
    <div className="h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 max-w-md w-full">
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-amber-50 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Lock className="w-7 h-7 text-amber-600" />
          </div>
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="bg-primary-600 text-white px-1.5 py-0.5 rounded-md text-xs font-bold">CV</span>
            <span className="text-sm font-medium text-gray-900">.de</span>
          </div>
          <h1 className="text-xl font-bold text-gray-900">{t('passwordRequired')}</h1>
          <p className="text-sm text-gray-500 mt-2">{t('passwordDescription')}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false) }}
              placeholder={t('passwordPlaceholder')}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              autoFocus
            />
            {error && (
              <p className="flex items-center gap-1 text-sm text-red-600 mt-2">
                <AlertCircle className="w-4 h-4" />
                {t('passwordIncorrect')}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={!password || loading}
            className="w-full py-3 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              </span>
            ) : t('passwordSubmit')}
          </button>
        </form>

        <p className="text-xs text-gray-400 text-center mt-6">{t('poweredBy')}</p>
      </div>
    </div>
  )
}
