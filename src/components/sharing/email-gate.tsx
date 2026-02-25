import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Mail, AlertCircle, ArrowLeft, Inbox } from 'lucide-react'
import { shareService } from '@/services/share-service'
import type { ShareLink } from '@/types/share'

const MOCK_CODE = '123456'
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface EmailGateProps {
  share: ShareLink
  onGranted: () => void
}

export function EmailGate({ share, onGranted }: EmailGateProps) {
  const { t } = useTranslation('viewer')
  const [step, setStep] = useState<'email' | 'code'>('email')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [emailError, setEmailError] = useState(false)
  const [codeError, setCodeError] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!EMAIL_REGEX.test(email)) {
      setEmailError(true)
      return
    }
    setLoading(true)
    await shareService.logEmailAccess(share.id, email)
    setLoading(false)
    setStep('code')
  }

  function handleCodeSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (code === MOCK_CODE) {
      sessionStorage.setItem(`access_${share.id}`, 'granted')
      onGranted()
    } else {
      setCodeError(true)
    }
  }

  return (
    <div className="h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 max-w-md w-full">
        {step === 'email' ? (
          <>
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Mail className="w-7 h-7 text-blue-600" />
              </div>
              <div className="flex items-center justify-center gap-2 mb-3">
                <span className="bg-primary-600 text-white px-1.5 py-0.5 rounded-md text-xs font-bold">CV</span>
                <span className="text-sm font-medium text-gray-900">.de</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">{t('emailRequired')}</h1>
              <p className="text-sm text-gray-500 mt-2">{t('emailDescription')}</p>
            </div>

            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setEmailError(false) }}
                  placeholder={t('emailPlaceholder')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  autoFocus
                />
                {emailError && (
                  <p className="flex items-center gap-1 text-sm text-red-600 mt-2">
                    <AlertCircle className="w-4 h-4" />
                    {t('emailInvalid')}
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={!email || loading}
                className="w-full py-3 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  </span>
                ) : t('emailSubmit')}
              </button>
            </form>
          </>
        ) : (
          <>
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Inbox className="w-7 h-7 text-blue-600" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">{t('emailCheckInbox')}</h1>
              <p
                className="text-sm text-gray-500 mt-2"
                dangerouslySetInnerHTML={{ __html: t('emailCheckInboxDesc', { email }) }}
              />
            </div>

            <form onSubmit={handleCodeSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={code}
                  onChange={(e) => { setCode(e.target.value.replace(/\D/g, '')); setCodeError(false) }}
                  placeholder={t('emailCodePlaceholder')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm text-center tracking-[0.3em] font-mono text-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  autoFocus
                />
                {codeError && (
                  <p className="flex items-center justify-center gap-1 text-sm text-red-600 mt-2">
                    <AlertCircle className="w-4 h-4" />
                    {t('emailCodeInvalid')}
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={code.length !== 6}
                className="w-full py-3 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {t('emailVerify')}
              </button>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => { setStep('email'); setCode(''); setCodeError(false) }}
                  className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  {t('emailPlaceholder')}
                </button>
                <button
                  type="button"
                  onClick={() => setCodeError(false)}
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  {t('emailResend')}
                </button>
              </div>
            </form>

            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-xs text-amber-700 text-center font-medium">{t('emailMockHint')}</p>
            </div>
          </>
        )}

        <p className="text-xs text-gray-400 text-center mt-6">{t('poweredBy')}</p>
      </div>
    </div>
  )
}
