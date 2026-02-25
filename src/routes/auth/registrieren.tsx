import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { Logo } from '@/components/common/logo'
import { useAuthStore } from '@/stores/auth-store'
import { generateId } from '@/lib/utils'
import type { UserRole } from '@/types/user'

export const Route = createFileRoute('/auth/registrieren')({
  component: RegisterPage,
})

function RegisterPage() {
  const { t } = useTranslation('auth')
  const { login } = useAuthStore()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<UserRole>('jobseeker')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (step < 2) { setStep(step + 1); return }
    login({
      id: generateId(),
      email,
      name,
      role,
      plan: 'free',
      avatarUrl: null,
      settings: { language: 'de', emailNotifications: true, theme: 'system' },
      createdAt: new Date().toISOString(),
    })
    navigate({ to: '/app' })
  }

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Logo className="justify-center mb-6" />
          <h1 className="text-2xl font-bold text-gray-900">{t('register.title')}</h1>
          <p className="text-gray-500 mt-1">{t('register.subtitle')}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          {/* Step indicator */}
          <div className="flex gap-2 mb-6">
            {[1, 2].map((s) => (
              <div key={s} className={`flex-1 h-1.5 rounded-full ${s <= step ? 'bg-primary-600' : 'bg-gray-200'}`} />
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {step === 1 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('register.name')}</label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('register.email')}</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('register.password')}</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">{t('register.roleSelect')}</label>
                  <div className="space-y-2">
                    {([
                      { value: 'jobseeker', label: t('register.roleJobseeker') },
                      { value: 'recruiter', label: t('register.roleRecruiter') },
                      { value: 'agency', label: t('register.roleAgency') },
                    ] as const).map((r) => (
                      <button
                        key={r.value}
                        type="button"
                        onClick={() => setRole(r.value)}
                        className={`w-full text-left px-4 py-3 rounded-lg border-2 text-sm font-medium transition-colors ${role === r.value ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-200 hover:border-gray-300'}`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>
                <label className="flex items-start gap-2 text-sm text-gray-600">
                  <input type="checkbox" required className="mt-0.5 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                  <span>{t('register.terms')}</span>
                </label>
              </>
            )}
            <button type="submit" className="w-full py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors">
              {step < 2 ? t('actions.next', { ns: 'common' }) : t('register.submit')}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          {t('register.hasAccount')}{' '}
          <Link to="/auth/anmelden" className="text-primary-600 font-medium hover:underline">{t('register.signIn')}</Link>
        </p>
      </div>
    </div>
  )
}
